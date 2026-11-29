import { defineView, ViewType } from 'twenty-sdk/define';

import {
  BRANCH_MEMBERSHIP_LABEL_FIELD_UNIVERSAL_IDENTIFIER,
  BRANCH_MEMBERSHIP_UNIVERSAL_IDENTIFIER,
} from '../objects/branch-membership.object';
import { BRANCH_ON_ASSIGNMENT_ID } from '../fields/branch-on-assignment.field';
import { STAFF_MEMBER_ON_ASSIGNMENT_ID } from '../fields/staff-member-on-assignment.field';

export const BRANCH_ASSIGNMENTS_VIEW_ID =
  '27560deb-e89e-40a9-bd2a-821cd5510b80';

export default defineView({
  universalIdentifier: BRANCH_ASSIGNMENTS_VIEW_ID,
  name: 'Branch assignments',
  objectUniversalIdentifier: BRANCH_MEMBERSHIP_UNIVERSAL_IDENTIFIER,
  type: ViewType.TABLE,
  icon: 'IconIdBadge2',
  position: 1,
  fields: [
    {
      universalIdentifier: '33121ef7-9514-404b-87a0-d7d1bf3d49c0',
      fieldMetadataUniversalIdentifier:
        BRANCH_MEMBERSHIP_LABEL_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 200,
    },
    {
      universalIdentifier: 'ccb81dfe-4cd4-43c2-8c46-dd727c8797f7',
      fieldMetadataUniversalIdentifier: STAFF_MEMBER_ON_ASSIGNMENT_ID,
      position: 1,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'fae4bf27-3d81-491a-8aec-376ec3d0910b',
      fieldMetadataUniversalIdentifier: BRANCH_ON_ASSIGNMENT_ID,
      position: 2,
      isVisible: true,
      size: 160,
    },
    {
      universalIdentifier: '4859ba40-b427-4eb8-8d27-f31ee63f4b85',
      fieldMetadataUniversalIdentifier: '8c1dbb1a-3187-43b2-ad2c-f10228401fd3',
      position: 3,
      isVisible: true,
      size: 140,
    },
    {
      universalIdentifier: '4f7d72d7-470b-4cf9-96ee-769dbaf9fa1a',
      fieldMetadataUniversalIdentifier: '9b36949c-8c43-47c0-a66b-749ebf16b23d',
      position: 4,
      isVisible: true,
      size: 100,
    },
  ],
});
