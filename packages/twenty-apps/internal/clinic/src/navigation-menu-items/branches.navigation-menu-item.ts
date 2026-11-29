import {
  defineNavigationMenuItem,
  NavigationMenuItemType,
} from 'twenty-sdk/define';

import { BRANCH_UNIVERSAL_IDENTIFIER } from '../objects/branch.object';

export default defineNavigationMenuItem({
  universalIdentifier: '36a0a58e-2682-4389-9582-e9cf6fa199b9',
  position: 0,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: BRANCH_UNIVERSAL_IDENTIFIER,
});
