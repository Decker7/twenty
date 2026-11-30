import { defineField, FieldType } from 'twenty-sdk/define';

import { PATIENT_BRANCH_ACCESS_UNIVERSAL_IDENTIFIER } from '../objects/patient-branch-access.object';

export const ACCESS_REASON_FIELD_UNIVERSAL_IDENTIFIER =
  '987dd38d-73ff-4a7d-b9a4-8a428c4c0331';

export default defineField({
  universalIdentifier: ACCESS_REASON_FIELD_UNIVERSAL_IDENTIFIER,
  objectUniversalIdentifier: PATIENT_BRANCH_ACCESS_UNIVERSAL_IDENTIFIER,
  type: FieldType.SELECT,
  name: 'reason',
  label: 'Earned by',
  description:
    'What first gave this branch access: an enquiry, a booking, or a visit',
  icon: 'IconKey',
  defaultValue: "'VISIT'",
  options: [
    {
      id: 'fda4e27f-3c6e-4e85-85c6-ec3861912390',
      value: 'ENQUIRY',
      label: 'Enquiry',
      position: 0,
      color: 'gray',
    },
    {
      id: 'b80cf297-d378-4dc5-8c99-84a8376ce83b',
      value: 'BOOKING',
      label: 'Booking',
      position: 1,
      color: 'blue',
    },
    {
      id: 'df90b534-196c-4b9d-9b28-ea5b1f4f11bd',
      value: 'VISIT',
      label: 'Visit',
      position: 2,
      color: 'green',
    },
  ],
});
