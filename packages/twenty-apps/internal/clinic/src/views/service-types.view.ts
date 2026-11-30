import { defineView, ViewSortDirection, ViewType } from 'twenty-sdk/define';

import {
  SERVICE_TYPE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  SERVICE_TYPE_UNIVERSAL_IDENTIFIER,
} from '../objects/service-type.object';

export const SERVICE_TYPES_VIEW_ID = '46eb9fda-6d82-466d-80d9-6dd58d8ab56f';

export default defineView({
  universalIdentifier: SERVICE_TYPES_VIEW_ID,
  name: 'Service types',
  objectUniversalIdentifier: SERVICE_TYPE_UNIVERSAL_IDENTIFIER,
  type: ViewType.TABLE,
  icon: 'IconCategory',
  position: 5,
  fields: [
    {
      universalIdentifier: '875c9cd9-680b-44e6-92ab-8a7157345d6e',
      fieldMetadataUniversalIdentifier: SERVICE_TYPE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 220,
    },
    {
      universalIdentifier: 'e3f8d418-880f-4818-afe2-326bcd2201a8',
      fieldMetadataUniversalIdentifier: '81363b09-828f-4d9a-b746-4b2cb8cd7450',
      position: 1,
      isVisible: true,
      size: 160,
    },
    {
      universalIdentifier: '80fcdd9a-f57c-43ef-a28f-c683ceda11b9',
      fieldMetadataUniversalIdentifier: '8a2fb5e7-80fd-4f30-b81f-31a3a98bf8c4',
      position: 2,
      isVisible: true,
      size: 100,
    },
  ],
  sorts: [
    {
      universalIdentifier: 'c5c7cc33-e45c-44ed-b5ca-8c4b9fb7bdb5',
      fieldMetadataUniversalIdentifier: SERVICE_TYPE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      direction: ViewSortDirection.ASC,
    },
  ],
});
