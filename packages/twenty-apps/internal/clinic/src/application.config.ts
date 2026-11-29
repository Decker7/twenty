import { defineApplication } from 'twenty-sdk/define';

export const APPLICATION_UNIVERSAL_IDENTIFIER =
  'cfcf96a6-f404-4b52-918f-491c8ef3d4ef';

export default defineApplication({
  universalIdentifier: APPLICATION_UNIVERSAL_IDENTIFIER,
  displayName: 'Clinic',
  description: 'Branches and staff assignments for a multi-branch clinic',
});
