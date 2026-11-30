import { defineField, FieldType } from 'twenty-sdk/define';

import { APPOINTMENT_UNIVERSAL_IDENTIFIER } from '../objects/appointment.object';

export const APPOINTMENT_RECURRENCE_INTERVAL_FIELD_UNIVERSAL_IDENTIFIER =
  '30a2e68b-76cb-49db-9b68-dc8146583ea1';

export default defineField({
  universalIdentifier:
    APPOINTMENT_RECURRENCE_INTERVAL_FIELD_UNIVERSAL_IDENTIFIER,
  objectUniversalIdentifier: APPOINTMENT_UNIVERSAL_IDENTIFIER,
  type: FieldType.NUMBER,
  name: 'recurrenceIntervalDays',
  label: 'Repeat every (days)',
  description: 'Set to schedule the next appointment automatically',
  icon: 'IconRepeat',
  isNullable: true,
});
