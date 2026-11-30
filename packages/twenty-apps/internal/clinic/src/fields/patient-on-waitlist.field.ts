import {
  defineField,
  FieldType,
  OnDeleteAction,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { WAITLIST_UNIVERSAL_IDENTIFIER } from '../objects/waitlist-entry.object';
import { WAITLIST_ON_PERSON_ID } from './waitlist-on-person.field';

export const PATIENT_ON_WAITLIST_ID =
  '739f185f-0c52-4c89-8906-ecc7b35d5ca6';

export default defineField({
  universalIdentifier: PATIENT_ON_WAITLIST_ID,
  objectUniversalIdentifier: WAITLIST_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'patient',
  label: 'Patient',
  icon: 'IconUser',
  relationTargetObjectMetadataUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  relationTargetFieldMetadataUniversalIdentifier: WAITLIST_ON_PERSON_ID,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.CASCADE,
    joinColumnName: 'patientId',
  },
});
