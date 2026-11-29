import {
  defineField,
  FieldType,
  OnDeleteAction,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { BRANCH_UNIVERSAL_IDENTIFIER } from '../objects/branch.object';
import { ENQUIRY_PATIENTS_ON_BRANCH_ID } from './enquiry-patients-on-branch.field';

export const PERSON_ENQUIRY_BRANCH_FIELD_UNIVERSAL_IDENTIFIER =
  '1861e245-9472-4e8c-9bbe-37932a39f946';

export default defineField({
  universalIdentifier: PERSON_ENQUIRY_BRANCH_FIELD_UNIVERSAL_IDENTIFIER,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.RELATION,
  name: 'enquiryBranch',
  label: 'Enquiry branch',
  description: 'Branch that owns the first response',
  icon: 'IconBuilding',
  relationTargetObjectMetadataUniversalIdentifier: BRANCH_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier:
    ENQUIRY_PATIENTS_ON_BRANCH_ID,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.SET_NULL,
    joinColumnName: 'enquiryBranchId',
  },
});
