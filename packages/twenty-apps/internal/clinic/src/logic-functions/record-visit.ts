import {
  defineLogicFunction,
  type ObjectRecordUpdateEvent,
} from 'twenty-sdk/define';
import { type DatabaseEventPayload } from 'twenty-sdk/logic-function';
import { CoreApiClient } from 'twenty-client-sdk/core';

import { type AppointmentStatus } from 'src/objects/appointment.object';
import { buildAccessGrant } from 'src/utils/access-grant.util';
import { buildNextRecurrence } from 'src/utils/recurrence.util';
import { shouldRecordVisit } from 'src/utils/should-record-visit.util';

export const RECORD_VISIT_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER =
  'f9d10334-885f-4ec0-9164-9fb05e603690';

type AppointmentUpdate = {
  id?: string | null;
  status?: AppointmentStatus | null;
  startsAt?: string | null;
  patientId?: string | null;
  branchId?: string | null;
  practitionerId?: string | null;
  serviceTypeId?: string | null;
};

type ClinicClient = {
  query: (selection: Record<string, unknown>) => Promise<Record<string, unknown>>;
  mutation: (
    selection: Record<string, unknown>,
  ) => Promise<Record<string, unknown>>;
};

type VisitEdges = { visits?: { edges?: { node: { id: string } }[] } };
type AccessEdges = {
  patientBranchAccesses?: { edges?: { node: { id: string } }[] };
};

const handler = async (
  event: DatabaseEventPayload<ObjectRecordUpdateEvent<AppointmentUpdate>>,
): Promise<void> => {
  const after = event.properties.after;
  const appointmentId = after.id ?? event.recordId;

  if (
    !appointmentId ||
    !shouldRecordVisit({
      previousStatus: event.properties.before.status,
      nextStatus: after.status,
    }) ||
    !after.patientId ||
    !after.branchId
  ) {
    return;
  }

  const client = new CoreApiClient() as unknown as ClinicClient;
  const visitedAt = after.startsAt ?? new Date().toISOString();

  const visitQuery = (await client.query({
    visits: {
      __args: {
        filter: { appointmentId: { eq: appointmentId } },
        first: 1,
      },
      edges: { node: { id: true } },
    },
  })) as VisitEdges;

  if ((visitQuery.visits?.edges?.length ?? 0) > 0) {
    return;
  }

  await client.mutation({
    createVisit: {
      __args: {
        data: {
          visitedAt,
          patientId: after.patientId,
          branchId: after.branchId,
          practitionerId: after.practitionerId,
          serviceTypeId: after.serviceTypeId,
          appointmentId,
        },
      },
      id: true,
    },
  });

  await client.mutation({
    updatePerson: {
      __args: {
        id: after.patientId,
        data: { lastVisitAt: visitedAt },
      },
      id: true,
    },
  });

  const freshLookup = (await client.query({
    appointments: {
      __args: { filter: { id: { eq: appointmentId } }, first: 1 },
      edges: {
        node: {
          recurrenceIntervalDays: true,
          recurrenceGroupId: true,
        },
      },
    },
  })) as {
    appointments?: {
      edges?: {
        node: {
          recurrenceIntervalDays?: number | null;
          recurrenceGroupId?: string | null;
        };
      }[];
    };
  };

  const recurrence = freshLookup.appointments?.edges?.[0]?.node;

  if (recurrence?.recurrenceIntervalDays) {
    const next = buildNextRecurrence({
      appointment: {
        id: appointmentId,
        startsAt: visitedAt,
        recurrenceIntervalDays: recurrence.recurrenceIntervalDays,
        recurrenceGroupId: recurrence.recurrenceGroupId,
      },
    });

    if (next) {
      const existingSeries = (await client.query({
        appointments: {
          __args: {
            filter: { recurrenceGroupId: { eq: next.recurrenceGroupId } },
            first: 20,
          },
          edges: { node: { startsAt: true } },
        },
      })) as {
        appointments?: { edges?: { node: { startsAt: string } }[] };
      };

      const alreadyScheduled = (existingSeries.appointments?.edges ?? []).some(
        ({ node }) => node.startsAt >= next.startsAt,
      );

      if (!alreadyScheduled) {
        await client.mutation({
          createAppointment: {
            __args: {
              data: {
                patientId: after.patientId,
                branchId: after.branchId,
                practitionerId: after.practitionerId,
                serviceTypeId: after.serviceTypeId,
                startsAt: next.startsAt,
                status: 'BOOKED',
                recurrenceIntervalDays: next.recurrenceIntervalDays,
                recurrenceGroupId: next.recurrenceGroupId,
              },
            },
            id: true,
          },
        });
      }
    }
  }

  const accessQuery = (await client.query({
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
  })) as AccessEdges;

  if ((accessQuery.patientBranchAccesses?.edges?.length ?? 0) > 0) {
    return;
  }

  await client.mutation({
    createPatientBranchAccess: {
      __args: {
        data: {
          patientId: after.patientId,
          branchId: after.branchId,
          ...buildAccessGrant({ at: visitedAt, reason: 'VISIT' }),
        },
      },
      id: true,
    },
  });
};

export default defineLogicFunction({
  universalIdentifier: RECORD_VISIT_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER,
  name: 'record-visit',
  description:
    'Records one visit when an appointment is marked attended, updates the last visit date, and grants the branch access to the patient.',
  timeoutSeconds: 30,
  databaseEventTriggerSettings: {
    eventName: 'appointment.updated',
  },
  handler,
});
