import { defineLogicFunction } from 'twenty-sdk/define';
import { CoreApiClient } from 'twenty-client-sdk/core';

import { createStubWhatsAppProvider } from 'src/providers/whatsapp.provider';
import { sendWhatsAppMessage } from 'src/utils/send-whatsapp-message.util';
import { type WhatsAppTemplateKey } from 'src/utils/whatsapp-templates.util';

export const SEND_WHATSAPP_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER =
  '5f269ac3-651c-482f-9198-99399d6a335c';

const TEMPLATE_KEYS: WhatsAppTemplateKey[] = [
  'REMINDER_24H',
  'REMINDER_2H',
  'RECALL',
];

type SendWhatsAppParameters = {
  patientId?: unknown;
  template?: unknown;
  dedupeKey?: unknown;
  variables?: unknown;
};

const handler = async (parameters: unknown) => {
  const { patientId, template, dedupeKey, variables } =
    (parameters ?? {}) as SendWhatsAppParameters;

  if (
    typeof patientId !== 'string' ||
    typeof dedupeKey !== 'string' ||
    typeof template !== 'string' ||
    !TEMPLATE_KEYS.includes(template as WhatsAppTemplateKey)
  ) {
    return {
      success: false,
      error:
        'patientId, dedupeKey, and a template of REMINDER_24H, REMINDER_2H, or RECALL are required.',
    };
  }

  const renderVariables =
    variables && typeof variables === 'object'
      ? (variables as Record<string, string>)
      : {};

  const outcome = await sendWhatsAppMessage({
    client: new CoreApiClient() as never,
    provider: createStubWhatsAppProvider(),
    patientId,
    template: template as WhatsAppTemplateKey,
    dedupeKey,
    variables: renderVariables,
  });

  return { success: outcome === 'sent' || outcome === 'already_sent', outcome };
};

export default defineLogicFunction({
  universalIdentifier: SEND_WHATSAPP_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER,
  name: 'send-whatsapp',
  description:
    'Sends one templated WhatsApp message if the patient consented, and logs the attempt.',
  timeoutSeconds: 30,
  workflowActionTriggerSettings: {
    label: 'Send WhatsApp message',
    icon: 'IconBrandWhatsapp',
  },
  handler,
});
