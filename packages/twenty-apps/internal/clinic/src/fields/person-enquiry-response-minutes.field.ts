import {
  defineField,
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

export const PERSON_ENQUIRY_RESPONSE_MINUTES_FIELD_UNIVERSAL_IDENTIFIER =
  'f23a852f-1502-402e-9f7d-f3a075a94c4b';

export default defineField({
  universalIdentifier:
    PERSON_ENQUIRY_RESPONSE_MINUTES_FIELD_UNIVERSAL_IDENTIFIER,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.NUMBER,
  name: 'enquiryResponseMinutes',
  label: 'Enquiry response (minutes)',
  description: 'Minutes from enquiry creation to the first outbound message',
  icon: 'IconClock',
  isNullable: true,
});
