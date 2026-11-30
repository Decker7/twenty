import { defineField, FieldType } from 'twenty-sdk/define';

import { PATIENT_BRANCH_ACCESS_UNIVERSAL_IDENTIFIER } from '../objects/patient-branch-access.object';

export const ACCESS_GRANTED_AT_FIELD_UNIVERSAL_IDENTIFIER =
  '0fe7f5ad-0765-4327-9dd9-b7433adb3fb6';

export default defineField({
  universalIdentifier: ACCESS_GRANTED_AT_FIELD_UNIVERSAL_IDENTIFIER,
  objectUniversalIdentifier: PATIENT_BRANCH_ACCESS_UNIVERSAL_IDENTIFIER,
  type: FieldType.DATE_TIME,
  name: 'grantedAt',
  label: 'Granted at',
  description: 'When the branch first earned access to this patient',
  icon: 'IconClock',
  isNullable: true,
});
