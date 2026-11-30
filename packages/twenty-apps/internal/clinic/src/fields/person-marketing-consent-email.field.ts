import {
  defineField,
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

export const PERSON_MARKETING_CONSENT_EMAIL_FIELD_UNIVERSAL_IDENTIFIER =
  '4b4ffb68-09f3-4097-832b-b1fb44df6a1a';

export default defineField({
  universalIdentifier:
    PERSON_MARKETING_CONSENT_EMAIL_FIELD_UNIVERSAL_IDENTIFIER,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.BOOLEAN,
  name: 'marketingConsentEmail',
  label: 'Marketing consent: email',
  description: 'Agreed to recall and promotional emails',
  icon: 'IconSpeakerphone',
  defaultValue: false,
});
