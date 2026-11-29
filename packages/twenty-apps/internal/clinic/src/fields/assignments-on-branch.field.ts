import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

import { BRANCH_MEMBERSHIP_UNIVERSAL_IDENTIFIER } from '../objects/branch-membership.object';
import { BRANCH_UNIVERSAL_IDENTIFIER } from '../objects/branch.object';
import { BRANCH_ON_ASSIGNMENT_ID } from './branch-on-assignment.field';

export const ASSIGNMENTS_ON_BRANCH_ID =
  '6be9ce27-91c4-4640-86cd-f431e356b041';

export default defineField({
  universalIdentifier: ASSIGNMENTS_ON_BRANCH_ID,
  objectUniversalIdentifier: BRANCH_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'assignments',
  label: 'Branch assignments',
  icon: 'IconUsers',
  relationTargetObjectMetadataUniversalIdentifier:
    BRANCH_MEMBERSHIP_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: BRANCH_ON_ASSIGNMENT_ID,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
