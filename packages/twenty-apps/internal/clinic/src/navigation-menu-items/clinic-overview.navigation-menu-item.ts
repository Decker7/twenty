import {
  defineNavigationMenuItem,
  NavigationMenuItemType,
} from 'twenty-sdk/define';

import { CLINIC_DASHBOARD_PAGE_LAYOUT_ID } from '../page-layouts/clinic-dashboard.page-layout';

export default defineNavigationMenuItem({
  universalIdentifier: '82fca298-2e07-44c4-830b-c167e6bb610c',
  position: 5,
  type: NavigationMenuItemType.PAGE_LAYOUT,
  pageLayoutUniversalIdentifier: CLINIC_DASHBOARD_PAGE_LAYOUT_ID,
});
