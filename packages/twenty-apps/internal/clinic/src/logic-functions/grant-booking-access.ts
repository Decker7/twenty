import {
  defineLogicFunction,
  type ObjectRecordCreateEvent,
} from 'twenty-sdk/define';
import { type DatabaseEventPayload } from 'twenty-sdk/logic-function';
import { CoreApiClient } from 'twenty-client-sdk/core';

import { buildAccessGrant } from 'src/utils/access-grant.util';
import { type MessageClient } from 'src/utils/send-whatsapp-message.util';

export const GRANT_BOOKING_ACCESS_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER =
  'e39518ec-5865-45b7-a794-65d5e88d9735';

type AppointmentCreate = {
  id?: string | null;
  patientId?: string | null;
  branchId?: string | null;
};

type AccessLookup = {
  patientBranchAccesses?: { edges?: { node: { id: string } }[] };
};

const handler = async (
  event: DatabaseEventPayload<ObjectRecordCreateEvent<AppointmentCreate>>,
): Promise<void> => {
  const after = event.properties.after;

  if (!after.patientId || !after.branchId) {
    return;
  }

  const client = new CoreApiClient() as unknown as MessageClient;

  const personLookup = (await client.query({
    person: {
      __args: { filter: { id: { eq: after.patientId } } },
      id: true,
      acquiringBranchId: true,
    },
  })) as { person?: { id: string; acquiringBranchId?: string | null } | null };

  if (!personLookup.person?.acquiringBranchId) {
    await client.mutation({
      updatePerson: {
        __args: {
          id: after.patientId,
          data: { acquiringBranchId: after.branchId },
        },
        id: true,
      },
    });
  }

  const existing = (await client.query({
    patientBranchAccesses: {
      __args: {
        filter: {
          patientId: { eq: after.patientId },
          branchId: { eq: after.branchId },
        },
        first: 1,
      },
      edges: { node: { id: true } },
    },
  })) as AccessLookup;

  if ((existing.patientBranchAccesses?.edges?.length ?? 0) > 0) {
    return;
  }

  await client.mutation({
    createPatientBranchAccess: {
      __args: {
        data: {
          patientId: after.patientId,
          branchId: after.branchId,
          ...buildAccessGrant({
            at: new Date().toISOString(),
            reason: 'BOOKING',
          }),
        },
      },
      id: true,
    },
  });
};

export default defineLogicFunction({
  universalIdentifier:
    GRANT_BOOKING_ACCESS_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER,
  name: 'grant-booking-access',
  description:
    'Grants a branch access to a patient as soon as it books them, before any visit happens.',
  timeoutSeconds: 30,
  databaseEventTriggerSettings: {
    eventName: 'appointment.created',
  },
  handler,
});
