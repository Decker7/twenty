import {
  defineField,
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

export const PERSON_NATIONAL_ID_FIELD_UNIVERSAL_IDENTIFIER =
  '4158e598-f0c2-4492-bcae-3d992c4122b9';

export default defineField({
  universalIdentifier: PERSON_NATIONAL_ID_FIELD_UNIVERSAL_IDENTIFIER,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.TEXT,
  name: 'nationalId',
  label: 'National ID',
  description: 'National ID or passport number; the hard key for identity',
  icon: 'IconId',
  isNullable: true,
  isUnique: true,
});
