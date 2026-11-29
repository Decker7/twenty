import {
  defineField,
  FieldType,
  OnDeleteAction,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { BRANCH_MEMBERSHIP_UNIVERSAL_IDENTIFIER } from '../objects/branch-membership.object';
import { ASSIGNMENTS_ON_WORKSPACE_MEMBER_ID } from './assignments-on-workspace-member.field';

export const STAFF_MEMBER_ON_ASSIGNMENT_ID =
  'f946d9f5-a768-46b2-aa5e-4ab4785c4357';

export default defineField({
  universalIdentifier: STAFF_MEMBER_ON_ASSIGNMENT_ID,
  objectUniversalIdentifier: BRANCH_MEMBERSHIP_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'staffMember',
  label: 'Staff member',
  icon: 'IconUser',
  relationTargetObjectMetadataUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.workspaceMember.universalIdentifier,
  relationTargetFieldMetadataUniversalIdentifier:
    ASSIGNMENTS_ON_WORKSPACE_MEMBER_ID,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.SET_NULL,
    joinColumnName: 'staffMemberId',
  },
});
