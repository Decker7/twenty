import {
  defineField,
  FieldType,
  OnDeleteAction,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { RECALL_UNIVERSAL_IDENTIFIER } from '../objects/recall.object';
import { RECALLS_ON_PERSON_ID } from './recalls-on-person.field';

export const PATIENT_ON_RECALL_ID =
  '514a523c-4b15-4c20-b115-0b4d1707c8c1';

export default defineField({
  universalIdentifier: PATIENT_ON_RECALL_ID,
  objectUniversalIdentifier: RECALL_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'patient',
  label: 'Patient',
  icon: 'IconUser',
  relationTargetObjectMetadataUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  relationTargetFieldMetadataUniversalIdentifier: RECALLS_ON_PERSON_ID,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.CASCADE,
    joinColumnName: 'patientId',
  },
});
