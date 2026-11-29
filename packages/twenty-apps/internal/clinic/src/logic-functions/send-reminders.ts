import { defineLogicFunction } from 'twenty-sdk/define';
import { CoreApiClient } from 'twenty-client-sdk/core';

import { createStubWhatsAppProvider } from 'src/providers/whatsapp.provider';
import { sendDueReminders } from 'src/utils/send-due-reminders.util';
import { REMINDER_SCAN_CRON_PATTERN } from 'src/utils/reminder-windows.util';

export const SEND_REMINDERS_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER =
  '2a486cc1-920f-4aed-b42e-3ae58c4dc411';

const handler = async () => {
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
    'Scans for appointments entering the 24-hour and 2-hour windows and sends each reminder once.',
  timeoutSeconds: 120,
  cronTriggerSettings: {
    pattern: REMINDER_SCAN_CRON_PATTERN,
  },
  handler,
});
