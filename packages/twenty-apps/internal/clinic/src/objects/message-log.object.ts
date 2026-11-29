import { defineObject, FieldType } from 'twenty-sdk/define';

export const MESSAGE_LOG_UNIVERSAL_IDENTIFIER =
  '7052e0f4-290e-4900-aa2d-11fe3af6641a';

export const MESSAGE_LOG_LABEL_FIELD_UNIVERSAL_IDENTIFIER =
  'f2d9f877-787a-4689-964d-0521ca1ab6be';

export const MESSAGE_LOG_DEDUPE_KEY_FIELD_UNIVERSAL_IDENTIFIER =
  '099c68d3-7d98-4b7b-9d7f-04a06842ead5';

export const MESSAGE_LOG_STATUS_FIELD_UNIVERSAL_IDENTIFIER =
  'a4b39df0-0705-4799-8b9e-0279dfd62851';

export default defineObject({
  universalIdentifier: MESSAGE_LOG_UNIVERSAL_IDENTIFIER,
  nameSingular: 'messageLog',
  namePlural: 'messageLogs',
  labelSingular: 'Message',
  labelPlural: 'Messages',
  description: 'Every outbound patient message and what happened to it',
  icon: 'IconMessage',
  labelIdentifierFieldMetadataUniversalIdentifier:
    MESSAGE_LOG_LABEL_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: MESSAGE_LOG_LABEL_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'label',
      label: 'Message',
      description: 'How the message is listed, e.g. Reminder to Aisyah',
      icon: 'IconAbc',
      isNullable: true,
    },
    {
      universalIdentifier: '9089040b-b42a-4e11-9898-034f36912e42',
      type: FieldType.SELECT,
      name: 'channel',
      label: 'Channel',
      icon: 'IconSend',
      defaultValue: "'WHATSAPP'",
      options: [
        {
          id: 'db843f81-c851-4572-8364-6ac7eaffdff3',
          value: 'WHATSAPP',
          label: 'WhatsApp',
          position: 0,
          color: 'green',
        },
        {
          id: '534c0ec7-13b1-4938-99d9-f8b7ba04302b',
          value: 'EMAIL',
          label: 'Email',
          position: 1,
          color: 'blue',
        },
      ],
    },
    {
      universalIdentifier: '94f03e9b-19c3-4c7b-a489-2b919e5443da',
      type: FieldType.SELECT,
      name: 'template',
      label: 'Template',
      icon: 'IconTemplate',
      options: [
        {
          id: '0c3a9f40-0b0b-4193-98e9-faca00c721e5',
          value: 'REMINDER_24H',
          label: '24h reminder',
          position: 0,
          color: 'blue',
        },
        {
          id: '98fe7c46-e524-4eac-8c48-6e720918603b',
          value: 'REMINDER_2H',
          label: '2h reminder',
          position: 1,
          color: 'turquoise',
        },
        {
          id: 'e0bb64cf-b8f3-45f8-97eb-fdea95e1cc8d',
          value: 'RECALL',
          label: 'Recall',
          position: 2,
          color: 'orange',
        },
        {
          id: '595f3a7c-e015-44ba-beaa-217afb8cddb2',
          value: 'INBOUND_REPLY',
          label: 'Inbound reply',
          position: 3,
          color: 'gray',
        },
      ],
    },
    {
      universalIdentifier: '838370eb-d91b-494a-858b-8c4142e6bcf7',
      type: FieldType.TEXT,
      name: 'language',
      label: 'Language',
      icon: 'IconLanguage',
      isNullable: true,
    },
    {
      universalIdentifier: MESSAGE_LOG_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.SELECT,
      name: 'status',
      label: 'Status',
      icon: 'IconProgress',
      defaultValue: "'PENDING'",
      options: [
        {
          id: '42c6b5ed-aa64-47d4-a3e0-e94157fd1ae1',
          value: 'PENDING',
          label: 'Pending',
          position: 0,
          color: 'gray',
        },
        {
          id: 'dca3773e-8e37-4b40-a367-3b3e7b40da44',
          value: 'SENT',
          label: 'Sent',
          position: 1,
          color: 'green',
        },
        {
          id: 'b840ee49-fc7e-4c98-8d43-a4befae3b96b',
          value: 'FAILED',
          label: 'Failed',
          position: 2,
          color: 'red',
        },
        {
          id: 'f7b8ce32-fec9-4ac1-84bc-f3c52d947903',
          value: 'SKIPPED',
          label: 'Skipped',
          position: 3,
          color: 'orange',
        },
        {
          id: 'eaff0dd3-f371-4c5d-882a-576c7707555f',
          value: 'RECEIVED',
          label: 'Received',
          position: 4,
          color: 'blue',
        },
      ],
    },
    {
      universalIdentifier: 'baf6c0b6-49cb-4b10-87ac-04ae2e55d91a',
      type: FieldType.DATE_TIME,
      name: 'sentAt',
      label: 'Sent at',
      icon: 'IconClock',
      isNullable: true,
    },
    {
      universalIdentifier: '9d5dd7dc-9a71-4760-b2f8-d68f43772087',
      type: FieldType.TEXT,
      name: 'failureReason',
      label: 'Failure reason',
      icon: 'IconAlertTriangle',
      isNullable: true,
    },
    {
      universalIdentifier: '4b0f67f7-9561-4206-a71a-8c6468858a3b',
      type: FieldType.TEXT,
      name: 'providerMessageId',
      label: 'Provider message ID',
      icon: 'IconHash',
      isNullable: true,
    },
    {
      universalIdentifier: MESSAGE_LOG_DEDUPE_KEY_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'dedupeKey',
      label: 'Dedupe key',
      description: 'Identifies one intended send, e.g. appointment:reminder24h',
      icon: 'IconFingerprint',
      isNullable: true,
      isUnique: true,
    },
  ],
});
