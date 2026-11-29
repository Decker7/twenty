import {
  defineField,
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

export const PERSON_CONSENT_EMAIL_FIELD_UNIVERSAL_IDENTIFIER =
  '6d8fff0c-3edf-4225-8770-b42d96c0ef8c';

export default defineField({
  universalIdentifier: PERSON_CONSENT_EMAIL_FIELD_UNIVERSAL_IDENTIFIER,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.BOOLEAN,
  name: 'consentEmail',
  label: 'Consent: email',
  description: 'Patient agreed to be contacted by email',
  icon: 'IconMail',
  defaultValue: false,
});
