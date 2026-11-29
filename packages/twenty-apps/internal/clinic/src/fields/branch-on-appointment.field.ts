import {
  defineField,
  FieldType,
  OnDeleteAction,
  RelationType,
} from 'twenty-sdk/define';

import { APPOINTMENT_UNIVERSAL_IDENTIFIER } from '../objects/appointment.object';
import { BRANCH_UNIVERSAL_IDENTIFIER } from '../objects/branch.object';
import { APPOINTMENTS_ON_BRANCH_ID } from './appointments-on-branch.field';

export const BRANCH_ON_APPOINTMENT_ID =
  'b8f354dc-bb53-4d5f-8f5a-0aeb3f89bcb4';

export default defineField({
  universalIdentifier: BRANCH_ON_APPOINTMENT_ID,
  objectUniversalIdentifier: APPOINTMENT_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'branch',
  label: 'Branch',
  icon: 'IconBuilding',
  relationTargetObjectMetadataUniversalIdentifier: BRANCH_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: APPOINTMENTS_ON_BRANCH_ID,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.CASCADE,
    joinColumnName: 'branchId',
  },
});
