import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

import { APPOINTMENT_UNIVERSAL_IDENTIFIER } from '../objects/appointment.object';
import { PRACTITIONER_UNIVERSAL_IDENTIFIER } from '../objects/practitioner.object';
import { PRACTITIONER_ON_APPOINTMENT_ID } from './practitioner-on-appointment.field';

export const APPOINTMENTS_ON_PRACTITIONER_ID =
  'e9297770-769f-4b72-a77d-317b3f8782de';

export default defineField({
  universalIdentifier: APPOINTMENTS_ON_PRACTITIONER_ID,
  objectUniversalIdentifier: PRACTITIONER_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'appointments',
  label: 'Appointments',
  icon: 'IconCalendarEvent',
  relationTargetObjectMetadataUniversalIdentifier:
    APPOINTMENT_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier:
    PRACTITIONER_ON_APPOINTMENT_ID,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
