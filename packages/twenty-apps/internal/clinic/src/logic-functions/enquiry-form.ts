import { defineLogicFunction, HTTPMethod } from 'twenty-sdk/define';
import { Response } from 'twenty-sdk/logic-function';
import { CoreApiClient } from 'twenty-client-sdk/core';

import { parseEnquiryInput } from 'src/utils/enquiry.util';
import { type MessageClient } from 'src/utils/send-whatsapp-message.util';

export const ENQUIRY_FORM_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER =
  '5fbbc5b6-2fc2-482a-be54-d9efde48a4bb';

const handler = async (event: { body?: unknown }) => {
  const parsed = parseEnquiryInput(event.body);

  if (!parsed.ok) {
    return new Response(JSON.stringify({ error: parsed.error }), {
      status: 400,
      headers: { 'content-type': 'application/json' },
    });
  }

  const { firstName, lastName, phoneNumber, source, branchId, preferredLanguage } =
    parsed.value;

  const result = (await (new CoreApiClient() as unknown as MessageClient).mutation({
    createPerson: {
      __args: {
        data: {
          name: { firstName, lastName },
          phones: {
            primaryPhoneNumber: phoneNumber,
            primaryPhoneCountryCode: 'MY',
            primaryPhoneCallingCode: '+60',
          },
          lifecycleStage: 'ENQUIRY',
          enquirySource: source,
          preferredLanguage,
          ...(branchId ? { enquiryBranchId: branchId } : {}),
        },
      },
      id: true,
    },
  })) as { createPerson?: { id?: string } | null };

  return { status: 'created', personId: result.createPerson?.id };
};

export default defineLogicFunction({
  universalIdentifier: ENQUIRY_FORM_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER,
  name: 'enquiry-form',
  description:
    'Creates an enquiry from the website form with a required source and optional branch.',
  timeoutSeconds: 30,
  httpRouteTriggerSettings: {
    path: '/enquiry-form',
    httpMethod: HTTPMethod.POST,
    isAuthRequired: false,
  },
  handler,
});
