import {
  defineField,
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

export const PERSON_MARKETING_CONSENT_WHATSAPP_FIELD_UNIVERSAL_IDENTIFIER =
  '204ae8f6-a386-4a2d-97f5-ee079dddcb46';

export default defineField({
  universalIdentifier:
    PERSON_MARKETING_CONSENT_WHATSAPP_FIELD_UNIVERSAL_IDENTIFIER,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.BOOLEAN,
  name: 'marketingConsentWhatsapp',
  label: 'Marketing consent: WhatsApp',
  description: 'Agreed to recall and promotional messages on WhatsApp',
  icon: 'IconSpeakerphone',
  defaultValue: false,
});
