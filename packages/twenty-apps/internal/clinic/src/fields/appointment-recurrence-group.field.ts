import { defineField, FieldType } from 'twenty-sdk/define';

import { APPOINTMENT_UNIVERSAL_IDENTIFIER } from '../objects/appointment.object';

export const APPOINTMENT_RECURRENCE_GROUP_FIELD_UNIVERSAL_IDENTIFIER =
  'fde43b4d-8d78-4ce4-b7a0-9874ced91b3f';

export default defineField({
  universalIdentifier:
    APPOINTMENT_RECURRENCE_GROUP_FIELD_UNIVERSAL_IDENTIFIER,
  objectUniversalIdentifier: APPOINTMENT_UNIVERSAL_IDENTIFIER,
  type: FieldType.TEXT,
  name: 'recurrenceGroupId',
  label: 'Recurrence group',
  description: 'Shared by every appointment in one repeating series',
  icon: 'IconLink',
  isNullable: true,
});
