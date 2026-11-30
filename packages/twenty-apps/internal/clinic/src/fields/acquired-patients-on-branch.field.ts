import {
  defineField,
  FieldType,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { BRANCH_UNIVERSAL_IDENTIFIER } from '../objects/branch.object';
import { PERSON_ACQUIRING_BRANCH_FIELD_UNIVERSAL_IDENTIFIER } from './person-acquiring-branch.field';

export const ACQUIRED_PATIENTS_ON_BRANCH_ID =
  '89b49fea-d739-4dc4-9858-93ee737822a5';

export default defineField({
  universalIdentifier: ACQUIRED_PATIENTS_ON_BRANCH_ID,
  objectUniversalIdentifier: BRANCH_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'acquiredPatients',
  label: 'Acquired patients',
  icon: 'IconFlag',
  relationTargetObjectMetadataUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  relationTargetFieldMetadataUniversalIdentifier:
    PERSON_ACQUIRING_BRANCH_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
