import { defineView, ViewType } from 'twenty-sdk/define';

import {
  RECALL_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
  RECALL_UNIVERSAL_IDENTIFIER,
} from '../objects/recall.object';
import { BRANCH_ON_RECALL_ID } from '../fields/branch-on-recall.field';
import { PATIENT_ON_RECALL_ID } from '../fields/patient-on-recall.field';

const RECALL_LABEL_FIELD_ID = 'fd829c72-61cc-4f2b-935e-f08c367502cc';
const RECALL_ATTEMPTS_FIELD_ID = '40872a0b-02c1-42f4-aa86-d35da59e68a1';
const RECALL_LAST_ATTEMPT_FIELD_ID = '8263ed8a-f69d-4ca4-8b0f-35c10ae1ae77';

export const RECALL_BOARD_VIEW_ID = '6163b2f6-43f0-4fc0-bd6c-46e036653acd';

export default defineView({
  universalIdentifier: RECALL_BOARD_VIEW_ID,
  name: 'Recall board',
  objectUniversalIdentifier: RECALL_UNIVERSAL_IDENTIFIER,
  type: ViewType.KANBAN,
  icon: 'IconPhoneCall',
  position: 0,
  mainGroupByFieldMetadataUniversalIdentifier:
    RECALL_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: '02b8147a-1f6a-4df3-975c-9bdfae848121',
      fieldMetadataUniversalIdentifier: RECALL_LABEL_FIELD_ID,
      position: 0,
      isVisible: true,
      size: 200,
    },
    {
      universalIdentifier: '7554592c-edd9-434f-8015-dc2f0ae46495',
      fieldMetadataUniversalIdentifier: PATIENT_ON_RECALL_ID,
      position: 1,
      isVisible: true,
      size: 160,
    },
    {
      universalIdentifier: 'c6932705-3c9a-4f92-899e-19a10babafda',
      fieldMetadataUniversalIdentifier: BRANCH_ON_RECALL_ID,
      position: 2,
      isVisible: true,
      size: 140,
    },
    {
      universalIdentifier: '60ec1aa0-143f-4dde-b6e4-9a20443a3512',
      fieldMetadataUniversalIdentifier: RECALL_ATTEMPTS_FIELD_ID,
      position: 3,
      isVisible: true,
      size: 100,
    },
    {
      universalIdentifier: '39abd5de-94ab-46c0-aaf5-17135d858f5c',
      fieldMetadataUniversalIdentifier: RECALL_LAST_ATTEMPT_FIELD_ID,
      position: 4,
      isVisible: true,
      size: 160,
    },
  ],
});
