import {
  defineField,
  FieldType,
  OnDeleteAction,
  RelationType,
} from 'twenty-sdk/define';

import { BRANCH_UNIVERSAL_IDENTIFIER } from '../objects/branch.object';
import { VISIT_UNIVERSAL_IDENTIFIER } from '../objects/visit.object';
import { VISITS_ON_BRANCH_ID } from './visits-on-branch.field';

export const BRANCH_ON_VISIT_ID =
  '6c302508-61c9-4fe8-bab0-1ae2087bd170';

export default defineField({
  universalIdentifier: BRANCH_ON_VISIT_ID,
  objectUniversalIdentifier: VISIT_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'branch',
  label: 'Branch',
  icon: 'IconBuilding',
  relationTargetObjectMetadataUniversalIdentifier: BRANCH_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: VISITS_ON_BRANCH_ID,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.CASCADE,
    joinColumnName: 'branchId',
  },
});
