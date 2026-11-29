import {
  defineLogicFunction,
  type ObjectRecordUpdateEvent,
} from 'twenty-sdk/define';
import { type DatabaseEventPayload } from 'twenty-sdk/logic-function';
import { CoreApiClient } from 'twenty-client-sdk/core';

import type { MessageClient } from 'src/utils/send-whatsapp-message.util';
import {
  OPEN_RECALL_STATUSES,
  shouldHandleNoShow,
  shouldOpenRecall,
} from 'src/utils/no-show.util';

export const HANDLE_NO_SHOW_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER =
  '6bb7d03c-452a-4a30-a711-5be812889d43';

type AppointmentUpdate = {
  id?: string | null;
  label?: string | null;
  status?: string | null;
  patientId?: string | null;
  branchId?: string | null;
};

type PersonLookup = {
  person?: { id: string; noShowCount?: number | null } | null;
};

type MembershipLookup = {
  branchMemberships?: {
    edges?: { node: { staffMemberId?: string | null } }[];
  };
};

type RecallLookup = {
  recalls?: { edges?: { node: { id: string } }[] };
};

const handler = async (
  event: DatabaseEventPayload<ObjectRecordUpdateEvent<AppointmentUpdate>>,
): Promise<void> => {
  const after = event.properties.after;

  if (
    !shouldHandleNoShow({
      previousStatus: event.properties.before.status,
      nextStatus: after.status,
    }) ||
    !after.patientId ||
    !after.branchId
  ) {
    return;
  }

  const client = new CoreApiClient() as unknown as MessageClient;
  const personLookup = (await client.query({
    person: {
      __args: { filter: { id: { eq: after.patientId } } },
      id: true,
      noShowCount: true,
    },
  })) as PersonLookup;

  const noShowCount = (personLookup.person?.noShowCount ?? 0) + 1;

  await client.mutation({
    updatePerson: {
      __args: { id: after.patientId, data: { noShowCount } },
      id: true,
    },
  });

  const membershipLookup = (await client.query({
    branchMemberships: {
      __args: {
        filter: {
          branchId: { eq: after.branchId },
          assignmentRole: { eq: 'FRONT_DESK' },
          isActive: { eq: true },
        },
        first: 1,
      },
      edges: { node: { staffMemberId: true } },
    },
  })) as MembershipLookup;

  const assigneeId =
    membershipLookup.branchMemberships?.edges?.[0]?.node.staffMemberId;

  await client.mutation({
    createTask: {
      __args: {
        data: {
          title: `Follow up no-show: ${after.label ?? after.id ?? 'appointment'}`,
          dueAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
          ...(assigneeId ? { assigneeId } : {}),
        },
      },
      id: true,
    },
  });

  const recallLookup = (await client.query({
    recalls: {
      __args: {
        filter: {
          patientId: { eq: after.patientId },
          branchId: { eq: after.branchId },
          status: { in: [...OPEN_RECALL_STATUSES] },
        },
        first: 1,
      },
      edges: { node: { id: true } },
    },
  })) as RecallLookup;

  const openRecallCount = recallLookup.recalls?.edges?.length ?? 0;

  if (!shouldOpenRecall({ noShowCount, openRecallCount })) {
    return;
  }

  await client.mutation({
    createRecall: {
      __args: {
        data: {
          label: `No-shows: ${after.label ?? after.id ?? 'appointment'}`,
          patientId: after.patientId,
          branchId: after.branchId,
          status: 'PENDING',
          dueAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
        },
      },
      id: true,
    },
  });
};

export default defineLogicFunction({
  universalIdentifier:
    HANDLE_NO_SHOW_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER,
  name: 'handle-no-show',
  description:
    'Counts a no-show, opens a follow-up task for the branch front desk, and opens a recall at the second no-show.',
  timeoutSeconds: 30,
  databaseEventTriggerSettings: {
    eventName: 'appointment.updated',
  },
  handler,
});
