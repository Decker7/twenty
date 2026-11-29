import { defineIndex } from 'twenty-sdk/define';

import { VISIT_UNIVERSAL_IDENTIFIER } from '../objects/visit.object';
import { APPOINTMENT_ON_VISIT_ID } from '../fields/appointment-on-visit.field';

export const ONE_VISIT_PER_APPOINTMENT_INDEX_ID =
  '1bf0dbb0-e732-4c3e-a617-f827f877c087';

export default defineIndex({
  universalIdentifier: ONE_VISIT_PER_APPOINTMENT_INDEX_ID,
  objectUniversalIdentifier: VISIT_UNIVERSAL_IDENTIFIER,
  isUnique: true,
  fields: [
    {
      universalIdentifier: '615a521d-44d6-4c05-9b47-8bb5439717d5',
      fieldUniversalIdentifier: APPOINTMENT_ON_VISIT_ID,
    },
  ],
});
