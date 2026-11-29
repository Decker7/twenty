import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

import { BRANCH_UNIVERSAL_IDENTIFIER } from '../objects/branch.object';
import { PATIENT_BRANCH_ACCESS_UNIVERSAL_IDENTIFIER } from '../objects/patient-branch-access.object';
import { BRANCH_ON_ACCESS_ID } from './branch-on-access.field';

export const ACCESS_ON_BRANCH_ID =
  'c6010d76-4dda-4041-821a-51ed5660c026';

export default defineField({
  universalIdentifier: ACCESS_ON_BRANCH_ID,
  objectUniversalIdentifier: BRANCH_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'patientAccess',
  label: 'Patient access',
  icon: 'IconKey',
  relationTargetObjectMetadataUniversalIdentifier:
    PATIENT_BRANCH_ACCESS_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: BRANCH_ON_ACCESS_ID,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
