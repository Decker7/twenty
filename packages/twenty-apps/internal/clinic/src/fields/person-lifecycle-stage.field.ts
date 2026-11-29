import {
  defineField,
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

export const PERSON_LIFECYCLE_STAGE_FIELD_UNIVERSAL_IDENTIFIER =
  '54325937-b633-4db9-88c4-7e6d4bb93429';

export default defineField({
  universalIdentifier: PERSON_LIFECYCLE_STAGE_FIELD_UNIVERSAL_IDENTIFIER,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.SELECT,
  name: 'lifecycleStage',
  label: 'Lifecycle stage',
  description: 'Where the patient sits between first contact and lapse',
  icon: 'IconProgress',
  defaultValue: "'ENQUIRY'",
  options: [
    {
      id: '31d13277-9986-46f9-8a51-711a8cd0acf0',
      value: 'ENQUIRY',
      label: 'Enquiry',
      position: 0,
      color: 'gray',
    },
    {
      id: '051996cc-4a67-4f2b-a82c-342ee3b24e49',
      value: 'BOOKED',
      label: 'Booked',
      position: 1,
      color: 'blue',
    },
    {
      id: 'cd0914f7-fceb-4660-aad1-92c16b14d2df',
      value: 'ACTIVE',
      label: 'Active',
      position: 2,
      color: 'green',
    },
    {
      id: '0f1db25e-ad4e-4237-bd2d-8aa145cda599',
      value: 'LAPSED',
      label: 'Lapsed',
      position: 3,
      color: 'orange',
    },
  ],
});
