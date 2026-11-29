import {
  defineField,
  FieldType,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { RECALL_UNIVERSAL_IDENTIFIER } from '../objects/recall.object';
import { PATIENT_ON_RECALL_ID } from './patient-on-recall.field';

export const RECALLS_ON_PERSON_ID =
  '29500037-d4ad-4053-a62d-8310e791236a';

export default defineField({
  universalIdentifier: RECALLS_ON_PERSON_ID,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.RELATION,
  name: 'recalls',
  label: 'Recalls',
  icon: 'IconPhoneCall',
  relationTargetObjectMetadataUniversalIdentifier: RECALL_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: PATIENT_ON_RECALL_ID,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
