import {
  defineField,
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

export const PERSON_DUPLICATE_OVERRIDE_REASON_FIELD_UNIVERSAL_IDENTIFIER =
  '131b5e28-fecd-485a-a7be-dfc39d8d6b00';

export default defineField({
  universalIdentifier:
    PERSON_DUPLICATE_OVERRIDE_REASON_FIELD_UNIVERSAL_IDENTIFIER,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.TEXT,
  name: 'duplicateOverrideReason',
  label: 'Duplicate override reason',
  description: 'Why a patient was created despite a matching phone number',
  icon: 'IconNote',
  isNullable: true,
});
