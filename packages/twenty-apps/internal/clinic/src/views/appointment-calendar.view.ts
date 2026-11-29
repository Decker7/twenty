import {
  defineView,
  ViewCalendarLayout,
  ViewType,
} from 'twenty-sdk/define';

import {
  APPOINTMENT_STARTS_AT_FIELD_UNIVERSAL_IDENTIFIER,
  APPOINTMENT_UNIVERSAL_IDENTIFIER,
} from '../objects/appointment.object';
import { BRANCH_ON_APPOINTMENT_ID } from '../fields/branch-on-appointment.field';
import { PATIENT_ON_APPOINTMENT_ID } from '../fields/patient-on-appointment.field';
import { PRACTITIONER_ON_APPOINTMENT_ID } from '../fields/practitioner-on-appointment.field';

export const APPOINTMENT_CALENDAR_VIEW_ID =
  'c9a97e95-27d3-45a3-a378-17280cfe087c';

export default defineView({
  universalIdentifier: APPOINTMENT_CALENDAR_VIEW_ID,
  name: 'Appointment calendar',
  objectUniversalIdentifier: APPOINTMENT_UNIVERSAL_IDENTIFIER,
  type: ViewType.CALENDAR,
  icon: 'IconCalendarEvent',
  position: 0,
  calendarLayout: ViewCalendarLayout.WEEK,
  calendarFieldMetadataUniversalIdentifier:
    APPOINTMENT_STARTS_AT_FIELD_UNIVERSAL_IDENTIFIER,
  mainGroupByFieldMetadataUniversalIdentifier: PRACTITIONER_ON_APPOINTMENT_ID,
  fields: [
    {
      universalIdentifier: '3b1f18df-485c-436c-bfe6-4d63f8e78bc0',
      fieldMetadataUniversalIdentifier: APPOINTMENT_STARTS_AT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 160,
    },
    {
      universalIdentifier: '3a07cf2a-30b0-4f4f-8174-b15f956260a7',
      fieldMetadataUniversalIdentifier: PATIENT_ON_APPOINTMENT_ID,
      position: 1,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'e451c25b-6cda-4988-ba16-686aa49a4230',
      fieldMetadataUniversalIdentifier: PRACTITIONER_ON_APPOINTMENT_ID,
      position: 2,
      isVisible: true,
      size: 160,
    },
    {
      universalIdentifier: '4d842324-a27c-48c9-99fe-50d9918872b8',
      fieldMetadataUniversalIdentifier: BRANCH_ON_APPOINTMENT_ID,
      position: 3,
      isVisible: true,
      size: 140,
    },
  ],
});
