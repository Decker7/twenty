import {
  defineField,
  FieldType,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { PATIENT_BRANCH_ACCESS_UNIVERSAL_IDENTIFIER } from '../objects/patient-branch-access.object';
import { PATIENT_ON_ACCESS_ID } from './patient-on-access.field';

export const ACCESS_ON_PERSON_ID =
  'ffa9f5b1-4450-4467-aae5-50ef704bc5d6';

export default defineField({
  universalIdentifier: ACCESS_ON_PERSON_ID,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.RELATION,
  name: 'branchAccess',
  label: 'Branch access',
  icon: 'IconKey',
  relationTargetObjectMetadataUniversalIdentifier:
    PATIENT_BRANCH_ACCESS_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: PATIENT_ON_ACCESS_ID,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
