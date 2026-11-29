import {
  defineView,
  ViewFilterOperand,
  ViewSortDirection,
  ViewType,
} from 'twenty-sdk/define';

import {
  BRANCH_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  BRANCH_UNIVERSAL_IDENTIFIER,
} from '../objects/branch.object';

export const ACTIVE_BRANCHES_VIEW_ID =
  '1b1bc799-500a-4783-85e7-1f6000d35e80';

export default defineView({
  universalIdentifier: ACTIVE_BRANCHES_VIEW_ID,
  name: 'Active branches',
  objectUniversalIdentifier: BRANCH_UNIVERSAL_IDENTIFIER,
  type: ViewType.TABLE,
  icon: 'IconBuilding',
  position: 0,
  fields: [
    {
      universalIdentifier: '03aa8930-e3c4-4370-b3cd-60c95371f562',
      fieldMetadataUniversalIdentifier: BRANCH_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 200,
    },
    {
      universalIdentifier: 'de51a367-5794-4872-9027-88d23c2bf4ad',
      fieldMetadataUniversalIdentifier: '1a39a549-ac8a-44e3-aab1-c6ea23a90c27',
      position: 1,
      isVisible: true,
      size: 100,
    },
    {
      universalIdentifier: 'f6f68d5d-4784-4e71-a358-cec1e661510d',
      fieldMetadataUniversalIdentifier: 'f2fcd189-7fa8-4e8a-97a1-5e58ccb00585',
      position: 2,
      isVisible: true,
      size: 160,
    },
    {
      universalIdentifier: 'ad33be66-f826-42bf-82a0-a44f86bd7ef9',
      fieldMetadataUniversalIdentifier: 'ac82f439-f054-4824-8a21-193142a9d322',
      position: 3,
      isVisible: true,
      size: 160,
    },
  ],
  filters: [
    {
      universalIdentifier: 'e7a22eaf-4cb7-4c2e-9c82-47aa2fc49de5',
      fieldMetadataUniversalIdentifier: 'f45f8a41-42d6-4159-9997-66c7a6bbbdc9',
      operand: ViewFilterOperand.IS,
      value: true,
    },
  ],
  sorts: [
    {
      universalIdentifier: '7a314714-da25-4388-977e-beeac1ca2203',
      fieldMetadataUniversalIdentifier: BRANCH_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      direction: ViewSortDirection.ASC,
    },
  ],
});
