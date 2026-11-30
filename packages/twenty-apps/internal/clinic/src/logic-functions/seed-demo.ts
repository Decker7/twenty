import { defineLogicFunction, HTTPMethod } from 'twenty-sdk/define';
import { CoreApiClient } from 'twenty-client-sdk/core';

import { type MessageClient } from 'src/utils/send-whatsapp-message.util';

export const SEED_DEMO_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER =
  'b9d0115f-e5cc-45e4-9d8c-99577c023b41';

type BranchLookup = {
  branches?: { edges?: { node: { id: string; code?: string | null } }[] };
};

type PractitionerLookup = {
  practitioners?: { edges?: { node: { id: string } }[] };
};

const BRANCHES = [
  { name: 'Bangsar', code: 'BGS', recallWindowMonths: 12 },
  { name: 'Damansara', code: 'DMS', recallWindowMonths: 6 },
];

const SERVICE_TYPES = [
  { name: 'GP consultation', recallWindowMonths: 12 },
  { name: 'Dental hygiene', recallWindowMonths: 6 },
  { name: 'Aesthetics', recallWindowMonths: 3 },
];

const DOCUMENT_TEMPLATES = [
  { name: 'Appointment confirmation', documentType: 'CONFIRMATION' },
  { name: 'Referral letter', documentType: 'REFERRAL' },
  { name: 'Treatment consent', documentType: 'CONSENT' },
];

const PRACTITIONERS = [
  { firstName: 'Lim', lastName: 'Wei', specialties: ['GENERAL_MEDICINE'] },
  { firstName: 'Nadia', lastName: 'Osman', specialties: ['DENTISTRY'] },
  { firstName: 'Arun', lastName: 'Kumar', specialties: ['PAEDIATRICS'] },
];

const handler = async () => {
  const client = new CoreApiClient() as unknown as MessageClient;
  const created = {
    branches: 0,
    practitioners: 0,
    serviceTypes: 0,
    documentTemplates: 0,
  };

  const branchLookup = (await client.query({
    branches: { __args: { first: 50 }, edges: { node: { id: true, code: true } } },
  })) as BranchLookup;

  const knownCodes = new Set(
    (branchLookup.branches?.edges ?? []).map(({ node }) => node.code),
  );

  for (const branch of BRANCHES) {
    if (knownCodes.has(branch.code)) {
      continue;
    }

    await client.mutation({
      createBranch: {
        __args: {
          data: {
            name: branch.name,
            code: branch.code,
            timezone: 'Asia/Kuala_Lumpur',
            recallWindowMonths: branch.recallWindowMonths,
          },
        },
        id: true,
      },
    });

    created.branches += 1;
  }

  const practitionerLookup = (await client.query({
    practitioners: { __args: { first: 1 }, edges: { node: { id: true } } },
  })) as PractitionerLookup;

  if ((practitionerLookup.practitioners?.edges?.length ?? 0) === 0) {
    for (const practitioner of PRACTITIONERS) {
      await client.mutation({
        createPractitioner: {
          __args: {
            data: {
              name: {
                firstName: practitioner.firstName,
                lastName: practitioner.lastName,
              },
              specialties: practitioner.specialties,
            },
          },
          id: true,
        },
      });

      created.practitioners += 1;
    }
  }

  const serviceTypeLookup = (await client.query({
    serviceTypes: { __args: { first: 1 }, edges: { node: { id: true } } },
  })) as { serviceTypes?: { edges?: { node: { id: string } }[] } };

  if ((serviceTypeLookup.serviceTypes?.edges?.length ?? 0) === 0) {
    for (const serviceType of SERVICE_TYPES) {
      await client.mutation({
        createServiceType: {
          __args: {
            data: {
              name: serviceType.name,
              recallWindowMonths: serviceType.recallWindowMonths,
            },
          },
          id: true,
        },
      });

      created.serviceTypes += 1;
    }
  }

  for (const template of DOCUMENT_TEMPLATES) {
    const existingTemplate = (await client.query({
      documentTemplates: {
        __args: { filter: { name: { eq: template.name } }, first: 1 },
        edges: { node: { id: true } },
      },
    })) as { documentTemplates?: { edges?: { node: { id: string } }[] } };

    if ((existingTemplate.documentTemplates?.edges?.length ?? 0) > 0) {
      continue;
    }

    await client.mutation({
      createDocumentTemplate: {
        __args: { data: { ...template } },
        id: true,
      },
    });

    created.documentTemplates += 1;
  }

  return { created };
};

export default defineLogicFunction({
  universalIdentifier: SEED_DEMO_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER,
  name: 'seed-demo',
  description:
    'Creates the two demo branches and three practitioners once, skipping anything that already exists.',
  timeoutSeconds: 60,
  httpRouteTriggerSettings: {
    path: '/seed-demo',
    httpMethod: HTTPMethod.POST,
    isAuthRequired: true,
  },
  handler,
});
