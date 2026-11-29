import { defineIndex } from 'twenty-sdk/define';

import { BRANCH_MEMBERSHIP_UNIVERSAL_IDENTIFIER } from '../objects/branch-membership.object';
import { BRANCH_ON_ASSIGNMENT_ID } from '../fields/branch-on-assignment.field';
import { STAFF_MEMBER_ON_ASSIGNMENT_ID } from '../fields/staff-member-on-assignment.field';

export const ONE_ASSIGNMENT_PER_MEMBER_PER_BRANCH_INDEX_ID =
  '874c8991-8814-4530-b3b6-7ede9fdee279';

export default defineIndex({
  universalIdentifier: ONE_ASSIGNMENT_PER_MEMBER_PER_BRANCH_INDEX_ID,
  objectUniversalIdentifier: BRANCH_MEMBERSHIP_UNIVERSAL_IDENTIFIER,
  isUnique: true,
  fields: [
    {
      universalIdentifier: '7ab75385-2171-45db-8421-9c1f6476fd97',
      fieldUniversalIdentifier: STAFF_MEMBER_ON_ASSIGNMENT_ID,
    },
    {
      universalIdentifier: '540001e6-5385-4396-82c0-4b6f6271606e',
      fieldUniversalIdentifier: BRANCH_ON_ASSIGNMENT_ID,
    },
  ],
});
