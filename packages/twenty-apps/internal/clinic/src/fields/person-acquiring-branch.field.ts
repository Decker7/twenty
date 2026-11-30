import {
  defineField,
  FieldType,
  OnDeleteAction,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { BRANCH_UNIVERSAL_IDENTIFIER } from '../objects/branch.object';
import { ACQUIRED_PATIENTS_ON_BRANCH_ID } from './acquired-patients-on-branch.field';

export const PERSON_ACQUIRING_BRANCH_FIELD_UNIVERSAL_IDENTIFIER =
  '324c0b2c-139f-43be-9ebd-ac81fb60012a';

export default defineField({
  universalIdentifier: PERSON_ACQUIRING_BRANCH_FIELD_UNIVERSAL_IDENTIFIER,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.RELATION,
  name: 'acquiringBranch',
  label: 'Acquired by',
  description:
    'The branch that first enquired or booked this patient; makes cross-branch poaching visible',
  icon: 'IconFlag',
  relationTargetObjectMetadataUniversalIdentifier: BRANCH_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier:
    ACQUIRED_PATIENTS_ON_BRANCH_ID,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.SET_NULL,
    joinColumnName: 'acquiringBranchId',
  },
});
