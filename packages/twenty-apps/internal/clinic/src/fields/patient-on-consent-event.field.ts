import {
  defineField,
  FieldType,
  OnDeleteAction,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { CONSENT_EVENT_UNIVERSAL_IDENTIFIER } from '../objects/consent-event.object';
import { CONSENT_EVENTS_ON_PERSON_ID } from './consent-events-on-person.field';

export const PATIENT_ON_CONSENT_EVENT_ID =
  '06572f93-c99d-47d6-8824-318333eaeb72';

export default defineField({
  universalIdentifier: PATIENT_ON_CONSENT_EVENT_ID,
  objectUniversalIdentifier: CONSENT_EVENT_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'patient',
  label: 'Patient',
  icon: 'IconUser',
  relationTargetObjectMetadataUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  relationTargetFieldMetadataUniversalIdentifier: CONSENT_EVENTS_ON_PERSON_ID,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.CASCADE,
    joinColumnName: 'patientId',
  },
});
