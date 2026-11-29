import {
  defineField,
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

export const PERSON_PREFERRED_LANGUAGE_FIELD_UNIVERSAL_IDENTIFIER =
  'e55b82bf-8995-4f14-bb67-112035bb7706';

export default defineField({
  universalIdentifier: PERSON_PREFERRED_LANGUAGE_FIELD_UNIVERSAL_IDENTIFIER,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.SELECT,
  name: 'preferredLanguage',
  label: 'Preferred language',
  description: 'Language outbound messages are sent in',
  icon: 'IconLanguage',
  isNullable: true,
  options: [
    {
      id: '674e1d4e-355a-483c-9efd-232cef3a39dc',
      value: 'EN',
      label: 'English',
      position: 0,
      color: 'blue',
    },
    {
      id: '43e2408a-03d3-4643-97c0-71a6cabc3810',
      value: 'MS',
      label: 'Bahasa Melayu',
      position: 1,
      color: 'green',
    },
    {
      id: 'f415b13f-6643-45c3-91c7-b8b7a321a53c',
      value: 'ZH',
      label: 'Chinese',
      position: 2,
      color: 'orange',
    },
    {
      id: 'e584f17f-9e2a-429e-8580-0ff0f1559788',
      value: 'TA',
      label: 'Tamil',
      position: 3,
      color: 'purple',
    },
  ],
});
