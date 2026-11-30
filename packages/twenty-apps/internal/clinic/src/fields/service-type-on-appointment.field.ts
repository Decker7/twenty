import {
  defineField,
  FieldType,
  OnDeleteAction,
  RelationType,
} from 'twenty-sdk/define';

import { APPOINTMENT_UNIVERSAL_IDENTIFIER } from '../objects/appointment.object';
import { SERVICE_TYPE_UNIVERSAL_IDENTIFIER } from '../objects/service-type.object';
import { APPOINTMENTS_ON_SERVICE_TYPE_ID } from './appointments-on-service-type.field';

export const SERVICE_TYPE_ON_APPOINTMENT_ID =
  'afbc1583-3bc7-43e0-aa2c-8fc3cad1adef';

export default defineField({
  universalIdentifier: SERVICE_TYPE_ON_APPOINTMENT_ID,
  objectUniversalIdentifier: APPOINTMENT_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'serviceType',
  label: 'Service type',
  description: 'What the appointment is for; drives the recall cadence',
  icon: 'IconCategory',
  relationTargetObjectMetadataUniversalIdentifier:
    SERVICE_TYPE_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier:
    APPOINTMENTS_ON_SERVICE_TYPE_ID,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.SET_NULL,
    joinColumnName: 'serviceTypeId',
  },
});
