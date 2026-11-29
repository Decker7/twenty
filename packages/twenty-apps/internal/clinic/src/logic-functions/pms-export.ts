import { defineLogicFunction, HTTPMethod } from 'twenty-sdk/define';
import { Response } from 'twenty-sdk/logic-function';
import { CoreApiClient } from 'twenty-client-sdk/core';

import { toCsv } from 'src/utils/csv.util';
import { type MessageClient } from 'src/utils/send-whatsapp-message.util';

export const PMS_EXPORT_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER =
  'dca86e72-46b0-462d-99f6-ec1f8d985346';

const HEADERS = [
  'visitId',
  'visitedAt',
  'nationalId',
  'firstName',
  'lastName',
  'branchCode',
  'practitionerFirstName',
  'practitionerLastName',
];

type VisitExport = {
  visits?: {
    edges?: {
      node: {
        id: string;
        visitedAt: string;
        patient?: {
          nationalId?: string | null;
          name?: { firstName?: string | null; lastName?: string | null } | null;
        } | null;
        branch?: { code?: string | null } | null;
        practitioner?: {
          name?: { firstName?: string | null; lastName?: string | null } | null;
        } | null;
      };
    }[];
  };
};

const handler = async () => {
  const result = (await (new CoreApiClient() as unknown as MessageClient).query({
    visits: {
      __args: { first: 500 },
      edges: {
        node: {
          id: true,
          visitedAt: true,
          patient: {
            nationalId: true,
            name: { firstName: true, lastName: true },
          },
          branch: { code: true },
          practitioner: { name: { firstName: true, lastName: true } },
        },
      },
    },
  })) as VisitExport;

  const rows = (result.visits?.edges ?? []).map(({ node }) => [
    node.id,
    node.visitedAt,
    node.patient?.nationalId ?? '',
    node.patient?.name?.firstName ?? '',
    node.patient?.name?.lastName ?? '',
    node.branch?.code ?? '',
    node.practitioner?.name?.firstName ?? '',
    node.practitioner?.name?.lastName ?? '',
  ]);

  return new Response(toCsv({ headers: HEADERS, rows }), {
    status: 200,
    headers: { 'content-type': 'text/csv' },
  });
};

export default defineLogicFunction({
  universalIdentifier: PMS_EXPORT_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER,
  name: 'pms-export',
  description:
    'Exports visit outcomes in a stable column order the PMS can import.',
  timeoutSeconds: 120,
  httpRouteTriggerSettings: {
    path: '/pms-export',
    httpMethod: HTTPMethod.GET,
    isAuthRequired: true,
  },
  handler,
});
