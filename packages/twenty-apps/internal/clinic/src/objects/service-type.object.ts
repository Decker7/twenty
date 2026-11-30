import { defineObject, FieldType } from 'twenty-sdk/define';

export const SERVICE_TYPE_UNIVERSAL_IDENTIFIER =
  '63181790-7572-40b7-9a9c-e8501e69ed92';

export const SERVICE_TYPE_NAME_FIELD_UNIVERSAL_IDENTIFIER =
  '43e4823a-f51e-48a0-be01-a776ab9a6b54';

export default defineObject({
  universalIdentifier: SERVICE_TYPE_UNIVERSAL_IDENTIFIER,
  nameSingular: 'serviceType',
  namePlural: 'serviceTypes',
  labelSingular: 'Service type',
  labelPlural: 'Service types',
  description:
    'A kind of appointment, with the recall cadence that belongs to it',
  icon: 'IconCategory',
  labelIdentifierFieldMetadataUniversalIdentifier:
    SERVICE_TYPE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: SERVICE_TYPE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'name',
      label: 'Name',
      description: 'e.g. Dental hygiene, GP consultation, Aesthetics',
      icon: 'IconAbc',
    },
    {
      universalIdentifier: '81363b09-828f-4d9a-b746-4b2cb8cd7450',
      type: FieldType.NUMBER,
      name: 'recallWindowMonths',
      label: 'Recall window (months)',
      description: 'Falls back to the branch window when empty',
      icon: 'IconCalendarTime',
      isNullable: true,
    },
    {
      universalIdentifier: '8a2fb5e7-80fd-4f30-b81f-31a3a98bf8c4',
      type: FieldType.BOOLEAN,
      name: 'isActive',
      label: 'Active',
      icon: 'IconCheck',
      defaultValue: true,
    },
  ],
});
