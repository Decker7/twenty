import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

import { APPOINTMENT_UNIVERSAL_IDENTIFIER } from '../objects/appointment.object';
import { BRANCH_UNIVERSAL_IDENTIFIER } from '../objects/branch.object';
import { BRANCH_ON_APPOINTMENT_ID } from './branch-on-appointment.field';

export const APPOINTMENTS_ON_BRANCH_ID =
  '45d57835-8579-42de-b6a4-38b9d0254a54';

export default defineField({
  universalIdentifier: APPOINTMENTS_ON_BRANCH_ID,
  objectUniversalIdentifier: BRANCH_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'appointments',
  label: 'Appointments',
  icon: 'IconCalendarEvent',
  relationTargetObjectMetadataUniversalIdentifier:
    APPOINTMENT_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: BRANCH_ON_APPOINTMENT_ID,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
