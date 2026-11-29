import {
  defineField,
  FieldType,
  OnDeleteAction,
  RelationType,
} from 'twenty-sdk/define';

import { BRANCH_MEMBERSHIP_UNIVERSAL_IDENTIFIER } from '../objects/branch-membership.object';
import { BRANCH_UNIVERSAL_IDENTIFIER } from '../objects/branch.object';
import { ASSIGNMENTS_ON_BRANCH_ID } from './assignments-on-branch.field';

export const BRANCH_ON_ASSIGNMENT_ID =
  'de8087b3-d077-4fc2-b8e4-a3417975e453';

export default defineField({
  universalIdentifier: BRANCH_ON_ASSIGNMENT_ID,
  objectUniversalIdentifier: BRANCH_MEMBERSHIP_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'branch',
  label: 'Branch',
  icon: 'IconBuilding',
  relationTargetObjectMetadataUniversalIdentifier: BRANCH_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: ASSIGNMENTS_ON_BRANCH_ID,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.CASCADE,
    joinColumnName: 'branchId',
  },
});
