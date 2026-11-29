import {
  defineField,
  FieldType,
  OnDeleteAction,
  RelationType,
} from 'twenty-sdk/define';

import { APPOINTMENT_UNIVERSAL_IDENTIFIER } from '../objects/appointment.object';
import { VISIT_UNIVERSAL_IDENTIFIER } from '../objects/visit.object';
import { VISIT_ON_APPOINTMENT_ID } from './visit-on-appointment.field';

export const APPOINTMENT_ON_VISIT_ID =
  '370cf2d7-bd80-4a84-92a4-6712afa488c4';

export default defineField({
  universalIdentifier: APPOINTMENT_ON_VISIT_ID,
  objectUniversalIdentifier: VISIT_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'appointment',
  label: 'Appointment',
  icon: 'IconCalendarEvent',
  relationTargetObjectMetadataUniversalIdentifier:
    APPOINTMENT_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: VISIT_ON_APPOINTMENT_ID,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.CASCADE,
    joinColumnName: 'appointmentId',
  },
});
