import {
  defineField,
  FieldType,
  OnDeleteAction,
  RelationType,
} from 'twenty-sdk/define';

import { APPOINTMENT_UNIVERSAL_IDENTIFIER } from '../objects/appointment.object';
import { PRACTITIONER_UNIVERSAL_IDENTIFIER } from '../objects/practitioner.object';
import { APPOINTMENTS_ON_PRACTITIONER_ID } from './appointments-on-practitioner.field';

export const PRACTITIONER_ON_APPOINTMENT_ID =
  'da3e2c7c-6b51-4c8b-8c49-8eb54efa132b';

export default defineField({
  universalIdentifier: PRACTITIONER_ON_APPOINTMENT_ID,
  objectUniversalIdentifier: APPOINTMENT_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'practitioner',
  label: 'Practitioner',
  icon: 'IconStethoscope',
  relationTargetObjectMetadataUniversalIdentifier:
    PRACTITIONER_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier:
    APPOINTMENTS_ON_PRACTITIONER_ID,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.CASCADE,
    joinColumnName: 'practitionerId',
  },
});
