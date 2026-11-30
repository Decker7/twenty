import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

import { APPOINTMENT_UNIVERSAL_IDENTIFIER } from '../objects/appointment.object';
import { SERVICE_TYPE_UNIVERSAL_IDENTIFIER } from '../objects/service-type.object';
import { SERVICE_TYPE_ON_APPOINTMENT_ID } from './service-type-on-appointment.field';

export const APPOINTMENTS_ON_SERVICE_TYPE_ID =
  '8fbd12a3-70c0-4fe4-8a83-df14785a5eb5';

export default defineField({
  universalIdentifier: APPOINTMENTS_ON_SERVICE_TYPE_ID,
  objectUniversalIdentifier: SERVICE_TYPE_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'appointments',
  label: 'Appointments',
  icon: 'IconCalendarEvent',
  relationTargetObjectMetadataUniversalIdentifier:
    APPOINTMENT_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier:
    SERVICE_TYPE_ON_APPOINTMENT_ID,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
