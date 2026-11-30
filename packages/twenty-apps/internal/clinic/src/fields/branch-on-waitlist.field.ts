import {
  defineField,
  FieldType,
  OnDeleteAction,
  RelationType,
} from 'twenty-sdk/define';

import { BRANCH_UNIVERSAL_IDENTIFIER } from '../objects/branch.object';
import { WAITLIST_UNIVERSAL_IDENTIFIER } from '../objects/waitlist-entry.object';
import { WAITLIST_ON_BRANCH_ID } from './waitlist-on-branch.field';

export const BRANCH_ON_WAITLIST_ID =
  '136833ca-56ba-490c-a5d6-65649e918fa4';

export default defineField({
  universalIdentifier: BRANCH_ON_WAITLIST_ID,
  objectUniversalIdentifier: WAITLIST_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'branch',
  label: 'Branch',
  icon: 'IconBuilding',
  relationTargetObjectMetadataUniversalIdentifier: BRANCH_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: WAITLIST_ON_BRANCH_ID,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.CASCADE,
    joinColumnName: 'branchId',
  },
});
