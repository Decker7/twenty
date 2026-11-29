import {
  defineField,
  FieldType,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { BRANCH_UNIVERSAL_IDENTIFIER } from '../objects/branch.object';
import { PERSON_ENQUIRY_BRANCH_FIELD_UNIVERSAL_IDENTIFIER } from './person-enquiry-branch.field';

export const ENQUIRY_PATIENTS_ON_BRANCH_ID =
  'a87deea7-618a-4b6a-b32e-d612bd74ac21';

export default defineField({
  universalIdentifier: ENQUIRY_PATIENTS_ON_BRANCH_ID,
  objectUniversalIdentifier: BRANCH_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'enquiryPatients',
  label: 'Enquiries',
  icon: 'IconUserPlus',
  relationTargetObjectMetadataUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  relationTargetFieldMetadataUniversalIdentifier:
    PERSON_ENQUIRY_BRANCH_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
