import {
  defineField,
  FieldType,
  OnDeleteAction,
  RelationType,
} from 'twenty-sdk/define';

import { PRACTITIONER_UNIVERSAL_IDENTIFIER } from '../objects/practitioner.object';
import { VISIT_UNIVERSAL_IDENTIFIER } from '../objects/visit.object';
import { VISITS_ON_PRACTITIONER_ID } from './visits-on-practitioner.field';

export const PRACTITIONER_ON_VISIT_ID =
  '269e680f-1532-4c9d-aeb7-ff929b6dcd52';

export default defineField({
  universalIdentifier: PRACTITIONER_ON_VISIT_ID,
  objectUniversalIdentifier: VISIT_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'practitioner',
  label: 'Practitioner',
  icon: 'IconStethoscope',
  relationTargetObjectMetadataUniversalIdentifier:
    PRACTITIONER_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: VISITS_ON_PRACTITIONER_ID,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.SET_NULL,
    joinColumnName: 'practitionerId',
  },
});
