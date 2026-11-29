import { defineLogicFunction, HTTPMethod } from 'twenty-sdk/define';
import { CoreApiClient } from 'twenty-client-sdk/core';

import { type MessageClient } from 'src/utils/send-whatsapp-message.util';

export const OPEN_RECALLS_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER =
  '0200bc67-b689-4387-9bf4-00505c3a7083';

type BranchLookup = {
  branches?: { edges?: { node: { id: string } }[] };
};

type AccessLookup = {
  patientBranchAccesses?: {
    edges?: { node: { patientId?: string | null } }[];
  };
};

type LapsedLookup = {
  people?: { edges?: { node: { id: string } }[] };
};

type OpenRecallLookup = {
  recalls?: { edges?: { node: { id: string } }[] };
};

const handler = async () => {
  const client = new CoreApiClient() as unknown as MessageClient;
  const now = new Date();

  const branchLookup = (await client.query({
    branches: {
      __args: { filter: { isActive: { eq: true } }, first: 50 },
      edges: { node: { id: true } },
    },
  })) as BranchLookup;

  let opened = 0;

  for (const branch of branchLookup.branches?.edges?.map(({ node }) => node) ??
    []) {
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

    const lapsedLookup = (await client.query({
      people: {
        __args: {
          filter: {
            id: { in: patientIds },
            lifecycleStage: { eq: 'LAPSED' },
          },
          first: 200,
        },
        edges: { node: { id: true } },
      },
    })) as LapsedLookup;

    for (const patient of lapsedLookup.people?.edges?.map(({ node }) => node) ??
      []) {
      const openRecallLookup = (await client.query({
        recalls: {
          __args: {
            filter: {
              patientId: { eq: patient.id },
              branchId: { eq: branch.id },
              status: { in: ['PENDING', 'ATTEMPTED'] },
            },
            first: 1,
          },
          edges: { node: { id: true } },
        },
      })) as OpenRecallLookup;

      if ((openRecallLookup.recalls?.edges?.length ?? 0) > 0) {
        continue;
      }

      await client.mutation({
        createRecall: {
          __args: {
            data: {
              label: 'Lapsed patient recall',
              patientId: patient.id,
              branchId: branch.id,
              status: 'PENDING',
              dueAt: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString(),
            },
          },
          id: true,
        },
      });
      opened += 1;
    }
  }

  return { opened };
};

export default defineLogicFunction({
  universalIdentifier:
    OPEN_RECALLS_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER,
  name: 'open-recalls-for-lapsed',
  description:
    'Opens one recall per lapsed patient and branch that has none open.',
  timeoutSeconds: 120,
  httpRouteTriggerSettings: {
    path: '/open-recalls',
    httpMethod: HTTPMethod.POST,
    isAuthRequired: true,
  },
  handler,
});
