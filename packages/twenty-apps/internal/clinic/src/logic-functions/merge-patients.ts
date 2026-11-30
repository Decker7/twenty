import { defineLogicFunction, HTTPMethod } from 'twenty-sdk/define';
import { type RoutePayload, Response } from 'twenty-sdk/logic-function';
import { CoreApiClient } from 'twenty-client-sdk/core';

import {
  buildMergeNote,
  parseMergeRequest,
  shouldMoveBranchAccess,
} from 'src/utils/merge.util';
import { type MessageClient } from 'src/utils/send-whatsapp-message.util';

export const MERGE_PATIENTS_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER =
  '46cdddd4-ecfa-417f-8832-c51ad7c31cd8';

type IdEdges = { edges?: { node: { id: string } }[] };

const idsFrom = (result: unknown, key: string): string[] => {
  const edges = (result as Record<string, IdEdges | undefined>)[key]?.edges ?? [];

  return edges.map(({ node }) => node.id);
};

const handler = async (event: RoutePayload) => {
  const parsed = parseMergeRequest(event.body);

  if (!parsed.ok) {
    return new Response(JSON.stringify({ error: parsed.error }), {
      status: 400,
      headers: { 'content-type': 'application/json' },
    });
  }

  const { sourcePatientId, targetPatientId, reason, operator } = parsed.value;
  const client = new CoreApiClient() as unknown as MessageClient;

  const exists = await client.query({
    people: {
      __args: { filter: { id: { in: [sourcePatientId, targetPatientId] } }, first: 2 },
      edges: { node: { id: true } },
    },
  });

  const foundIds = idsFrom(exists, 'people');

  if (
    !foundIds.includes(sourcePatientId) ||
    !foundIds.includes(targetPatientId)
  ) {
    return new Response(
      JSON.stringify({ error: 'Both patients must exist' }),
      { status: 404, headers: { 'content-type': 'application/json' } },
    );
  }

  for (const [key, mutation] of [
    ['appointments', 'updateAppointment'],
    ['visits', 'updateVisit'],
    ['recalls', 'updateRecall'],
    ['messageLogs', 'updateMessageLog'],
  ] as const) {
    const result = (await client.query({
      [key]: {
        __args: { filter: { patientId: { eq: sourcePatientId } }, first: 500 },
        edges: { node: { id: true } },
      },
    })) as Record<string, IdEdges | undefined>;

    for (const id of idsFrom(result, key)) {
      await client.mutation({
        [mutation]: {
          __args: { id, data: { patientId: targetPatientId } },
          id: true,
        },
      });
    }
  }

  const sourceAccess = (await client.query({
    patientBranchAccesses: {
      __args: { filter: { patientId: { eq: sourcePatientId } }, first: 100 },
      edges: { node: { id: true, branchId: true } },
    },
  })) as {
    patientBranchAccesses?: {
      edges?: { node: { id: string; branchId?: string | null } }[];
    };
  };

  const targetAccess = (await client.query({
    patientBranchAccesses: {
      __args: { filter: { patientId: { eq: targetPatientId } }, first: 100 },
      edges: { node: { branchId: true } },
    },
  })) as {
    patientBranchAccesses?: {
      edges?: { node: { branchId?: string | null } }[];
    };
  };

  const targetBranchIds = (targetAccess.patientBranchAccesses?.edges ?? [])
    .map(({ node }) => node.branchId)
    .filter((branchId): branchId is string => typeof branchId === 'string');

  for (const access of sourceAccess.patientBranchAccesses?.edges ?? []) {
    if (!access.node.branchId) {
      continue;
    }

    if (
      shouldMoveBranchAccess({
        targetBranchIds,
        sourceBranchId: access.node.branchId,
      })
    ) {
      await client.mutation({
        updatePatientBranchAccess: {
          __args: {
            id: access.node.id,
            data: { patientId: targetPatientId },
          },
          id: true,
        },
      });
    } else {
      await client.mutation({
        deletePatientBranchAccess: { __args: { id: access.node.id } },
      });
    }
  }

  await client.mutation({
    updatePerson: {
      __args: {
        id: targetPatientId,
        data: {
          mergeNote: buildMergeNote({
            sourcePatientId,
            targetPatientId,
            reason,
            operator,
            nowIso: new Date().toISOString(),
          }),
        },
      },
      id: true,
    },
  });

  await client.mutation({
    deletePerson: { __args: { id: sourcePatientId } },
  });

  return {
    status: 'merged',
    sourcePatientId,
    targetPatientId,
    operator,
  };
};

export default defineLogicFunction({
  universalIdentifier:
    MERGE_PATIENTS_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER,
  name: 'merge-patients',
  description:
    'Moves appointments, visits, recalls, messages, and branch access from a duplicate patient into the survivor, records an audit note, then soft-deletes the duplicate.',
  timeoutSeconds: 120,
  httpRouteTriggerSettings: {
    path: '/merge-patients',
    httpMethod: HTTPMethod.POST,
    isAuthRequired: true,
  },
  handler,
});
