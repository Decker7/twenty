import { defineObject, FieldType } from 'twenty-sdk/define';

export const RECALL_UNIVERSAL_IDENTIFIER =
  'b6773299-cb91-49b5-ba20-445ffa48fe92';

export const RECALL_LABEL_FIELD_UNIVERSAL_IDENTIFIER =
  'fd829c72-61cc-4f2b-935e-f08c367502cc';

export const RECALL_STATUS_FIELD_UNIVERSAL_IDENTIFIER =
  'dfba0bb3-377f-48cd-857e-bb759f054f69';

export default defineObject({
  universalIdentifier: RECALL_UNIVERSAL_IDENTIFIER,
  nameSingular: 'recall',
  namePlural: 'recalls',
  labelSingular: 'Recall',
  labelPlural: 'Recalls',
  description: 'Outreach to a lapsed or drifting patient',
  icon: 'IconPhoneCall',
  labelIdentifierFieldMetadataUniversalIdentifier:
    RECALL_LABEL_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: RECALL_LABEL_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'label',
      label: 'Recall',
      description: 'How the recall is listed, e.g. Aisyah (no-shows)',
      icon: 'IconAbc',
      isNullable: true,
    },
    {
      universalIdentifier: RECALL_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.SELECT,
      name: 'status',
      label: 'Status',
      icon: 'IconProgress',
      defaultValue: "'PENDING'",
      options: [
        {
          id: '2c989e9d-e2a9-4a67-95e1-8427aba0dc3f',
          value: 'PENDING',
          label: 'Pending',
          position: 0,
          color: 'gray',
        },
        {
          id: 'b51c6942-0700-42bf-bdc6-c60b3fe05085',
          value: 'ATTEMPTED',
          label: 'Attempted',
          position: 1,
          color: 'blue',
        },
        {
          id: '3ba3df2a-bd8d-411d-9d9d-b8125de65735',
          value: 'BOOKED',
          label: 'Booked',
          position: 2,
          color: 'green',
        },
        {
          id: '2d92426e-9e70-4f21-90c9-496621dbb4d3',
          value: 'DECLINED',
          label: 'Declined',
          position: 3,
          color: 'orange',
        },
        {
          id: '16909510-fc0f-46b3-a62d-c44be6ff2c25',
          value: 'UNREACHABLE',
          label: 'Unreachable',
          position: 4,
          color: 'yellow',
        },
        {
          id: 'ac56c5a0-9afa-4ee6-b3ea-5cbd95e0fef7',
          value: 'EXHAUSTED',
          label: 'Exhausted',
          position: 5,
          color: 'red',
        },
      ],
    },
    {
      universalIdentifier: '40872a0b-02c1-42f4-aa86-d35da59e68a1',
      type: FieldType.NUMBER,
      name: 'attempts',
      label: 'Attempts',
      icon: 'IconRepeat',
      defaultValue: 0,
    },
    {
      universalIdentifier: '8263ed8a-f69d-4ca4-8b0f-35c10ae1ae77',
      type: FieldType.DATE_TIME,
      name: 'lastAttemptAt',
      label: 'Last attempt',
      icon: 'IconClock',
      isNullable: true,
    },
    {
      universalIdentifier: '5a19c72c-a6b8-472d-8fb3-39a51113a967',
      type: FieldType.DATE_TIME,
      name: 'dueAt',
      label: 'Due at',
      icon: 'IconCalendarTime',
      isNullable: true,
    },
    {
      universalIdentifier: '82bba982-f069-4279-bf03-239e80dc3697',
      type: FieldType.TEXT,
      name: 'outcomeNote',
      label: 'Outcome note',
      icon: 'IconNote',
      isNullable: true,
    },
  ],
});
