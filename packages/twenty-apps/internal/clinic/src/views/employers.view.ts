import { defineView, ViewSortDirection, ViewType } from 'twenty-sdk/define';

import {
  EMPLOYER_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  EMPLOYER_UNIVERSAL_IDENTIFIER,
} from '../objects/employer.object';
import { PATIENTS_ON_EMPLOYER_ID } from '../fields/patients-on-employer.field';

export const EMPLOYERS_VIEW_ID = 'baeceb49-0ace-4e9a-9d21-7e11075597b9';

export default defineView({
  universalIdentifier: EMPLOYERS_VIEW_ID,
  name: 'Employers',
  objectUniversalIdentifier: EMPLOYER_UNIVERSAL_IDENTIFIER,
  type: ViewType.TABLE,
  icon: 'IconBuildingFactory',
  position: 4,
  fields: [
    {
      universalIdentifier: '2d69e861-5108-46fe-9202-c4c25a730297',
      fieldMetadataUniversalIdentifier: EMPLOYER_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 200,
    },
    {
      universalIdentifier: '769f7a7c-e0f8-4119-b22b-6d56b924aabd',
      fieldMetadataUniversalIdentifier: '57d3d213-8242-4d7b-8abd-89d6a52c5c12',
      position: 1,
      isVisible: true,
      size: 160,
    },
    {
      universalIdentifier: '08ab777f-7c63-4efd-8d70-6a919c351db5',
      fieldMetadataUniversalIdentifier: PATIENTS_ON_EMPLOYER_ID,
      position: 2,
      isVisible: true,
      size: 160,
    },
  ],
  sorts: [
    {
      universalIdentifier: '388af30a-452a-464c-b84d-8e081162f2b7',
      fieldMetadataUniversalIdentifier: EMPLOYER_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      direction: ViewSortDirection.ASC,
    },
  ],
});
