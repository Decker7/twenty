import {
  defineField,
  FieldType,
  OnDeleteAction,
  RelationType,
} from 'twenty-sdk/define';

import { BRANCH_UNIVERSAL_IDENTIFIER } from '../objects/branch.object';
import { RECALL_UNIVERSAL_IDENTIFIER } from '../objects/recall.object';
import { RECALLS_ON_BRANCH_ID } from './recalls-on-branch.field';

export const BRANCH_ON_RECALL_ID =
  'cfc51a03-5953-41d5-9770-448bed1b8cfc';

export default defineField({
  universalIdentifier: BRANCH_ON_RECALL_ID,
  objectUniversalIdentifier: RECALL_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'branch',
  label: 'Branch',
  icon: 'IconBuilding',
  relationTargetObjectMetadataUniversalIdentifier: BRANCH_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: RECALLS_ON_BRANCH_ID,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.CASCADE,
    joinColumnName: 'branchId',
  },
});
