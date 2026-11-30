import {
  defineView,
  ViewFilterOperand,
  ViewType,
} from 'twenty-sdk/define';

import { PERSON_ENQUIRY_BRANCH_FIELD_UNIVERSAL_IDENTIFIER } from '../fields/person-enquiry-branch.field';
import { PERSON_ENQUIRY_SOURCE_FIELD_UNIVERSAL_IDENTIFIER } from '../fields/person-enquiry-source.field';
import { PERSON_LIFECYCLE_STAGE_FIELD_UNIVERSAL_IDENTIFIER } from '../fields/person-lifecycle-stage.field';

const PERSON_OBJECT_ID = '20202020-e674-48e5-a542-72570eee7213';
const PERSON_NAME_FIELD_ID = '20202020-3875-44d5-8c33-a6239011cab8';
const PERSON_PHONES_FIELD_ID = '20202020-0638-448e-8825-439134618022';

export const CENTRAL_ENQUIRY_QUEUE_VIEW_ID =
  '1c39510c-36fd-4f39-ac0e-a1dbb48990de';

export default defineView({
  universalIdentifier: CENTRAL_ENQUIRY_QUEUE_VIEW_ID,
  name: 'Central enquiry queue',
  objectUniversalIdentifier: PERSON_OBJECT_ID,
  type: ViewType.TABLE,
  icon: 'IconInbox',
  position: 6,
  fields: [
    {
      universalIdentifier: '5447781e-26b3-47d6-9d79-d1bc0061d441',
      fieldMetadataUniversalIdentifier: PERSON_NAME_FIELD_ID,
      position: 0,
      isVisible: true,
      size: 200,
    },
    {
      universalIdentifier: 'ea804866-66da-4db9-8ac3-c50bcf14c0db',
      fieldMetadataUniversalIdentifier: PERSON_PHONES_FIELD_ID,
      position: 1,
      isVisible: true,
      size: 160,
    },
    {
      universalIdentifier: '13915a3e-5a4b-43e9-8648-4d2af57e3f47',
      fieldMetadataUniversalIdentifier:
        PERSON_ENQUIRY_SOURCE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 140,
    },
  ],
  filters: [
    {
      universalIdentifier: '8543c57b-fd35-47ed-82ff-2ce835e51b64',
      fieldMetadataUniversalIdentifier:
        PERSON_LIFECYCLE_STAGE_FIELD_UNIVERSAL_IDENTIFIER,
      operand: ViewFilterOperand.IS,
      value: '["ENQUIRY"]',
    },
    {
      universalIdentifier: 'c408d6af-70aa-4f6d-bd24-12a4af1c5a55',
      fieldMetadataUniversalIdentifier:
        PERSON_ENQUIRY_BRANCH_FIELD_UNIVERSAL_IDENTIFIER,
      operand: ViewFilterOperand.IS_EMPTY,
      value: '',
    },
  ],
});
