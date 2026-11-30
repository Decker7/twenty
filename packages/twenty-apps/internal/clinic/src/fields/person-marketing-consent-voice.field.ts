import {
  defineField,
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

export const PERSON_MARKETING_CONSENT_VOICE_FIELD_UNIVERSAL_IDENTIFIER =
  'b8c6013d-7fa7-4f37-8847-c1dd7b44040e';

export default defineField({
  universalIdentifier:
    PERSON_MARKETING_CONSENT_VOICE_FIELD_UNIVERSAL_IDENTIFIER,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.BOOLEAN,
  name: 'marketingConsentVoice',
  label: 'Marketing consent: voice call',
  description: 'Agreed to recall and promotional phone calls',
  icon: 'IconSpeakerphone',
  defaultValue: false,
});
