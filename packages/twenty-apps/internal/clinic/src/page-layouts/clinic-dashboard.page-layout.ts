import {
  AggregateOperations,
  definePageLayout,
  PageLayoutTabLayoutMode,
} from 'twenty-sdk/define';

import { APPOINTMENT_UNIVERSAL_IDENTIFIER } from '../objects/appointment.object';
import { RECALL_UNIVERSAL_IDENTIFIER } from '../objects/recall.object';
import { VISIT_UNIVERSAL_IDENTIFIER } from '../objects/visit.object';
import { PERSON_ENQUIRY_RESPONSE_MINUTES_FIELD_UNIVERSAL_IDENTIFIER } from '../fields/person-enquiry-response-minutes.field';

const PERSON_OBJECT_ID = '20202020-e674-48e5-a542-72570eee7213';
const PERSON_NAME_FIELD_ID = '20202020-3875-44d5-8c33-a6239011cab8';
const PERSON_LIFECYCLE_FIELD_ID =
  '54325937-b633-4db9-88c4-7e6d4bb93429';

const APPOINTMENT_LABEL_FIELD_ID = '452c7140-2bfc-42f3-88da-7a1d6a860fd0';
const APPOINTMENT_STATUS_FIELD_ID = '7d85df10-4f4c-4343-9c28-2fb25d318399';
const VISIT_LABEL_FIELD_ID = 'b9862769-606c-4911-9693-6f8f8880f6be';
const RECALL_LABEL_FIELD_ID = 'fd829c72-61cc-4f2b-935e-f08c367502cc';
const RECALL_STATUS_FIELD_ID = 'dfba0bb3-377f-48cd-857e-bb759f054f69';

const CARD = {
  layoutMode: PageLayoutTabLayoutMode.GRID,
  rowSpan: 2,
  columnSpan: 2,
} as const;

const CHART = {
  layoutMode: PageLayoutTabLayoutMode.GRID,
  rowSpan: 6,
  columnSpan: 3,
} as const;

export const CLINIC_DASHBOARD_PAGE_LAYOUT_ID =
  '94d6fc50-cd76-4828-b167-d1c74a6ae9a4';

export default definePageLayout({
  universalIdentifier: CLINIC_DASHBOARD_PAGE_LAYOUT_ID,
  name: 'Clinic overview',
  type: 'STANDALONE_PAGE',
  tabs: [
    {
      universalIdentifier: '3ca06083-a4ca-4675-b243-25b9a892512c',
      title: 'Overview',
      position: 0,
      icon: 'IconChartBar',
      layoutMode: PageLayoutTabLayoutMode.GRID,
      widgets: [
        {
          universalIdentifier: '6562abd5-e49b-4a46-8bd4-bf530eec540f',
          title: 'Enquiries',
          type: 'GRAPH',
          objectUniversalIdentifier: PERSON_OBJECT_ID,
          position: { ...CARD, row: 0, column: 0 },
          configuration: {
            configurationType: 'AGGREGATE_CHART',
            aggregateFieldMetadataUniversalIdentifier: PERSON_NAME_FIELD_ID,
            aggregateOperation: AggregateOperations.COUNT,
            filter: {
              recordFilters: [
                {
                  fieldMetadataUniversalIdentifier: PERSON_LIFECYCLE_FIELD_ID,
                  operand: 'IS',
                  value: '["ENQUIRY"]',
                },
              ],
            },
            displayDataLabel: true,
            timezone: 'UTC',
            firstDayOfTheWeek: 1,
          },
        },
        {
          universalIdentifier: 'ab5845b9-425a-4feb-977e-c28d000a6a62',
          title: 'Appointments',
          type: 'GRAPH',
          objectUniversalIdentifier: APPOINTMENT_UNIVERSAL_IDENTIFIER,
          position: { ...CARD, row: 0, column: 2 },
          configuration: {
            configurationType: 'AGGREGATE_CHART',
            aggregateFieldMetadataUniversalIdentifier:
              APPOINTMENT_LABEL_FIELD_ID,
            aggregateOperation: AggregateOperations.COUNT,
            displayDataLabel: true,
            timezone: 'UTC',
            firstDayOfTheWeek: 1,
          },
        },
        {
          universalIdentifier: '862f7cef-be51-45c8-8280-7df50149be07',
          title: 'Visits',
          type: 'GRAPH',
          objectUniversalIdentifier: VISIT_UNIVERSAL_IDENTIFIER,
          position: { ...CARD, row: 0, column: 4 },
          configuration: {
            configurationType: 'AGGREGATE_CHART',
            aggregateFieldMetadataUniversalIdentifier: VISIT_LABEL_FIELD_ID,
            aggregateOperation: AggregateOperations.COUNT,
            displayDataLabel: true,
            timezone: 'UTC',
            firstDayOfTheWeek: 1,
          },
        },
        {
          universalIdentifier: '2cc1bb9a-10ef-4d1e-be96-a3734873c1a9',
          title: 'No-shows',
          type: 'GRAPH',
          objectUniversalIdentifier: APPOINTMENT_UNIVERSAL_IDENTIFIER,
          position: { ...CARD, row: 0, column: 6 },
          configuration: {
            configurationType: 'AGGREGATE_CHART',
            aggregateFieldMetadataUniversalIdentifier:
              APPOINTMENT_LABEL_FIELD_ID,
            aggregateOperation: AggregateOperations.COUNT,
            filter: {
              recordFilters: [
                {
                  fieldMetadataUniversalIdentifier:
                    APPOINTMENT_STATUS_FIELD_ID,
                  operand: 'IS',
                  value: '["NO_SHOW"]',
                },
              ],
            },
            displayDataLabel: true,
            timezone: 'UTC',
            firstDayOfTheWeek: 1,
          },
        },
        {
          universalIdentifier: 'd6fbf152-287d-46e2-a8aa-b6148dcf3594',
          title: 'Average enquiry response (min)',
          type: 'GRAPH',
          objectUniversalIdentifier: PERSON_OBJECT_ID,
          position: { ...CARD, row: 0, column: 8 },
          configuration: {
            configurationType: 'AGGREGATE_CHART',
            aggregateFieldMetadataUniversalIdentifier:
              PERSON_ENQUIRY_RESPONSE_MINUTES_FIELD_UNIVERSAL_IDENTIFIER,
            aggregateOperation: AggregateOperations.AVG,
            displayDataLabel: true,
            timezone: 'UTC',
            firstDayOfTheWeek: 1,
          },
        },
        {
          universalIdentifier: 'a6d78e4d-3b94-44cf-ae11-03e1c0764d80',
          title: 'Patients by lifecycle',
          type: 'GRAPH',
          objectUniversalIdentifier: PERSON_OBJECT_ID,
          position: { ...CHART, row: 2, column: 0 },
          configuration: {
            configurationType: 'PIE_CHART',
            aggregateFieldMetadataUniversalIdentifier: PERSON_NAME_FIELD_ID,
            aggregateOperation: AggregateOperations.COUNT,
            groupByFieldMetadataUniversalIdentifier: PERSON_LIFECYCLE_FIELD_ID,
            displayLegend: true,
            timezone: 'UTC',
            firstDayOfTheWeek: 1,
          },
        },
        {
          universalIdentifier: 'f6fdd59b-bf5c-4cb8-a5b1-e1e2af409e4b',
          title: 'Appointments by status',
          type: 'GRAPH',
          objectUniversalIdentifier: APPOINTMENT_UNIVERSAL_IDENTIFIER,
          position: { ...CHART, row: 2, column: 3 },
          configuration: {
            configurationType: 'PIE_CHART',
            aggregateFieldMetadataUniversalIdentifier:
              APPOINTMENT_LABEL_FIELD_ID,
            aggregateOperation: AggregateOperations.COUNT,
            groupByFieldMetadataUniversalIdentifier:
              APPOINTMENT_STATUS_FIELD_ID,
            displayLegend: true,
            timezone: 'UTC',
            firstDayOfTheWeek: 1,
          },
        },
        {
          universalIdentifier: '708330ed-ae97-4318-8031-caaf20350fec',
          title: 'Recalls by status',
          type: 'GRAPH',
          objectUniversalIdentifier: RECALL_UNIVERSAL_IDENTIFIER,
          position: { ...CHART, row: 2, column: 6 },
          configuration: {
            configurationType: 'BAR_CHART',
            aggregateFieldMetadataUniversalIdentifier: RECALL_LABEL_FIELD_ID,
            aggregateOperation: AggregateOperations.COUNT,
            primaryAxisGroupByFieldMetadataUniversalIdentifier:
              RECALL_STATUS_FIELD_ID,
            layout: 'VERTICAL',
            timezone: 'UTC',
            firstDayOfTheWeek: 1,
          },
        },
        {
          universalIdentifier: 'd1c56f1c-6312-4485-90d1-82fd08afd6fa',
          title: 'Open recalls',
          type: 'GRAPH',
          objectUniversalIdentifier: RECALL_UNIVERSAL_IDENTIFIER,
          position: { ...CARD, row: 0, column: 10 },
          configuration: {
            configurationType: 'AGGREGATE_CHART',
            aggregateFieldMetadataUniversalIdentifier: RECALL_LABEL_FIELD_ID,
            aggregateOperation: AggregateOperations.COUNT,
            filter: {
              recordFilters: [
                {
                  fieldMetadataUniversalIdentifier: RECALL_STATUS_FIELD_ID,
                  operand: 'IS',
                  value: '["PENDING"]',
                },
              ],
            },
            displayDataLabel: true,
            timezone: 'UTC',
            firstDayOfTheWeek: 1,
          },
        },
      ],
    },
  ],
});
