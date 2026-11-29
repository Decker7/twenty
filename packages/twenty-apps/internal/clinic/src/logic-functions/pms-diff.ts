import { defineLogicFunction, HTTPMethod } from 'twenty-sdk/define';
import { type RoutePayload } from 'twenty-sdk/logic-function';
import { CoreApiClient } from 'twenty-client-sdk/core';

import { type MessageClient } from 'src/utils/send-whatsapp-message.util';

export const PMS_DIFF_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER =
  '5d009e76-3ea3-48ef-a536-57845bcb9868';

type DiffBody = { nationalIds?: unknown };

type PersonLookup = {
  people?: {
    edges?: { node: { nationalId?: string | null } }[];
  };
};

const handler = async (event: RoutePayload) => {
  const { nationalIds } = (event.body ?? {}) as DiffBody;
  const pmsIds = Array.isArray(nationalIds)
    ? nationalIds.filter((id): id is string => typeof id === 'string')
    : [];

  const result = (await (new CoreApiClient() as unknown as MessageClient).query({
    people: {
      __args: { filter: { nationalId: { neq: '' } }, first: 500 },
      edges: { node: { nationalId: true } },
    },
  })) as PersonLookup;

  const crmIds = (result.people?.edges ?? [])
    .map(({ node }) => node.nationalId)
    .filter((id): id is string => typeof id === 'string' && id.length > 0);

  const crmIdSet = new Set(crmIds);
  const pmsIdSet = new Set(pmsIds);

  return {
    missingInCrm: pmsIds.filter((id) => !crmIdSet.has(id)),
    crmOnly: crmIds.filter((id) => !pmsIdSet.has(id)),
  };
};

export default defineLogicFunction({
  universalIdentifier: PMS_DIFF_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER,
  name: 'pms-diff',
  description:
    'Reports national IDs present in the PMS list but not the CRM, and vice versa.',
  timeoutSeconds: 60,
  httpRouteTriggerSettings: {
    path: '/pms-diff',
    httpMethod: HTTPMethod.POST,
    isAuthRequired: true,
  },
  handler,
});
