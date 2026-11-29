import { defineLogicFunction, HTTPMethod } from 'twenty-sdk/define';
import { type RoutePayload, Response } from 'twenty-sdk/logic-function';
import { CoreApiClient } from 'twenty-client-sdk/core';

import { type MessageClient } from 'src/utils/send-whatsapp-message.util';
import {
  inboundDedupeKey,
  pickReplyAppointment,
  resolveReplyIntent,
} from 'src/utils/whatsapp-reply.util';

export const WHATSAPP_INBOUND_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER =
  '1c892352-ace3-4f74-8207-4fae11bdbb2c';

type InboundBody = {
  from?: unknown;
  text?: unknown;
  messageId?: unknown;
  appointmentId?: unknown;
};

type PersonLookup = {
  people?: { edges?: { node: { id: string } }[] };
};

type AppointmentLookup = {
  appointments?: {
    edges?: {
      node: { id: string; startsAt: string; status?: string | null };
    }[];
  };
};

const handler = async (event: RoutePayload) => {
  const signature = event.headers?.['x-webhook-signature'];

  // Placeholder for the provider's HMAC check; an unsigned call is refused.
  if (typeof signature !== 'string' || signature.length === 0) {
    return new Response(JSON.stringify({ error: 'Missing signature' }), {
      status: 401,
      headers: { 'content-type': 'application/json' },
    });
  }

  const { from, text, messageId, appointmentId } = (event.body ??
    {}) as InboundBody;

  if (typeof from !== 'string' || typeof text !== 'string') {
    return new Response(JSON.stringify({ error: 'from and text are required' }), {
      status: 400,
      headers: { 'content-type': 'application/json' },
    });
  }

  const client = new CoreApiClient() as unknown as MessageClient;
  const dedupeKey =
    typeof messageId === 'string' ? inboundDedupeKey(messageId) : undefined;

  if (dedupeKey) {
    const existing = (await client.query({
      messageLogs: {
        __args: { filter: { dedupeKey: { eq: dedupeKey } }, first: 1 },
        edges: { node: { id: true } },
      },
    })) as { messageLogs?: { edges?: { node: { id: string } }[] } };

    if ((existing.messageLogs?.edges?.length ?? 0) > 0) {
      return { status: 'already_processed' };
    }
  }

  const logReply = async ({
    patientId,
    status,
    failureReason,
  }: {
    patientId?: string | null;
    status: 'RECEIVED' | 'SKIPPED';
    failureReason?: string;
  }) => {
    await client.mutation({
      createMessageLog: {
        __args: {
          data: {
            patientId,
            dedupeKey,
            channel: 'WHATSAPP',
            template: 'INBOUND_REPLY',
            status,
            failureReason,
          },
        },
        id: true,
      },
    });
  };

  if (resolveReplyIntent(text) !== 'confirm') {
    await logReply({ status: 'SKIPPED', failureReason: 'Not a confirmation' });

    return { status: 'unknown_intent' };
  }

  let patientId: string | undefined;

  if (typeof appointmentId !== 'string') {
    const personLookup = (await client.query({
      people: {
        __args: {
          filter: { phones: { primaryPhoneNumber: { eq: from } } },
          first: 1,
        },
        edges: { node: { id: true } },
      },
    })) as PersonLookup;

    patientId = personLookup.people?.edges?.[0]?.node.id;

    if (!patientId) {
      await logReply({ status: 'SKIPPED', failureReason: 'Unknown sender' });

      return { status: 'unknown_sender' };
    }
  }

  const appointmentsLookup = (await client.query({
    appointments: {
      __args: {
        filter: {
          ...(typeof appointmentId === 'string'
            ? { id: { eq: appointmentId } }
            : { patientId: { eq: patientId } }),
          startsAt: { gte: new Date().toISOString() },
        },
        first: 5,
      },
      edges: { node: { id: true, startsAt: true, status: true } },
    },
  })) as AppointmentLookup;

  const candidates =
    appointmentsLookup.appointments?.edges?.map(({ node }) => node) ?? [];
  const appointment = pickReplyAppointment({
    candidates,
    nowIso: new Date().toISOString(),
  });

  if (!appointment) {
    await logReply({
      patientId,
      status: 'SKIPPED',
      failureReason: 'No upcoming appointment',
    });

    return { status: 'no_open_appointment' };
  }

  if (appointment.status === 'BOOKED') {
    await client.mutation({
      updateAppointment: {
        __args: { id: appointment.id, data: { status: 'CONFIRMED' } },
        id: true,
      },
    });
  }

  await logReply({ patientId, status: 'RECEIVED' });

  return { status: 'confirmed', appointmentId: appointment.id };
};

export default defineLogicFunction({
  universalIdentifier:
    WHATSAPP_INBOUND_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER,
  name: 'whatsapp-inbound',
  description:
    'Confirms the appointment referenced by an inbound WhatsApp reply and logs unmatched replies.',
  timeoutSeconds: 30,
  httpRouteTriggerSettings: {
    path: '/whatsapp-inbound',
    httpMethod: HTTPMethod.POST,
    isAuthRequired: false,
    forwardedRequestHeaders: ['x-webhook-signature'],
  },
  handler,
});
