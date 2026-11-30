import { defineObject, FieldType } from 'twenty-sdk/define';

export const DOCUMENT_TEMPLATE_UNIVERSAL_IDENTIFIER =
  '66ed97df-a4c0-4840-857c-5ebf80936328';

export const DOCUMENT_TEMPLATE_NAME_FIELD_UNIVERSAL_IDENTIFIER =
  '1c6dc411-a97e-4bb3-aea8-48a1856338a6';

export default defineObject({
  universalIdentifier: DOCUMENT_TEMPLATE_UNIVERSAL_IDENTIFIER,
  nameSingular: 'documentTemplate',
  namePlural: 'documentTemplates',
  labelSingular: 'Document template',
  labelPlural: 'Document templates',
  description:
    'A printable clinic document: confirmation, referral, or consent form',
  icon: 'IconFileText',
  labelIdentifierFieldMetadataUniversalIdentifier:
    DOCUMENT_TEMPLATE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: DOCUMENT_TEMPLATE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'name',
      label: 'Name',
      description: 'e.g. Appointment confirmation, Referral letter',
      icon: 'IconAbc',
    },
    {
      universalIdentifier: '376be0ad-04d1-4805-ae19-e9e9cd6a5356',
      type: FieldType.SELECT,
      name: 'documentType',
      label: 'Type',
      icon: 'IconCategory',
      options: [
        {
          id: 'ff4305e8-b279-4d30-b9c8-01e91054f934',
          value: 'CONFIRMATION',
          label: 'Appointment confirmation',
          position: 0,
          color: 'blue',
        },
        {
          id: 'b8478280-23d5-4c61-86e1-44e0a33f3ed6',
          value: 'REFERRAL',
          label: 'Referral letter',
          position: 1,
          color: 'purple',
        },
        {
          id: 'ed4d8526-6e88-4ba5-999c-330e6033ebb1',
          value: 'CONSENT',
          label: 'Consent form',
          position: 2,
          color: 'green',
        },
      ],
    },
    {
      universalIdentifier: 'ff4305e8-b279-4d30-b9c8-01e91054f935',
      type: FieldType.RICH_TEXT,
      name: 'body',
      label: 'Body',
      description: 'Markdown with {{placeholders}} filled at generation time',
      icon: 'IconFileDescription',
      isNullable: true,
    },
    {
      universalIdentifier: 'b8478280-23d5-4c61-86e1-44e0a33f3ed7',
      type: FieldType.BOOLEAN,
      name: 'isActive',
      label: 'Active',
      icon: 'IconCheck',
      defaultValue: true,
    },
  ],
});
