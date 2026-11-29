import { defineView, ViewSortDirection, ViewType } from 'twenty-sdk/define';

import {
  MESSAGE_LOG_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
  MESSAGE_LOG_UNIVERSAL_IDENTIFIER,
} from '../objects/message-log.object';
import { PATIENT_ON_MESSAGE_LOG_ID } from '../fields/patient-on-message-log.field';

const MESSAGE_LABEL_FIELD_ID = 'f2d9f877-787a-4689-964d-0521ca1ab6be';
const MESSAGE_TEMPLATE_FIELD_ID = '94f03e9b-19c3-4c7b-a489-2b919e5443da';
const MESSAGE_SENT_AT_FIELD_ID = 'baf6c0b6-49cb-4b10-87ac-04ae2e55d91a';

export const MESSAGES_VIEW_ID = '6eb9b724-4f6f-4b21-a458-4a1f2ca3a4c0';

export default defineView({
  universalIdentifier: MESSAGES_VIEW_ID,
  name: 'Messages',
  objectUniversalIdentifier: MESSAGE_LOG_UNIVERSAL_IDENTIFIER,
  type: ViewType.TABLE,
  icon: 'IconMessage',
  position: 3,
  fields: [
    {
      universalIdentifier: 'cfb35d9b-f7f6-42db-850f-aeb86f5c3f9a',
      fieldMetadataUniversalIdentifier: MESSAGE_LABEL_FIELD_ID,
      position: 0,
      isVisible: true,
      size: 200,
    },
    {
      universalIdentifier: '34099ef9-f53b-49d0-ba90-3d598e449bfa',
      fieldMetadataUniversalIdentifier: PATIENT_ON_MESSAGE_LOG_ID,
      position: 1,
      isVisible: true,
      size: 160,
    },
    {
      universalIdentifier: '7c4e4bfc-7b34-4d48-95ce-5645a9bf6874',
      fieldMetadataUniversalIdentifier: MESSAGE_TEMPLATE_FIELD_ID,
      position: 2,
      isVisible: true,
      size: 140,
    },
    {
      universalIdentifier: 'b6fdefd6-1239-4a24-adac-c7c868bceeed',
      fieldMetadataUniversalIdentifier:
        MESSAGE_LOG_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 120,
    },
    {
      universalIdentifier: '86b2184c-6835-4943-8b98-09b780c2185c',
      fieldMetadataUniversalIdentifier: MESSAGE_SENT_AT_FIELD_ID,
      position: 4,
      isVisible: true,
      size: 160,
    },
  ],
  sorts: [
    {
      universalIdentifier: 'f819de64-891c-40a1-ac81-b0091321023a',
      fieldMetadataUniversalIdentifier: MESSAGE_SENT_AT_FIELD_ID,
      direction: ViewSortDirection.DESC,
    },
  ],
});
