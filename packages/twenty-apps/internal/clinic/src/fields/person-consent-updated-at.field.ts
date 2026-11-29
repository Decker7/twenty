import {
  defineField,
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

export const PERSON_CONSENT_UPDATED_AT_FIELD_UNIVERSAL_IDENTIFIER =
  'ed442a66-5f3c-418f-97aa-2f2ed7cf3875';

export default defineField({
  universalIdentifier: PERSON_CONSENT_UPDATED_AT_FIELD_UNIVERSAL_IDENTIFIER,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.DATE_TIME,
  name: 'consentUpdatedAt',
  label: 'Consent updated',
  description: 'When consent was last granted or revoked',
  icon: 'IconCalendarClock',
  isNullable: true,
});
