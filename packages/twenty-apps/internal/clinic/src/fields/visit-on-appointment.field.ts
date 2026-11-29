import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

import { APPOINTMENT_UNIVERSAL_IDENTIFIER } from '../objects/appointment.object';
import { VISIT_UNIVERSAL_IDENTIFIER } from '../objects/visit.object';
import { APPOINTMENT_ON_VISIT_ID } from './appointment-on-visit.field';

export const VISIT_ON_APPOINTMENT_ID =
  '40a30577-49e8-48ff-9963-682c64532457';

export default defineField({
  universalIdentifier: VISIT_ON_APPOINTMENT_ID,
  objectUniversalIdentifier: APPOINTMENT_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'visits',
  label: 'Visits',
  icon: 'IconCalendarCheck',
  relationTargetObjectMetadataUniversalIdentifier: VISIT_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: APPOINTMENT_ON_VISIT_ID,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
