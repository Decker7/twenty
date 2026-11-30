import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

import { SERVICE_TYPE_UNIVERSAL_IDENTIFIER } from '../objects/service-type.object';
import { VISIT_UNIVERSAL_IDENTIFIER } from '../objects/visit.object';
import { SERVICE_TYPE_ON_VISIT_ID } from './service-type-on-visit.field';

export const VISITS_ON_SERVICE_TYPE_ID =
  '0b0c6405-d035-4284-aceb-a9f617acf5fe';

export default defineField({
  universalIdentifier: VISITS_ON_SERVICE_TYPE_ID,
  objectUniversalIdentifier: SERVICE_TYPE_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'visits',
  label: 'Visits',
  icon: 'IconCalendarCheck',
  relationTargetObjectMetadataUniversalIdentifier: VISIT_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: SERVICE_TYPE_ON_VISIT_ID,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
