import {
  defineField,
  FieldType,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { CONSENT_EVENT_UNIVERSAL_IDENTIFIER } from '../objects/consent-event.object';
import { PATIENT_ON_CONSENT_EVENT_ID } from './patient-on-consent-event.field';

export const CONSENT_EVENTS_ON_PERSON_ID =
  'debf4117-ef36-4d9d-892e-7a8c63dd1f2e';

export default defineField({
  universalIdentifier: CONSENT_EVENTS_ON_PERSON_ID,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.RELATION,
  name: 'consentEvents',
  label: 'Consent history',
  icon: 'IconShieldCheck',
  relationTargetObjectMetadataUniversalIdentifier:
    CONSENT_EVENT_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: PATIENT_ON_CONSENT_EVENT_ID,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
