import {
  defineField,
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

export const PERSON_NO_SHOW_RISK_FIELD_UNIVERSAL_IDENTIFIER =
  '4b11ba3c-9966-44fc-b449-e0ec14507c46';

export default defineField({
  universalIdentifier: PERSON_NO_SHOW_RISK_FIELD_UNIVERSAL_IDENTIFIER,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.BOOLEAN,
  name: 'noShowRisk',
  label: 'No-show risk',
  description:
    'Two or more no-shows; a follow-up signal, not a recall candidate on its own',
  icon: 'IconAlertTriangle',
  defaultValue: false,
});
