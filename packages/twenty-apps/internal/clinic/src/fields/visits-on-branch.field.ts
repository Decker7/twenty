import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

import { BRANCH_UNIVERSAL_IDENTIFIER } from '../objects/branch.object';
import { VISIT_UNIVERSAL_IDENTIFIER } from '../objects/visit.object';
import { BRANCH_ON_VISIT_ID } from './branch-on-visit.field';

export const VISITS_ON_BRANCH_ID =
  '4f2b53ba-8567-4337-af17-74d164391cf4';

export default defineField({
  universalIdentifier: VISITS_ON_BRANCH_ID,
  objectUniversalIdentifier: BRANCH_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'visits',
  label: 'Visits',
  icon: 'IconCalendarCheck',
  relationTargetObjectMetadataUniversalIdentifier: VISIT_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: BRANCH_ON_VISIT_ID,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
