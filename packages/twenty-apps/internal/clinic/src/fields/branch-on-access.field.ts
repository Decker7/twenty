import {
  defineField,
  FieldType,
  OnDeleteAction,
  RelationType,
} from 'twenty-sdk/define';

import { BRANCH_UNIVERSAL_IDENTIFIER } from '../objects/branch.object';
import { PATIENT_BRANCH_ACCESS_UNIVERSAL_IDENTIFIER } from '../objects/patient-branch-access.object';
import { ACCESS_ON_BRANCH_ID } from './access-on-branch.field';

export const BRANCH_ON_ACCESS_ID =
  'd738d789-b88d-4eb5-953c-d734707f4208';

export default defineField({
  universalIdentifier: BRANCH_ON_ACCESS_ID,
  objectUniversalIdentifier: PATIENT_BRANCH_ACCESS_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'branch',
  label: 'Branch',
  icon: 'IconBuilding',
  relationTargetObjectMetadataUniversalIdentifier: BRANCH_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: ACCESS_ON_BRANCH_ID,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.CASCADE,
    joinColumnName: 'branchId',
  },
});
