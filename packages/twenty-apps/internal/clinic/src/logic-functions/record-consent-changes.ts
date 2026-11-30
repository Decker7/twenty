import {
  defineLogicFunction,
  type ObjectRecordUpdateEvent,
} from 'twenty-sdk/define';
import { type DatabaseEventPayload } from 'twenty-sdk/logic-function';
import { CoreApiClient } from 'twenty-client-sdk/core';

import {
  buildConsentEvents,
  type ConsentSnapshot,
} from 'src/utils/consent-history.util';
import { type MessageClient } from 'src/utils/send-whatsapp-message.util';

export const RECORD_CONSENT_CHANGES_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER =
  'aa379c01-a43b-4a00-afd1-65254a77a6c3';

const handler = async (
  event: DatabaseEventPayload<ObjectRecordUpdateEvent<Record<string, unknown>>>,
): Promise<void> => {
  const personId = (event.properties.after.id ?? event.recordId) as
    | string
    | undefined;

  if (!personId) {
    return;
  }

  const changes = buildConsentEvents({
    before: event.properties.before as unknown as ConsentSnapshot,
    after: event.properties.after as unknown as ConsentSnapshot,
  });

  if (changes.length === 0) {
    return;
  }

  const client = new CoreApiClient() as unknown as MessageClient;
  const changedAt = new Date().toISOString();

  for (const change of changes) {
    await client.mutation({
      createConsentEvent: {
        __args: {
          data: {
            patientId: personId,
            channel: change.channel,
            purpose: change.purpose,
            granted: change.granted,
            changedAt,
            source: 'record',
            label: `${change.channel} ${change.purpose.toLowerCase()} ${
              change.granted ? 'granted' : 'revoked'
            }`,
          },
        },
        id: true,
      },
    });
  }
};

export default defineLogicFunction({
  universalIdentifier:
    RECORD_CONSENT_CHANGES_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER,
  name: 'record-consent-changes',
  description:
    'Writes one consent-history row for every channel and purpose whose consent changed on a patient.',
  timeoutSeconds: 30,
  databaseEventTriggerSettings: {
    eventName: 'person.updated',
  },
  handler,
});
