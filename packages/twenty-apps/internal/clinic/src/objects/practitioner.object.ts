import { defineObject, FieldType } from 'twenty-sdk/define';

export const PRACTITIONER_UNIVERSAL_IDENTIFIER =
  '36588d7c-6dfa-419c-92ae-150cd957bd9c';

export const PRACTITIONER_NAME_FIELD_UNIVERSAL_IDENTIFIER =
  'b3c50594-b547-4c5c-acc4-81d6ac36ad03';

export default defineObject({
  universalIdentifier: PRACTITIONER_UNIVERSAL_IDENTIFIER,
  nameSingular: 'practitioner',
  namePlural: 'practitioners',
  labelSingular: 'Practitioner',
  labelPlural: 'Practitioners',
  description: 'A clinician who sees patients, with or without a login',
  icon: 'IconStethoscope',
  labelIdentifierFieldMetadataUniversalIdentifier:
    PRACTITIONER_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: PRACTITIONER_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.FULL_NAME,
      name: 'name',
      label: 'Name',
      icon: 'IconAbc',
    },
    {
      universalIdentifier: 'ca2d8781-1876-4cad-ae96-c25d4b3c458a',
      type: FieldType.MULTI_SELECT,
      name: 'specialties',
      label: 'Specialties',
      icon: 'IconStethoscope',
      isNullable: true,
      options: [
        {
          id: '71594675-6040-4bcb-9186-e16bb9fa5844',
          value: 'GENERAL_MEDICINE',
          label: 'General medicine',
          position: 0,
          color: 'blue',
        },
        {
          id: '196899d0-98e3-471a-9d38-5a924e305028',
          value: 'DENTISTRY',
          label: 'Dentistry',
          position: 1,
          color: 'green',
        },
        {
          id: 'de06bf2c-6c8c-4d2c-b4eb-f480e85137a2',
          value: 'DERMATOLOGY',
          label: 'Dermatology',
          position: 2,
          color: 'orange',
        },
        {
          id: 'fc30056a-c86a-403a-9a44-198e1c670459',
          value: 'PAEDIATRICS',
          label: 'Paediatrics',
          position: 3,
          color: 'turquoise',
        },
        {
          id: '479a86cd-e57c-4610-a830-5b001207460c',
          value: 'PHYSIOTHERAPY',
          label: 'Physiotherapy',
          position: 4,
          color: 'purple',
        },
      ],
    },
    {
      universalIdentifier: '17e9d10c-e2e8-48fd-9fe1-a31b15abd5fe',
      type: FieldType.BOOLEAN,
      name: 'isActive',
      label: 'Active',
      icon: 'IconCheck',
      defaultValue: true,
    },
  ],
});
