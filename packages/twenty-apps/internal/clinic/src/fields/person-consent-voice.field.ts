import {
  defineField,
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

export const PERSON_CONSENT_VOICE_FIELD_UNIVERSAL_IDENTIFIER =
  'e785ef81-9d6f-413f-92ee-22f4422c5716';

export default defineField({
  universalIdentifier: PERSON_CONSENT_VOICE_FIELD_UNIVERSAL_IDENTIFIER,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.BOOLEAN,
  name: 'consentVoice',
  label: 'Consent: voice call',
  description: 'Patient agreed to be contacted by phone call',
  icon: 'IconPhone',
  defaultValue: false,
});
