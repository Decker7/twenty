import {
  defineField,
  FieldType,
  OnDeleteAction,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { VISIT_UNIVERSAL_IDENTIFIER } from '../objects/visit.object';
import { VISITS_ON_PERSON_ID } from './visits-on-person.field';

export const PATIENT_ON_VISIT_ID =
  'f3000ec5-33a3-44a5-9898-01076a1ae1a6';

export default defineField({
  universalIdentifier: PATIENT_ON_VISIT_ID,
  objectUniversalIdentifier: VISIT_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'patient',
  label: 'Patient',
  icon: 'IconUser',
  relationTargetObjectMetadataUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  relationTargetFieldMetadataUniversalIdentifier: VISITS_ON_PERSON_ID,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.SET_NULL,
    joinColumnName: 'patientId',
  },
});
