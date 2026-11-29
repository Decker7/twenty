import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

import { PRACTITIONER_UNIVERSAL_IDENTIFIER } from '../objects/practitioner.object';
import { VISIT_UNIVERSAL_IDENTIFIER } from '../objects/visit.object';
import { PRACTITIONER_ON_VISIT_ID } from './practitioner-on-visit.field';

export const VISITS_ON_PRACTITIONER_ID =
  'c076c71f-41b1-451c-8e5f-ccf92cc909b9';

export default defineField({
  universalIdentifier: VISITS_ON_PRACTITIONER_ID,
  objectUniversalIdentifier: PRACTITIONER_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'visits',
  label: 'Visits',
  icon: 'IconCalendarCheck',
  relationTargetObjectMetadataUniversalIdentifier: VISIT_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: PRACTITIONER_ON_VISIT_ID,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
