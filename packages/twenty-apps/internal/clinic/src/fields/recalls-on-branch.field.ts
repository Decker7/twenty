import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

import { BRANCH_UNIVERSAL_IDENTIFIER } from '../objects/branch.object';
import { RECALL_UNIVERSAL_IDENTIFIER } from '../objects/recall.object';
import { BRANCH_ON_RECALL_ID } from './branch-on-recall.field';

export const RECALLS_ON_BRANCH_ID =
  '5aef64a7-06cc-433f-818f-7491c4bbe61c';

export default defineField({
  universalIdentifier: RECALLS_ON_BRANCH_ID,
  objectUniversalIdentifier: BRANCH_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'recalls',
  label: 'Recalls',
  icon: 'IconPhoneCall',
  relationTargetObjectMetadataUniversalIdentifier: RECALL_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: BRANCH_ON_RECALL_ID,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
