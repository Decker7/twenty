import {
  defineField,
  FieldType,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { BRANCH_MEMBERSHIP_UNIVERSAL_IDENTIFIER } from '../objects/branch-membership.object';
import { STAFF_MEMBER_ON_ASSIGNMENT_ID } from './staff-member-on-assignment.field';

export const ASSIGNMENTS_ON_WORKSPACE_MEMBER_ID =
  '71631237-dba7-4c33-b31d-7c412b06f367';

export default defineField({
  universalIdentifier: ASSIGNMENTS_ON_WORKSPACE_MEMBER_ID,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.workspaceMember.universalIdentifier,
  type: FieldType.RELATION,
  name: 'branchAssignments',
  label: 'Branch assignments',
  icon: 'IconIdBadge2',
  relationTargetObjectMetadataUniversalIdentifier:
    BRANCH_MEMBERSHIP_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: STAFF_MEMBER_ON_ASSIGNMENT_ID,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
