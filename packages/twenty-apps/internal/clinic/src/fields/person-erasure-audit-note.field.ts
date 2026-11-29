import {
  defineField,
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

export const PERSON_ERASURE_AUDIT_NOTE_FIELD_UNIVERSAL_IDENTIFIER =
  '1f453440-10cd-4051-ab79-db8845bb413b';

export default defineField({
  universalIdentifier:
    PERSON_ERASURE_AUDIT_NOTE_FIELD_UNIVERSAL_IDENTIFIER,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.TEXT,
  name: 'erasureAuditNote',
  label: 'Erasure note',
  description: 'Request reference, operator, and time of a PDPA erasure',
  icon: 'IconShieldLock',
  isNullable: true,
});
