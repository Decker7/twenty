import {
  defineField,
  FieldType,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { PERSON_POSSIBLE_DUPLICATE_OF_FIELD_UNIVERSAL_IDENTIFIER } from './person-possible-duplicate-of.field';

export const POSSIBLE_DUPLICATES_ON_PERSON_ID =
  '4543e6ce-c839-4f76-adcb-e035f5615f42';

export default defineField({
  universalIdentifier: POSSIBLE_DUPLICATES_ON_PERSON_ID,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.RELATION,
  name: 'possibleDuplicates',
  label: 'Possible duplicates',
  icon: 'IconCopy',
  relationTargetObjectMetadataUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  relationTargetFieldMetadataUniversalIdentifier:
    PERSON_POSSIBLE_DUPLICATE_OF_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
