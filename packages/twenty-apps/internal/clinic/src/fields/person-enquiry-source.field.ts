import {
  defineField,
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

export const PERSON_ENQUIRY_SOURCE_FIELD_UNIVERSAL_IDENTIFIER =
  '9b087ba3-cfad-4428-aca7-dd197039b386';

export default defineField({
  universalIdentifier: PERSON_ENQUIRY_SOURCE_FIELD_UNIVERSAL_IDENTIFIER,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.SELECT,
  name: 'enquirySource',
  label: 'Enquiry source',
  description: 'How the patient first reached the clinic',
  icon: 'IconSpeakerphone',
  isNullable: true,
  options: [
    {
      id: '6204fd48-d2e9-4f74-b569-e9a1329657bd',
      value: 'WALK_IN',
      label: 'Walk-in',
      position: 0,
      color: 'gray',
    },
    {
      id: '725b9963-6e72-49b4-b2ed-241b72965761',
      value: 'PHONE',
      label: 'Phone',
      position: 1,
      color: 'blue',
    },
    {
      id: 'a12abf4e-6bb9-4deb-8432-30f2fa044e54',
      value: 'WEBSITE',
      label: 'Website',
      position: 2,
      color: 'green',
    },
    {
      id: '4aaca382-adce-4757-b123-f9e84f335a0a',
      value: 'WHATSAPP',
      label: 'WhatsApp',
      position: 3,
      color: 'turquoise',
    },
    {
      id: 'd872c280-a93e-44f4-8b28-c536314ea085',
      value: 'REFERRAL',
      label: 'Referral',
      position: 4,
      color: 'purple',
    },
    {
      id: '06186910-95ab-44d7-b86a-d978cee5e51b',
      value: 'EMPLOYER',
      label: 'Employer',
      position: 5,
      color: 'orange',
    },
  ],
});
