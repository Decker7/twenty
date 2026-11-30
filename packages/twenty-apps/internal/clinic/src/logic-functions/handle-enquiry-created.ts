import {
  defineLogicFunction,
  type ObjectRecordCreateEvent,
} from 'twenty-sdk/define';
import { type DatabaseEventPayload } from 'twenty-sdk/logic-function';
import { CoreApiClient } from 'twenty-client-sdk/core';

import { buildAccessGrant } from 'src/utils/access-grant.util';
import { enquiryResponseDue } from 'src/utils/enquiry.util';
import { type MessageClient } from 'src/utils/send-whatsapp-message.util';

export const HANDLE_ENQUIRY_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER =
  'abb0e59f-a363-420d-9140-9d84fa848ed3';

type PersonCreate = {
  id?: string | null;
  lifecycleStage?: string | null;
  enquiryBranchId?: string | null;
  name?: { firstName?: string | null; lastName?: string | null } | null;
};

type MembershipLookup = {
  branchMemberships?: {
    edges?: { node: { staffMemberId?: string | null } }[];
  };
};

type AccessLookup = {
  patientBranchAccesses?: { edges?: { node: { id: string } }[] };
};

const handler = async (
  event: DatabaseEventPayload<ObjectRecordCreateEvent<PersonCreate>>,
): Promise<void> => {
  const after = event.properties.after;

  if (after.lifecycleStage !== 'ENQUIRY' || !after.enquiryBranchId) {
    return;
  }

  const client = new CoreApiClient() as unknown as MessageClient;
  const personId = after.id ?? event.recordId;
  const assigneeId = after.enquiryBranchId
    ? ((
        (await client.query({
          branchMemberships: {
            __args: {
              filter: {
                branchId: { eq: after.enquiryBranchId },
                assignmentRole: { eq: 'FRONT_DESK' },
                isActive: { eq: true },
              },
              first: 1,
            },
            edges: { node: { staffMemberId: true } },
          },
        })) as MembershipLookup
      ).branchMemberships?.edges?.[0]?.node.staffMemberId ?? undefined)
    : undefined;

  const name = [after.name?.firstName, after.name?.lastName]
    .filter(Boolean)
    .join(' ');

  if (after.enquiryBranchId && personId) {
    const personLookup = (await client.query({
      person: {
        __args: { filter: { id: { eq: personId } } },
        id: true,
        acquiringBranchId: true,
      },
    })) as { person?: { acquiringBranchId?: string | null } | null };

    if (!personLookup.person?.acquiringBranchId) {
      await client.mutation({
        updatePerson: {
          __args: {
            id: personId,
            data: { acquiringBranchId: after.enquiryBranchId },
          },
          id: true,
        },
      });
    }

    const existingAccess = (await client.query({
      patientBranchAccesses: {
        __args: {
          filter: {
            patientId: { eq: personId },
            branchId: { eq: after.enquiryBranchId },
          },
          first: 1,
        },
        edges: { node: { id: true } },
      },
    })) as AccessLookup;

    if ((existingAccess.patientBranchAccesses?.edges?.length ?? 0) === 0) {
      await client.mutation({
        createPatientBranchAccess: {
          __args: {
            data: {
              patientId: personId,
              branchId: after.enquiryBranchId,
              ...buildAccessGrant({
                at: new Date().toISOString(),
                reason: 'ENQUIRY',
              }),
            },
          },
          id: true,
        },
      });
    }
  }

  await client.mutation({
    createTask: {
      __args: {
        data: {
          title: `Respond to enquiry: ${name || personId || 'new enquiry'}`,
          dueAt: enquiryResponseDue(new Date().toISOString()),
          ...(assigneeId ? { assigneeId } : {}),
        },
      },
      id: true,
    },
  });
};

export default defineLogicFunction({
  universalIdentifier: HANDLE_ENQUIRY_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER,
  name: 'handle-enquiry-created',
  description:
    'Opens a one-hour response task for the enquiry branch front desk when an enquiry is created.',
  timeoutSeconds: 30,
  databaseEventTriggerSettings: {
    eventName: 'person.created',
  },
  handler,
});
