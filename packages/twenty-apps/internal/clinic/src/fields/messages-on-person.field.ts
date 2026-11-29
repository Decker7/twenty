import {
  defineField,
  FieldType,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { MESSAGE_LOG_UNIVERSAL_IDENTIFIER } from '../objects/message-log.object';
import { PATIENT_ON_MESSAGE_LOG_ID } from './patient-on-message-log.field';

export const MESSAGES_ON_PERSON_ID =
  '7f57c3fb-9826-4948-9b12-07260e8676a3';

export default defineField({
  universalIdentifier: MESSAGES_ON_PERSON_ID,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.RELATION,
  name: 'messages',
  label: 'Messages',
  icon: 'IconMessage',
  relationTargetObjectMetadataUniversalIdentifier:
    MESSAGE_LOG_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: PATIENT_ON_MESSAGE_LOG_ID,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
