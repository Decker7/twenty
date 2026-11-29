import { defineIndex } from 'twenty-sdk/define';

import { PATIENT_BRANCH_ACCESS_UNIVERSAL_IDENTIFIER } from '../objects/patient-branch-access.object';
import { BRANCH_ON_ACCESS_ID } from '../fields/branch-on-access.field';
import { PATIENT_ON_ACCESS_ID } from '../fields/patient-on-access.field';

export const ONE_ACCESS_PER_PATIENT_PER_BRANCH_INDEX_ID =
  'f8ebe15c-affb-4080-9895-7d2e404f268a';

export default defineIndex({
  universalIdentifier: ONE_ACCESS_PER_PATIENT_PER_BRANCH_INDEX_ID,
  objectUniversalIdentifier: PATIENT_BRANCH_ACCESS_UNIVERSAL_IDENTIFIER,
  isUnique: true,
  fields: [
    {
      universalIdentifier: '7076e290-202c-470e-8eec-22244cd7689c',
      fieldUniversalIdentifier: PATIENT_ON_ACCESS_ID,
    },
    {
      universalIdentifier: '68fbb28d-93ce-4234-bd9c-734d1e9c6874',
      fieldUniversalIdentifier: BRANCH_ON_ACCESS_ID,
    },
  ],
});
