import { defineApplicationRole } from 'twenty-sdk/define';

export const CLINIC_DEFAULT_ROLE_UNIVERSAL_IDENTIFIER =
  '0d1f3c58-5f1e-4b2a-9c47-6e2a8b90d3a1';

export default defineApplicationRole({
  universalIdentifier: CLINIC_DEFAULT_ROLE_UNIVERSAL_IDENTIFIER,
  label: 'Clinic app role',
  description: 'Role the Clinic app operations run as',
  recordsPermissions: {
    canReadAllRecords: true,
    canCreateAllRecords: true,
    canUpdateAllRecords: true,
    canSoftDeleteAllRecords: false,
    canDestroyAllRecords: false,
  },
});
