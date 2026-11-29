import { defineView, ViewSortDirection, ViewType } from 'twenty-sdk/define';

import {
  VISIT_UNIVERSAL_IDENTIFIER,
  VISIT_VISITED_AT_FIELD_UNIVERSAL_IDENTIFIER,
} from '../objects/visit.object';
import { BRANCH_ON_VISIT_ID } from '../fields/branch-on-visit.field';
import { PATIENT_ON_VISIT_ID } from '../fields/patient-on-visit.field';
import { PRACTITIONER_ON_VISIT_ID } from '../fields/practitioner-on-visit.field';

export const VISITS_VIEW_ID = 'b0e062f9-6db9-4c98-a423-0c435370275b';

export default defineView({
  universalIdentifier: VISITS_VIEW_ID,
  name: 'Visits',
  objectUniversalIdentifier: VISIT_UNIVERSAL_IDENTIFIER,
  type: ViewType.TABLE,
  icon: 'IconCalendarCheck',
  position: 2,
  fields: [
    {
      universalIdentifier: '152bf08d-c119-4567-9db2-581b413f1a68',
      fieldMetadataUniversalIdentifier:
        VISIT_VISITED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 160,
    },
    {
      universalIdentifier: 'cdd8a946-c661-476d-98e1-18f2c0840538',
      fieldMetadataUniversalIdentifier: PATIENT_ON_VISIT_ID,
      position: 1,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'e26c6adb-0738-4f97-ac34-d803b812a80f',
      fieldMetadataUniversalIdentifier: BRANCH_ON_VISIT_ID,
      position: 2,
      isVisible: true,
      size: 140,
    },
    {
      universalIdentifier: '06553003-94b6-4009-a3c6-ea3852551824',
      fieldMetadataUniversalIdentifier: PRACTITIONER_ON_VISIT_ID,
      position: 3,
      isVisible: true,
      size: 160,
    },
  ],
  sorts: [
    {
      universalIdentifier: '6adeb494-8a2c-4859-9ff2-93bdc3fbd590',
      fieldMetadataUniversalIdentifier:
        VISIT_VISITED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      direction: ViewSortDirection.DESC,
    },
  ],
});
