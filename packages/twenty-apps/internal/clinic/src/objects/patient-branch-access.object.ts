import { defineObject, FieldType } from 'twenty-sdk/define';

export const PATIENT_BRANCH_ACCESS_UNIVERSAL_IDENTIFIER =
  'c6092828-9df3-44cb-a509-a67f38f1d77c';

export const PATIENT_BRANCH_ACCESS_LABEL_FIELD_UNIVERSAL_IDENTIFIER =
  'd89195ed-e852-41bb-956f-44823288ab3d';

export default defineObject({
  universalIdentifier: PATIENT_BRANCH_ACCESS_UNIVERSAL_IDENTIFIER,
  nameSingular: 'patientBranchAccess',
  namePlural: 'patientBranchAccesses',
  labelSingular: 'Patient branch access',
  labelPlural: 'Patient branch access',
  description:
    'Grants a branch visibility of a patient after their first visit there',
  icon: 'IconKey',
  labelIdentifierFieldMetadataUniversalIdentifier:
    PATIENT_BRANCH_ACCESS_LABEL_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier:
        PATIENT_BRANCH_ACCESS_LABEL_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'label',
      label: 'Access',
      description: 'How the grant is listed, e.g. Aisyah at Bangsar',
      icon: 'IconAbc',
      isNullable: true,
    },
    {
      universalIdentifier: 'f89a315c-10d8-4a26-ae90-4e9f6f144a0a',
      type: FieldType.DATE_TIME,
      name: 'firstVisitAt',
      label: 'First visit',
      icon: 'IconClock',
      isNullable: true,
    },
  ],
});
