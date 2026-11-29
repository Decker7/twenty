import {
  defineField,
  FieldType,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { APPOINTMENT_UNIVERSAL_IDENTIFIER } from '../objects/appointment.object';
import { PATIENT_ON_APPOINTMENT_ID } from './patient-on-appointment.field';

export const APPOINTMENTS_ON_PERSON_ID =
  'bf6f6d83-1cfc-48c4-aa3e-0b6dce084314';

export default defineField({
  universalIdentifier: APPOINTMENTS_ON_PERSON_ID,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.RELATION,
  name: 'appointments',
  label: 'Appointments',
  icon: 'IconCalendarEvent',
  relationTargetObjectMetadataUniversalIdentifier:
    APPOINTMENT_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: PATIENT_ON_APPOINTMENT_ID,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
