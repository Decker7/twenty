import {
  defineField,
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

export const PERSON_CONSENT_SOURCE_FIELD_UNIVERSAL_IDENTIFIER =
  '3524d26c-a328-44d3-a6ff-706a647b77dc';

export default defineField({
  universalIdentifier: PERSON_CONSENT_SOURCE_FIELD_UNIVERSAL_IDENTIFIER,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.TEXT,
  name: 'consentSource',
  label: 'Consent source',
  description: 'Where consent was captured, e.g. registration form',
  icon: 'IconFileDescription',
  isNullable: true,
});
