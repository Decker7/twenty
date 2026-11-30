import { defineObject, FieldType } from 'twenty-sdk/define';

export const WAITLIST_UNIVERSAL_IDENTIFIER =
  '99373ed9-2f60-48ef-a245-9eaa98df3d15';

export const WAITLIST_LABEL_FIELD_UNIVERSAL_IDENTIFIER =
  '432e2e3d-6cda-485c-80a5-8bf065058efd';

export const WAITLIST_STATUS_FIELD_UNIVERSAL_IDENTIFIER =
  '767dff9c-bbc0-4177-a727-908a8b1c2b8e';

export default defineObject({
  universalIdentifier: WAITLIST_UNIVERSAL_IDENTIFIER,
  nameSingular: 'waitlistEntry',
  namePlural: 'waitlistEntries',
  labelSingular: 'Waitlist entry',
  labelPlural: 'Waitlist',
  description: 'A patient who wants an earlier or alternative slot',
  icon: 'IconClockHour4',
  labelIdentifierFieldMetadataUniversalIdentifier:
    WAITLIST_LABEL_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: WAITLIST_LABEL_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'label',
      label: 'Entry',
      description: 'How the entry is listed, e.g. Aisyah — any morning',
      icon: 'IconAbc',
      isNullable: true,
    },
    {
      universalIdentifier: WAITLIST_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.SELECT,
      name: 'status',
      label: 'Status',
      icon: 'IconProgress',
      defaultValue: "'WAITING'",
      options: [
        {
          id: 'a934cf0d-ae10-4ecd-ab08-b85c68b13bc2',
          value: 'WAITING',
          label: 'Waiting',
          position: 0,
          color: 'gray',
        },
        {
          id: '58a602ab-563a-4168-a90f-a81e8c1f5eb3',
          value: 'OFFERED',
          label: 'Offered a slot',
          position: 1,
          color: 'blue',
        },
        {
          id: '99435df5-97d3-4c25-965f-08b89a91cca6',
          value: 'BOOKED',
          label: 'Booked',
          position: 2,
          color: 'green',
        },
        {
          id: 'a1f8288f-8882-430f-ada5-6c1d991e4b5a',
          value: 'CANCELLED',
          label: 'Cancelled',
          position: 3,
          color: 'red',
        },
      ],
    },
    {
      universalIdentifier: 'b23b1c0c-1579-4cba-a2b8-42296bed7ffc',
      type: FieldType.DATE_TIME,
      name: 'availableFrom',
      label: 'Available from',
      icon: 'IconCalendarTime',
      isNullable: true,
    },
    {
      universalIdentifier: '0705fdaf-381b-4de4-9a5c-24b790eaa33d',
      type: FieldType.TEXT,
      name: 'note',
      label: 'Patient preference',
      description: 'What the patient asked for, in their words',
      icon: 'IconNote',
      isNullable: true,
    },
  ],
});
