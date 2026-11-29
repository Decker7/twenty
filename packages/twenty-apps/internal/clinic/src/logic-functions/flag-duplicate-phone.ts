import {
  defineLogicFunction,
  type ObjectRecordCreateEvent,
} from 'twenty-sdk/define';
import { type DatabaseEventPayload } from 'twenty-sdk/logic-function';
import { CoreApiClient } from 'twenty-client-sdk/core';

import {
  findDuplicatePhoneMatch,
  normalizePhoneNumber,
  type PhoneDuplicateCandidate,
} from 'src/utils/find-duplicate-phone-match.util';

export const FLAG_DUPLICATE_PHONE_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER =
  '0792b787-b3c4-4166-87ea-0426609e3b70';

type PersonCreate = {
  id?: string | null;
  phones?: { primaryPhoneNumber?: string | null } | null;
};

const handler = async (
  event: DatabaseEventPayload<ObjectRecordCreateEvent<PersonCreate>>,
): Promise<void> => {
  const client = new CoreApiClient();
  const personId = event.properties.after.id ?? event.recordId;
  const phoneNumber = event.properties.after.phones?.primaryPhoneNumber;

  if (!personId || normalizePhoneNumber(phoneNumber).length < 7) {
    return;
  }

  const { people } = await client.query({
    people: {
      __args: {
        filter: { phones: { primaryPhoneNumber: { eq: phoneNumber } } },
        first: 5,
      },
      edges: { node: { id: true } },
    },
  });

  const candidates: PhoneDuplicateCandidate[] =
    people?.edges?.map(({ node }: { node: { id: string } }) => ({
        id: node.id,
      })) ?? [];
  const match = findDuplicatePhoneMatch({ candidates, personId });

  if (!match) {
    return;
  }

  await client.mutation({
    updatePerson: {
      __args: {
        id: personId,
        // Custom fields are absent from the packaged client's PersonUpdateInput.
        data: { possibleDuplicateOfId: match.id } as never,
      },
      id: true,
    },
  });
};

export default defineLogicFunction({
  universalIdentifier:
    FLAG_DUPLICATE_PHONE_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER,
  name: 'flag-duplicate-phone',
  description:
    'Flags a newly created patient when another patient already uses the same phone number.',
  timeoutSeconds: 30,
  databaseEventTriggerSettings: {
    eventName: 'person.created',
  },
  handler,
});
