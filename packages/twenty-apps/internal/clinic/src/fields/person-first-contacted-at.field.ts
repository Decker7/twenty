import {
  defineField,
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

export const PERSON_FIRST_CONTACTED_AT_FIELD_UNIVERSAL_IDENTIFIER =
  '90fcd06a-db91-4b39-8ab8-f3df16029d31';

export default defineField({
  universalIdentifier: PERSON_FIRST_CONTACTED_AT_FIELD_UNIVERSAL_IDENTIFIER,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.DATE_TIME,
  name: 'firstContactedAt',
  label: 'First contacted',
  description:
    'First successful outbound message; enquiry response time is this minus creation time',
  icon: 'IconSend',
  isNullable: true,
});
