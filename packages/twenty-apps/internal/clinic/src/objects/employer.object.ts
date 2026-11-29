import { defineObject, FieldType } from 'twenty-sdk/define';

export const EMPLOYER_UNIVERSAL_IDENTIFIER =
  '0b4ddf03-d57e-4de4-85c1-109954390d08';

export const EMPLOYER_NAME_FIELD_UNIVERSAL_IDENTIFIER =
  'ba042a38-aa89-4502-85a2-3ad7063df921';

export default defineObject({
  universalIdentifier: EMPLOYER_UNIVERSAL_IDENTIFIER,
  nameSingular: 'employer',
  namePlural: 'employers',
  labelSingular: 'Employer',
  labelPlural: 'Employers',
  description: 'A company whose staff the clinic treats',
  icon: 'IconBuildingFactory',
  labelIdentifierFieldMetadataUniversalIdentifier:
    EMPLOYER_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: EMPLOYER_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'name',
      label: 'Company',
      icon: 'IconAbc',
    },
    {
      universalIdentifier: '57d3d213-8242-4d7b-8abd-89d6a52c5c12',
      type: FieldType.TEXT,
      name: 'contactName',
      label: 'Contact person',
      icon: 'IconUser',
      isNullable: true,
    },
    {
      universalIdentifier: '850b322c-de04-4af5-8781-c651e7e4498e',
      type: FieldType.EMAILS,
      name: 'contactEmail',
      label: 'Contact email',
      icon: 'IconMail',
      isNullable: true,
    },
    {
      universalIdentifier: '7184a44c-c9df-4c35-bb1b-c5535ea99cf1',
      type: FieldType.PHONES,
      name: 'contactPhone',
      label: 'Contact phone',
      icon: 'IconPhone',
      isNullable: true,
    },
    {
      universalIdentifier: '96c72cec-b3d4-4051-8033-97e1881c5142',
      type: FieldType.BOOLEAN,
      name: 'isActive',
      label: 'Active',
      icon: 'IconCheck',
      defaultValue: true,
    },
  ],
});
