import { defineObject, FieldType } from 'twenty-sdk/define';

export const BRANCH_ROLES = [
  'HQ_ADMIN',
  'BRANCH_MANAGER',
  'FRONT_DESK',
  'PRACTITIONER',
  'MARKETING',
] as const;

export type BranchRole = (typeof BRANCH_ROLES)[number];

export const BRANCH_MEMBERSHIP_UNIVERSAL_IDENTIFIER =
  '515ca12d-cc21-4c3f-bb57-09d642ec8121';

export const BRANCH_MEMBERSHIP_LABEL_FIELD_UNIVERSAL_IDENTIFIER =
  'bfca5d82-7f40-4ffb-bd64-42c4aabd0659';

export default defineObject({
  universalIdentifier: BRANCH_MEMBERSHIP_UNIVERSAL_IDENTIFIER,
  nameSingular: 'branchMembership',
  namePlural: 'branchMemberships',
  labelSingular: 'Branch assignment',
  labelPlural: 'Branch assignments',
  description: 'Which staff member works at which branch, and in what role',
  icon: 'IconIdBadge2',
  labelIdentifierFieldMetadataUniversalIdentifier:
    BRANCH_MEMBERSHIP_LABEL_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: BRANCH_MEMBERSHIP_LABEL_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'label',
      label: 'Assignment',
      description: 'How the assignment is listed, e.g. Aisyah at Bangsar',
      icon: 'IconAbc',
      isNullable: true,
    },
    {
      universalIdentifier: '8c1dbb1a-3187-43b2-ad2c-f10228401fd3',
      type: FieldType.SELECT,
      name: 'assignmentRole',
      label: 'Role',
      icon: 'IconShieldCheck',
      options: [
        {
          id: '630092af-27d7-4b36-b7c4-e21232777da4',
          value: 'HQ_ADMIN',
          label: 'HQ admin',
          position: 0,
          color: 'purple',
        },
        {
          id: '2be8edb6-93ee-4a52-96c3-1c77de720506',
          value: 'BRANCH_MANAGER',
          label: 'Branch manager',
          position: 1,
          color: 'blue',
        },
        {
          id: '591a1b65-5572-421a-bfc7-5c74f4a1973e',
          value: 'FRONT_DESK',
          label: 'Front desk',
          position: 2,
          color: 'green',
        },
        {
          id: '8d4d2db2-38f6-48f4-b60a-1c9bb4b4b57b',
          value: 'PRACTITIONER',
          label: 'Practitioner',
          position: 3,
          color: 'turquoise',
        },
        {
          id: 'a9834962-6471-4ed2-8ac6-9148e0557760',
          value: 'MARKETING',
          label: 'Marketing',
          position: 4,
          color: 'orange',
        },
      ],
    },
    {
      universalIdentifier: '9b36949c-8c43-47c0-a66b-749ebf16b23d',
      type: FieldType.BOOLEAN,
      name: 'isActive',
      label: 'Active',
      icon: 'IconCheck',
      defaultValue: true,
    },
  ],
});
