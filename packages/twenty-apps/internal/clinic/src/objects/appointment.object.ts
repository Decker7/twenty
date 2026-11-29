import { defineObject, FieldType } from 'twenty-sdk/define';

export const APPOINTMENT_STATUSES = [
  'BOOKED',
  'CONFIRMED',
  'ATTENDED',
  'NO_SHOW',
  'CANCELLED',
] as const;

export type AppointmentStatus = (typeof APPOINTMENT_STATUSES)[number];

export const APPOINTMENT_UNIVERSAL_IDENTIFIER =
  '3a7574ac-c1d9-4c8b-b418-3ae3a7f16696';

export const APPOINTMENT_LABEL_FIELD_UNIVERSAL_IDENTIFIER =
  '452c7140-2bfc-42f3-88da-7a1d6a860fd0';

export const APPOINTMENT_STARTS_AT_FIELD_UNIVERSAL_IDENTIFIER =
  '3fe0221d-9e43-48f1-bdf6-0403932ed691';

export const APPOINTMENT_STATUS_FIELD_UNIVERSAL_IDENTIFIER =
  '7d85df10-4f4c-4343-9c28-2fb25d318399';

export default defineObject({
  universalIdentifier: APPOINTMENT_UNIVERSAL_IDENTIFIER,
  nameSingular: 'appointment',
  namePlural: 'appointments',
  labelSingular: 'Appointment',
  labelPlural: 'Appointments',
  description: 'A scheduled time for a patient to see a practitioner',
  icon: 'IconCalendarEvent',
  labelIdentifierFieldMetadataUniversalIdentifier:
    APPOINTMENT_LABEL_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: APPOINTMENT_LABEL_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'label',
      label: 'Appointment',
      description: 'How the booking is listed, e.g. Aisyah with Dr Lim',
      icon: 'IconAbc',
      isNullable: true,
    },
    {
      universalIdentifier: APPOINTMENT_STARTS_AT_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.DATE_TIME,
      name: 'startsAt',
      label: 'Starts at',
      icon: 'IconClock',
    },
    {
      universalIdentifier: '548bdacc-52c1-4756-ad25-5d64bb3b5a7c',
      type: FieldType.DATE_TIME,
      name: 'endsAt',
      label: 'Ends at',
      icon: 'IconClock',
      isNullable: true,
    },
    {
      universalIdentifier: APPOINTMENT_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.SELECT,
      name: 'status',
      label: 'Status',
      icon: 'IconProgress',
      defaultValue: "'BOOKED'",
      options: [
        {
          id: '4990f11f-8423-4255-8057-e2f27164ca2b',
          value: 'BOOKED',
          label: 'Booked',
          position: 0,
          color: 'gray',
        },
        {
          id: '5fe31ed5-ea26-4619-b588-393d2f06fe84',
          value: 'CONFIRMED',
          label: 'Confirmed',
          position: 1,
          color: 'blue',
        },
        {
          id: '380d4eda-108c-4a55-9796-72b7fb204303',
          value: 'ATTENDED',
          label: 'Attended',
          position: 2,
          color: 'green',
        },
        {
          id: '825c1b5e-05f5-447b-962c-d14a8d58f1d2',
          value: 'NO_SHOW',
          label: 'No-show',
          position: 3,
          color: 'orange',
        },
        {
          id: '3ea0704e-12d1-49dc-97e4-ae6a9208ea28',
          value: 'CANCELLED',
          label: 'Cancelled',
          position: 4,
          color: 'red',
        },
      ],
    },
    {
      universalIdentifier: '7ed0438f-bb70-4e99-8634-6cd69c34726c',
      type: FieldType.TEXT,
      name: 'cancellationReason',
      label: 'Cancellation reason',
      icon: 'IconNote',
      isNullable: true,
    },
    {
      universalIdentifier: '88d141b7-f4f4-4cfb-a498-8e1ccfb437b0',
      type: FieldType.DATE_TIME,
      name: 'reminder24hSentAt',
      label: '24h reminder sent',
      icon: 'IconCalendarClock',
      isNullable: true,
    },
    {
      universalIdentifier: 'a349fc59-cb10-4872-aef7-7a28c464d977',
      type: FieldType.DATE_TIME,
      name: 'reminder2hSentAt',
      label: '2h reminder sent',
      icon: 'IconCalendarClock',
      isNullable: true,
    },
  ],
});
