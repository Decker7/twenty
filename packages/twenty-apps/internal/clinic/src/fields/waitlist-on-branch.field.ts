import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

import { BRANCH_UNIVERSAL_IDENTIFIER } from '../objects/branch.object';
import { WAITLIST_UNIVERSAL_IDENTIFIER } from '../objects/waitlist-entry.object';
import { BRANCH_ON_WAITLIST_ID } from './branch-on-waitlist.field';

export const WAITLIST_ON_BRANCH_ID =
  'cd1a152f-07cc-459f-a02c-9c01af18a642';

export default defineField({
  universalIdentifier: WAITLIST_ON_BRANCH_ID,
  objectUniversalIdentifier: BRANCH_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'waitlistEntries',
  label: 'Waitlist',
  icon: 'IconClockHour4',
  relationTargetObjectMetadataUniversalIdentifier: WAITLIST_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: BRANCH_ON_WAITLIST_ID,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
