import {
  defineField,
  FieldType,
  OnDeleteAction,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { EMPLOYER_UNIVERSAL_IDENTIFIER } from '../objects/employer.object';
import { PATIENTS_ON_EMPLOYER_ID } from './patients-on-employer.field';

export const EMPLOYER_ON_PERSON_ID =
  'f6977100-f270-48c2-881b-b74520e520c9';

export default defineField({
  universalIdentifier: EMPLOYER_ON_PERSON_ID,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.RELATION,
  name: 'employer',
  label: 'Employer',
  description: 'Company covering this patient, if any',
  icon: 'IconBuildingFactory',
  relationTargetObjectMetadataUniversalIdentifier: EMPLOYER_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: PATIENTS_ON_EMPLOYER_ID,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.SET_NULL,
    joinColumnName: 'employerId',
  },
});
