import {
  defineNavigationMenuItem,
  NavigationMenuItemType,
} from 'twenty-sdk/define';

import { BRANCH_MEMBERSHIP_UNIVERSAL_IDENTIFIER } from '../objects/branch-membership.object';

export default defineNavigationMenuItem({
  universalIdentifier: 'ea2c3f49-515e-48f6-9866-e2cf792b1418',
  position: 1,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: BRANCH_MEMBERSHIP_UNIVERSAL_IDENTIFIER,
});
