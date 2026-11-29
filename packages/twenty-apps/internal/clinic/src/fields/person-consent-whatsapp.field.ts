import {
  defineField,
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

export const PERSON_CONSENT_WHATSAPP_FIELD_UNIVERSAL_IDENTIFIER =
  'd5b0c9c8-15ba-48a8-a60e-8b049f8d2ba6';

export default defineField({
  universalIdentifier: PERSON_CONSENT_WHATSAPP_FIELD_UNIVERSAL_IDENTIFIER,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.BOOLEAN,
  name: 'consentWhatsapp',
  label: 'Consent: WhatsApp',
  description: 'Patient agreed to be contacted on WhatsApp',
  icon: 'IconBrandWhatsapp',
  defaultValue: false,
});
