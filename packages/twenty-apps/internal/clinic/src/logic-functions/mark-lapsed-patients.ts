import { defineLogicFunction, HTTPMethod } from 'twenty-sdk/define';
import { CoreApiClient } from 'twenty-client-sdk/core';

import { getLapseCutoff } from 'src/utils/lapse.util';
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

type PatientLookup = {
  people?: { edges?: { node: { id: string } }[] };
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
    const cutoff = getLapseCutoff({
      now,
      months: branch.recallWindowMonths ?? 12,
    });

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
            lastVisitAt: { lt: cutoff },
          },
          first: 200,
        },
        edges: { node: { id: true } },
      },
    })) as PatientLookup;

    for (const patient of patientLookup.people?.edges?.map(({ node }) => node) ??
      []) {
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
