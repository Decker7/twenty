import { defineObject, FieldType } from 'twenty-sdk/define';

export const BRANCH_UNIVERSAL_IDENTIFIER =
  '6a18d4ab-a882-4a7c-9e4f-ab7b91b5283f';

export const BRANCH_NAME_FIELD_UNIVERSAL_IDENTIFIER =
  'e40ccaae-1628-4e5a-9a54-d2983b8ccbae';

export default defineObject({
  universalIdentifier: BRANCH_UNIVERSAL_IDENTIFIER,
  nameSingular: 'branch',
  namePlural: 'branches',
  labelSingular: 'Branch',
  labelPlural: 'Branches',
  description: 'A physical clinic location',
  icon: 'IconBuilding',
  labelIdentifierFieldMetadataUniversalIdentifier:
    BRANCH_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: BRANCH_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'name',
      label: 'Name',
      description: 'Location name, e.g. Bangsar',
      icon: 'IconAbc',
    },
    {
      universalIdentifier: '1a39a549-ac8a-44e3-aab1-c6ea23a90c27',
      type: FieldType.TEXT,
      name: 'code',
      label: 'Code',
      description: 'Short code used by staff, e.g. BGS',
      icon: 'IconHash',
      isNullable: true,
      isUnique: true,
    },
    {
      universalIdentifier: '14b4652b-d5f4-4410-bdb4-04013cb9c170',
      type: FieldType.ADDRESS,
      name: 'locationAddress',
      label: 'Address',
      icon: 'IconMapPin',
      isNullable: true,
    },
    {
      universalIdentifier: 'f2fcd189-7fa8-4e8a-97a1-5e58ccb00585',
      type: FieldType.PHONES,
      name: 'phone',
      label: 'Phone',
      icon: 'IconPhone',
      isNullable: true,
    },
    {
      universalIdentifier: '3841b30b-1513-45c8-a42c-b853306a235a',
      type: FieldType.TEXT,
      name: 'timezone',
      label: 'Timezone',
      description: 'IANA timezone, e.g. Asia/Kuala_Lumpur',
      icon: 'IconWorld',
      isNullable: true,
    },
    {
      universalIdentifier: 'ac82f439-f054-4824-8a21-193142a9d322',
      type: FieldType.NUMBER,
      name: 'recallWindowMonths',
      label: 'Recall window (months)',
      description: 'Months without a visit before a patient is lapsed',
      icon: 'IconCalendarTime',
      defaultValue: 12,
    },
    {
      universalIdentifier: 'f45f8a41-42d6-4159-9997-66c7a6bbbdc9',
      type: FieldType.BOOLEAN,
      name: 'isActive',
      label: 'Active',
      icon: 'IconCheck',
      defaultValue: true,
    },
  ],
});
