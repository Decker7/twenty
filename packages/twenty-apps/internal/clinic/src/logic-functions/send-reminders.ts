import { defineLogicFunction, HTTPMethod } from 'twenty-sdk/define';
import { CoreApiClient } from 'twenty-client-sdk/core';

import { createStubWhatsAppProvider } from 'src/providers/whatsapp.provider';
import { sendDueReminders } from 'src/utils/send-due-reminders.util';

export const SEND_REMINDERS_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER =
  '2a486cc1-920f-4aed-b42e-3ae58c4dc411';

const handler = async (_event: unknown) => {
  const results = await sendDueReminders({
    client: new CoreApiClient() as never,
    provider: createStubWhatsAppProvider(),
  });

  return { results };
};

export default defineLogicFunction({
  universalIdentifier: SEND_REMINDERS_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER,
  name: 'send-reminders',
  description:
    'Sends the 24-hour and 2-hour reminders due right now, once per appointment.',
  timeoutSeconds: 120,
  httpRouteTriggerSettings: {
    path: '/send-reminders',
    httpMethod: HTTPMethod.POST,
    isAuthRequired: true,
  },
  handler,
});
