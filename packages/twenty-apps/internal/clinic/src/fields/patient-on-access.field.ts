import {
  defineField,
  FieldType,
  OnDeleteAction,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { PATIENT_BRANCH_ACCESS_UNIVERSAL_IDENTIFIER } from '../objects/patient-branch-access.object';
import { ACCESS_ON_PERSON_ID } from './access-on-person.field';

export const PATIENT_ON_ACCESS_ID =
  '1e6ecbf2-ca0f-47c0-91fd-a6a57d19b8f5';

export default defineField({
  universalIdentifier: PATIENT_ON_ACCESS_ID,
  objectUniversalIdentifier: PATIENT_BRANCH_ACCESS_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'patient',
  label: 'Patient',
  icon: 'IconUser',
  relationTargetObjectMetadataUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  relationTargetFieldMetadataUniversalIdentifier: ACCESS_ON_PERSON_ID,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.CASCADE,
    joinColumnName: 'patientId',
  },
});
