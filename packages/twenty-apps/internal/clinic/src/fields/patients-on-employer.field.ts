import {
  defineField,
  FieldType,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { EMPLOYER_UNIVERSAL_IDENTIFIER } from '../objects/employer.object';
import { EMPLOYER_ON_PERSON_ID } from './employer-on-person.field';

export const PATIENTS_ON_EMPLOYER_ID =
  'b899addc-3e58-48da-b470-68b93b140254';

export default defineField({
  universalIdentifier: PATIENTS_ON_EMPLOYER_ID,
  objectUniversalIdentifier: EMPLOYER_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'patients',
  label: 'Covered patients',
  icon: 'IconUsers',
  relationTargetObjectMetadataUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  relationTargetFieldMetadataUniversalIdentifier: EMPLOYER_ON_PERSON_ID,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
