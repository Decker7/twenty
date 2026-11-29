import {
  defineField,
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

export const PERSON_WHATSAPP_NUMBER_FIELD_UNIVERSAL_IDENTIFIER =
  '8f50693a-43a2-423a-a603-940bbec128f9';

export default defineField({
  universalIdentifier: PERSON_WHATSAPP_NUMBER_FIELD_UNIVERSAL_IDENTIFIER,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.PHONES,
  name: 'whatsappNumber',
  label: 'WhatsApp number',
  icon: 'IconBrandWhatsapp',
  isNullable: true,
});
