import {
  defineView,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  ViewSortDirection,
  ViewType,
} from 'twenty-sdk/define';

import { PERSON_CONSENT_WHATSAPP_FIELD_UNIVERSAL_IDENTIFIER } from '../fields/person-consent-whatsapp.field';
import { PERSON_ENQUIRY_BRANCH_FIELD_UNIVERSAL_IDENTIFIER } from '../fields/person-enquiry-branch.field';
import { PERSON_LAST_VISIT_AT_FIELD_UNIVERSAL_IDENTIFIER } from '../fields/person-last-visit-at.field';
import { PERSON_LIFECYCLE_STAGE_FIELD_UNIVERSAL_IDENTIFIER } from '../fields/person-lifecycle-stage.field';

const PERSON_NAME_FIELD_ID = '20202020-3875-44d5-8c33-a6239011cab8';
const PERSON_PHONES_FIELD_ID = '20202020-0638-448e-8825-439134618022';

export const PATIENTS_VIEW_ID = 'e579362b-5527-494d-9af2-677ca4761863';

export default defineView({
  universalIdentifier: PATIENTS_VIEW_ID,
  name: 'Patients',
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: ViewType.TABLE,
  icon: 'IconUsers',
  position: 2,
  fields: [
    {
      universalIdentifier: '2443eb66-6a79-4724-a8eb-d736ec953286',
      fieldMetadataUniversalIdentifier: PERSON_NAME_FIELD_ID,
      position: 0,
      isVisible: true,
      size: 200,
    },
    {
      universalIdentifier: '6f41ac46-dba1-40a3-b691-ff2bd2d2cd77',
      fieldMetadataUniversalIdentifier: PERSON_PHONES_FIELD_ID,
      position: 1,
      isVisible: true,
      size: 160,
    },
    {
      universalIdentifier: 'beb75d69-4296-43e9-a41f-59cd86ad5c0c',
      fieldMetadataUniversalIdentifier:
        PERSON_LIFECYCLE_STAGE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 140,
    },
    {
      universalIdentifier: '176e3d72-ac55-47ec-bc64-339df6532a97',
      fieldMetadataUniversalIdentifier:
        PERSON_ENQUIRY_BRANCH_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 160,
    },
    {
      universalIdentifier: '6562fdb2-dc50-45ca-998a-f36cdd000bbb',
      fieldMetadataUniversalIdentifier:
        PERSON_LAST_VISIT_AT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 160,
    },
    {
      universalIdentifier: '2b53ce92-c167-4f84-b9df-44a8b7e381e7',
      fieldMetadataUniversalIdentifier:
        PERSON_CONSENT_WHATSAPP_FIELD_UNIVERSAL_IDENTIFIER,
      position: 5,
      isVisible: true,
      size: 120,
    },
  ],
  sorts: [
    {
      universalIdentifier: '34eb6f18-2b18-44ec-8eeb-d6715ef4cc4c',
      fieldMetadataUniversalIdentifier:
        PERSON_LAST_VISIT_AT_FIELD_UNIVERSAL_IDENTIFIER,
      direction: ViewSortDirection.DESC,
    },
  ],
});
