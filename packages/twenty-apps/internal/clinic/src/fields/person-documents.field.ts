import {
  defineField,
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

export const PERSON_DOCUMENTS_FIELD_UNIVERSAL_IDENTIFIER =
  '2607917e-85fb-4b07-824c-67fd4361efa8';

export default defineField({
  universalIdentifier: PERSON_DOCUMENTS_FIELD_UNIVERSAL_IDENTIFIER,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.FILES,
  name: 'documents',
  label: 'Documents',
  description: 'IC copy, insurance card, referral letters, generated PDFs',
  icon: 'IconPaperclip',
  isNullable: true,
  universalSettings: { maxNumberOfValues: 20 },
});
