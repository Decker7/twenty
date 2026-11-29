import {
  defineField,
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

export const PERSON_NO_SHOW_COUNT_FIELD_UNIVERSAL_IDENTIFIER =
  '20b94d9b-8985-4cf8-89f4-246e9b1815cb';

export default defineField({
  universalIdentifier: PERSON_NO_SHOW_COUNT_FIELD_UNIVERSAL_IDENTIFIER,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.NUMBER,
  name: 'noShowCount',
  label: 'No-shows',
  description: 'Appointments neither attended nor cancelled',
  icon: 'IconAlertTriangle',
  defaultValue: 0,
});
