import {
  defineLogicFunction,
  type ObjectRecordUpdateEvent,
} from 'twenty-sdk/define';
import { type DatabaseEventPayload } from 'twenty-sdk/logic-function';
import { CoreApiClient } from 'twenty-client-sdk/core';

import { shouldExhaustRecall } from 'src/utils/lapse.util';
import { type MessageClient } from 'src/utils/send-whatsapp-message.util';

export const EXHAUST_RECALLS_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER =
  '365ab908-ca0d-4cf0-907a-2f6a4aec6254';

type RecallUpdate = {
  id?: string | null;
  status?: string | null;
  attempts?: number | null;
};

const handler = async (
  event: DatabaseEventPayload<ObjectRecordUpdateEvent<RecallUpdate>>,
): Promise<void> => {
  const after = event.properties.after;
  const recallId = after.id ?? event.recordId;

  if (
    !recallId ||
    !shouldExhaustRecall({ attempts: after.attempts, status: after.status })
  ) {
    return;
  }

  await (new CoreApiClient() as unknown as MessageClient).mutation({
    updateRecall: {
      __args: { id: recallId, data: { status: 'EXHAUSTED' } },
      id: true,
    },
  });
};

export default defineLogicFunction({
  universalIdentifier:
    EXHAUST_RECALLS_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER,
  name: 'exhaust-recalls',
  description:
    'Marks a recall exhausted once it has two attempts without a booking.',
  timeoutSeconds: 30,
  databaseEventTriggerSettings: {
    eventName: 'recall.updated',
  },
  handler,
});
