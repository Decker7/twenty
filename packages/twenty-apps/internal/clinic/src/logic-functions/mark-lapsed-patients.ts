import { defineLogicFunction, HTTPMethod } from 'twenty-sdk/define';
import { CoreApiClient } from 'twenty-client-sdk/core';

import { getLapseCutoff } from 'src/utils/lapse.util';
import { resolveRecallWindowMonths } from 'src/utils/recall-window.util';
import { type MessageClient } from 'src/utils/send-whatsapp-message.util';

export const MARK_LAPSED_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER =
  '348dd5dc-8c66-48ab-b235-2eabdf3435c5';

type BranchLookup = {
  branches?: {
    edges?: { node: { id: string; recallWindowMonths?: number | null } }[];
  };
};

type AccessLookup = {
  patientBranchAccesses?: {
    edges?: { node: { patientId?: string | null } }[];
  };
};

type LatestVisitLookup = {
  visits?: {
    edges?: {
      node: {
        visitedAt?: string | null;
        serviceType?: { recallWindowMonths?: number | null } | null;
      };
    }[];
  };
};

const latestVisitForPatient = async ({
  client,
  patientId,
}: {
  client: MessageClient;
  patientId: string;
}) => {
  const result = (await client.query({
    visits: {
      __args: {
        filter: { patientId: { eq: patientId } },
        orderBy: [{ visitedAt: 'DescNullsLast' }],
        first: 1,
      },
      edges: {
        node: {
          visitedAt: true,
          serviceType: { recallWindowMonths: true },
        },
      },
    },
  })) as LatestVisitLookup;

  return result.visits?.edges?.[0]?.node;
};

const handler = async () => {
  const client = new CoreApiClient() as unknown as MessageClient;
  const now = new Date();

  const branchLookup = (await client.query({
    branches: {
      __args: { filter: { isActive: { eq: true } }, first: 50 },
      edges: { node: { id: true, recallWindowMonths: true } },
    },
  })) as BranchLookup;

  let marked = 0;

  for (const branch of branchLookup.branches?.edges?.map(({ node }) => node) ??
    []) {
    const branchWindowMonths = branch.recallWindowMonths ?? 12;

    const accessLookup = (await client.query({
      patientBranchAccesses: {
        __args: { filter: { branchId: { eq: branch.id } }, first: 200 },
        edges: { node: { patientId: true } },
      },
    })) as AccessLookup;

    const patientIds = (accessLookup.patientBranchAccesses?.edges ?? [])
      .map(({ node }) => node.patientId)
      .filter((patientId): patientId is string => typeof patientId === 'string');

    if (patientIds.length === 0) {
      continue;
    }

    const patientLookup = (await client.query({
      people: {
        __args: {
          filter: {
            id: { in: patientIds },
            lifecycleStage: { eq: 'ACTIVE' },
          },
          first: 200,
        },
        edges: { node: { id: true, lastVisitAt: true } },
      },
    })) as {
      people?: { edges?: { node: { id: string; lastVisitAt?: string | null } }[] };
    };

    for (const patient of patientLookup.people?.edges?.map(({ node }) => node) ??
      []) {
      const latestVisit = await latestVisitForPatient({
        client,
        patientId: patient.id,
      });
      const windowMonths = resolveRecallWindowMonths({
        serviceTypeMonths: latestVisit?.serviceType?.recallWindowMonths,
        branchMonths: branchWindowMonths,
      });
      const cutoff = getLapseCutoff({ now, months: windowMonths });

      if (!latestVisit?.visitedAt || latestVisit.visitedAt >= cutoff) {
        continue;
      }

      await client.mutation({
        updatePerson: {
          __args: { id: patient.id, data: { lifecycleStage: 'LAPSED' } },
          id: true,
        },
      });
      marked += 1;
    }
  }

  return { marked };
};

export default defineLogicFunction({
  universalIdentifier:
    MARK_LAPSED_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER,
  name: 'mark-lapsed-patients',
  description:
    'Marks an active patient lapsed once their last visit is older than their branch recall window.',
  timeoutSeconds: 120,
  httpRouteTriggerSettings: {
    path: '/run-lapse-sweep',
    httpMethod: HTTPMethod.POST,
    isAuthRequired: true,
  },
  handler,
});
