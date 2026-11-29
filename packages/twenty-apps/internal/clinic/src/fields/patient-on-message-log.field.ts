import {
  defineField,
  FieldType,
  OnDeleteAction,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { MESSAGE_LOG_UNIVERSAL_IDENTIFIER } from '../objects/message-log.object';
import { MESSAGES_ON_PERSON_ID } from './messages-on-person.field';

export const PATIENT_ON_MESSAGE_LOG_ID =
  'fa85b6e0-281a-4ce7-b8e5-aae847651a2d';

export default defineField({
  universalIdentifier: PATIENT_ON_MESSAGE_LOG_ID,
  objectUniversalIdentifier: MESSAGE_LOG_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'patient',
  label: 'Patient',
  icon: 'IconUser',
  relationTargetObjectMetadataUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  relationTargetFieldMetadataUniversalIdentifier: MESSAGES_ON_PERSON_ID,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.CASCADE,
    joinColumnName: 'patientId',
  },
});
