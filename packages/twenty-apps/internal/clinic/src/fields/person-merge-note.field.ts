import {
  defineField,
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

export const PERSON_MERGE_NOTE_FIELD_UNIVERSAL_IDENTIFIER =
  'b33d65f3-5d4d-4a98-b392-ab36fdf30a65';

export default defineField({
  universalIdentifier: PERSON_MERGE_NOTE_FIELD_UNIVERSAL_IDENTIFIER,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.TEXT,
  name: 'mergeNote',
  label: 'Merge note',
  description: 'Audit trail of records merged into or out of this patient',
  icon: 'IconGitMerge',
  isNullable: true,
});
