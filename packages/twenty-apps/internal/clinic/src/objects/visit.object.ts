import { defineObject, FieldType } from 'twenty-sdk/define';

export const VISIT_UNIVERSAL_IDENTIFIER =
  '7321872e-119b-4b26-8f91-fbcc9b38aa6f';

export const VISIT_LABEL_FIELD_UNIVERSAL_IDENTIFIER =
  'b9862769-606c-4911-9693-6f8f8880f6be';

export const VISIT_VISITED_AT_FIELD_UNIVERSAL_IDENTIFIER =
  'f685bace-4bd9-4250-b201-930383d6cfd0';

export default defineObject({
  universalIdentifier: VISIT_UNIVERSAL_IDENTIFIER,
  nameSingular: 'visit',
  namePlural: 'visits',
  labelSingular: 'Visit',
  labelPlural: 'Visits',
  description: 'The recorded fact that a patient attended a branch',
  icon: 'IconCalendarCheck',
  labelIdentifierFieldMetadataUniversalIdentifier:
    VISIT_LABEL_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: VISIT_LABEL_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'label',
      label: 'Visit',
      description: 'How the visit is listed, e.g. Aisyah at Bangsar',
      icon: 'IconAbc',
      isNullable: true,
    },
    {
      universalIdentifier: VISIT_VISITED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.DATE_TIME,
      name: 'visitedAt',
      label: 'Visited at',
      icon: 'IconClock',
    },
  ],
});
