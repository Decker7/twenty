import {
  defineField,
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

export const PERSON_DATE_OF_BIRTH_FIELD_UNIVERSAL_IDENTIFIER =
  '448efead-1ae6-433e-a9fc-65757eca0cd0';

export default defineField({
  universalIdentifier: PERSON_DATE_OF_BIRTH_FIELD_UNIVERSAL_IDENTIFIER,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.DATE,
  name: 'dateOfBirth',
  label: 'Date of birth',
  icon: 'IconCake',
  isNullable: true,
});
