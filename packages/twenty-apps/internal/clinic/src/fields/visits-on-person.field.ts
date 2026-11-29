import {
  defineField,
  FieldType,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { VISIT_UNIVERSAL_IDENTIFIER } from '../objects/visit.object';
import { PATIENT_ON_VISIT_ID } from './patient-on-visit.field';

export const VISITS_ON_PERSON_ID =
  '2a81de83-165d-411e-9a42-804b5eca06d2';

export default defineField({
  universalIdentifier: VISITS_ON_PERSON_ID,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.RELATION,
  name: 'visits',
  label: 'Visits',
  icon: 'IconCalendarCheck',
  relationTargetObjectMetadataUniversalIdentifier: VISIT_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: PATIENT_ON_VISIT_ID,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
