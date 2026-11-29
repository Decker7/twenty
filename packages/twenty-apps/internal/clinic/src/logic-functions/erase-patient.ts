import { defineLogicFunction, HTTPMethod } from 'twenty-sdk/define';
import { type RoutePayload, Response } from 'twenty-sdk/logic-function';
import { CoreApiClient } from 'twenty-client-sdk/core';

import {
  buildErasureUpdate,
  parseErasureRequest,
} from 'src/utils/erasure.util';
import { type MessageClient } from 'src/utils/send-whatsapp-message.util';

export const ERASE_PATIENT_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER =
  'd66ecab0-a3ad-4e0e-bf98-31bceac2cb14';

const handler = async (event: RoutePayload) => {
  const parsed = parseErasureRequest(event.body);

  if (!parsed.ok) {
    return new Response(JSON.stringify({ error: parsed.error }), {
      status: 400,
      headers: { 'content-type': 'application/json' },
    });
  }

  const update = buildErasureUpdate(parsed.value);

  await (new CoreApiClient() as unknown as MessageClient).mutation({
    updatePerson: {
      __args: { id: parsed.value.patientId, data: update },
      id: true,
    },
  });

  return {
    status: 'erased',
    patientId: parsed.value.patientId,
    requestReference: parsed.value.requestReference,
    erasedFields: Object.keys(update).filter((key) => key !== 'erasureAuditNote'),
  };
};

export default defineLogicFunction({
  universalIdentifier: ERASE_PATIENT_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER,
  name: 'erase-patient',
  description:
    'Clears a patient identity and contact data, revokes consent, and records the request reference and operator.',
  timeoutSeconds: 30,
  httpRouteTriggerSettings: {
    path: '/erase-patient',
    httpMethod: HTTPMethod.POST,
    isAuthRequired: true,
  },
  handler,
});
