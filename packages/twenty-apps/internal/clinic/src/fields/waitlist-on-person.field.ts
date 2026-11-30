import {
  defineField,
  FieldType,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { WAITLIST_UNIVERSAL_IDENTIFIER } from '../objects/waitlist-entry.object';
import { PATIENT_ON_WAITLIST_ID } from './patient-on-waitlist.field';

export const WAITLIST_ON_PERSON_ID =
  '3b463f80-8673-4110-8e2c-6bb6a7030073';

export default defineField({
  universalIdentifier: WAITLIST_ON_PERSON_ID,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.RELATION,
  name: 'waitlistEntries',
  label: 'Waitlist entries',
  icon: 'IconClockHour4',
  relationTargetObjectMetadataUniversalIdentifier: WAITLIST_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: PATIENT_ON_WAITLIST_ID,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
