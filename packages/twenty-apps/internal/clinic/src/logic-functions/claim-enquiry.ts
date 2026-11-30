import {
  defineLogicFunction,
  type ObjectRecordUpdateEvent,
} from 'twenty-sdk/define';
import { type DatabaseEventPayload } from 'twenty-sdk/logic-function';
import { CoreApiClient } from 'twenty-client-sdk/core';

import { buildAccessGrant } from 'src/utils/access-grant.util';
import { shouldClaimEnquiry } from 'src/utils/claim-enquiry.util';
import { enquiryResponseDue } from 'src/utils/enquiry.util';
import { type MessageClient } from 'src/utils/send-whatsapp-message.util';

export const CLAIM_ENQUIRY_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER =
  '630152d5-9a09-4e25-b638-62130e8d3e5f';

type PersonUpdate = {
  id?: string | null;
  name?: { firstName?: string | null; lastName?: string | null } | null;
  lifecycleStage?: string | null;
  enquiryBranchId?: string | null;
};

type AccessLookup = {
  patientBranchAccesses?: { edges?: { node: { id: string } }[] };
};

type MembershipLookup = {
  branchMemberships?: {
    edges?: { node: { staffMemberId?: string | null } }[];
  };
};

const handler = async (
  event: DatabaseEventPayload<ObjectRecordUpdateEvent<PersonUpdate>>,
): Promise<void> => {
  const before = event.properties.before;
  const after = event.properties.after;
  const personId = after.id ?? event.recordId;

  if (
    !personId ||
    !after.enquiryBranchId ||
    !shouldClaimEnquiry({
      previousBranchId: before.enquiryBranchId,
      nextBranchId: after.enquiryBranchId,
      lifecycleStage: after.lifecycleStage,
    })
  ) {
    return;
  }

  const client = new CoreApiClient() as unknown as MessageClient;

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

  const membershipLookup = (await client.query({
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
  })) as MembershipLookup;

  const assigneeId =
    membershipLookup.branchMemberships?.edges?.[0]?.node.staffMemberId;
  const name = [after.name?.firstName, after.name?.lastName]
    .filter(Boolean)
    .join(' ');

  await client.mutation({
    createTask: {
      __args: {
        data: {
          title: `Respond to enquiry: ${name || personId}`,
          dueAt: enquiryResponseDue(new Date().toISOString()),
          ...(assigneeId ? { assigneeId } : {}),
        },
      },
      id: true,
    },
  });
};

export default defineLogicFunction({
  universalIdentifier: CLAIM_ENQUIRY_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER,
  name: 'claim-enquiry',
  description:
    'When a branch is assigned to an unassigned enquiry, grants access and opens the one-hour response task for that branch.',
  timeoutSeconds: 30,
  databaseEventTriggerSettings: {
    eventName: 'person.updated',
  },
  handler,
});
