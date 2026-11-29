import {
  defineField,
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

export const PERSON_LAST_VISIT_AT_FIELD_UNIVERSAL_IDENTIFIER =
  '615a2059-05de-4beb-8c01-6444259b4ecd';

export default defineField({
  universalIdentifier: PERSON_LAST_VISIT_AT_FIELD_UNIVERSAL_IDENTIFIER,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.DATE_TIME,
  name: 'lastVisitAt',
  label: 'Last visit',
  description: 'Set when a visit is recorded; drives the lapse sweep',
  icon: 'IconClock',
  isNullable: true,
});
