import { defineView, ViewSortDirection, ViewType } from 'twenty-sdk/define';

import {
  APPOINTMENT_STARTS_AT_FIELD_UNIVERSAL_IDENTIFIER,
  APPOINTMENT_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
  APPOINTMENT_UNIVERSAL_IDENTIFIER,
} from '../objects/appointment.object';
import { BRANCH_ON_APPOINTMENT_ID } from '../fields/branch-on-appointment.field';
import { PATIENT_ON_APPOINTMENT_ID } from '../fields/patient-on-appointment.field';

export const APPOINTMENTS_VIEW_ID = '3e45fb8b-b240-41c1-89e2-0bb95a8562f2';

export default defineView({
  universalIdentifier: APPOINTMENTS_VIEW_ID,
  name: 'Appointments',
  objectUniversalIdentifier: APPOINTMENT_UNIVERSAL_IDENTIFIER,
  type: ViewType.TABLE,
  icon: 'IconList',
  position: 1,
  fields: [
    {
      universalIdentifier: '8d089e3f-bc27-430c-ae55-ed45ce779edd',
      fieldMetadataUniversalIdentifier: APPOINTMENT_STARTS_AT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 160,
    },
    {
      universalIdentifier: 'a7c027a8-2cb5-4472-9621-cfce179492ac',
      fieldMetadataUniversalIdentifier: PATIENT_ON_APPOINTMENT_ID,
      position: 1,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'a4242b24-8841-4dc5-98d5-6e1b56b9e691',
      fieldMetadataUniversalIdentifier: BRANCH_ON_APPOINTMENT_ID,
      position: 2,
      isVisible: true,
      size: 140,
    },
    {
      universalIdentifier: 'd4abb444-c9bf-4bf0-8c48-993e86b3652c',
      fieldMetadataUniversalIdentifier: APPOINTMENT_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 120,
    },
  ],
  sorts: [
    {
      universalIdentifier: '35caa21a-64e8-42d0-8022-ac7d25d54fb0',
      fieldMetadataUniversalIdentifier: APPOINTMENT_STARTS_AT_FIELD_UNIVERSAL_IDENTIFIER,
      direction: ViewSortDirection.ASC,
    },
  ],
});
