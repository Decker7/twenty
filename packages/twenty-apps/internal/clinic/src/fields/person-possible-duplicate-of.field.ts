import {
  defineField,
  FieldType,
  OnDeleteAction,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { POSSIBLE_DUPLICATES_ON_PERSON_ID } from './possible-duplicates-on-person.field';

export const PERSON_POSSIBLE_DUPLICATE_OF_FIELD_UNIVERSAL_IDENTIFIER =
  'b93bfe85-5401-4b22-b5a7-9423b046418e';

export default defineField({
  universalIdentifier:
    PERSON_POSSIBLE_DUPLICATE_OF_FIELD_UNIVERSAL_IDENTIFIER,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.RELATION,
  name: 'possibleDuplicateOf',
  label: 'Possible duplicate of',
  description: 'Set when another patient already uses the same phone number',
  icon: 'IconCopy',
  relationTargetObjectMetadataUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  relationTargetFieldMetadataUniversalIdentifier:
    POSSIBLE_DUPLICATES_ON_PERSON_ID,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.SET_NULL,
    joinColumnName: 'possibleDuplicateOfId',
  },
});
