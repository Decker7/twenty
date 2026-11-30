import {
  defineField,
  FieldType,
  OnDeleteAction,
  RelationType,
} from 'twenty-sdk/define';

import { SERVICE_TYPE_UNIVERSAL_IDENTIFIER } from '../objects/service-type.object';
import { VISIT_UNIVERSAL_IDENTIFIER } from '../objects/visit.object';
import { VISITS_ON_SERVICE_TYPE_ID } from './visits-on-service-type.field';

export const SERVICE_TYPE_ON_VISIT_ID =
  'ca7fc092-375c-4aef-9217-8cdda47fcb5b';

export default defineField({
  universalIdentifier: SERVICE_TYPE_ON_VISIT_ID,
  objectUniversalIdentifier: VISIT_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'serviceType',
  label: 'Service type',
  description: 'Copied from the appointment; drives the recall cadence',
  icon: 'IconCategory',
  relationTargetObjectMetadataUniversalIdentifier:
    SERVICE_TYPE_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: VISITS_ON_SERVICE_TYPE_ID,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.SET_NULL,
    joinColumnName: 'serviceTypeId',
  },
});
