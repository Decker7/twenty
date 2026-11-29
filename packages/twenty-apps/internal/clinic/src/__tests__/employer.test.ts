import { describe, expect, it } from 'vitest';

import employerObject from '../objects/employer.object';
import employerOnPersonField from '../fields/employer-on-person.field';
import patientsOnEmployerField from '../fields/patients-on-employer.field';
import employersView from '../views/employers.view';

const fieldByName = (
  fields: { name: string; type?: string }[],
  name: string,
) => fields.find((field) => field.name === name);

describe('employer', () => {
  it('records the company and its contact person', () => {
    expect(employerObject.errors).toEqual([]);
    expect(employerObject.config.nameSingular).toBe('employer');

    const fields = employerObject.config.fields;

    expect(fieldByName(fields, 'name')?.type).toBe('TEXT');
    expect(fieldByName(fields, 'contactName')?.type).toBe('TEXT');
    expect(fieldByName(fields, 'contactEmail')?.type).toBe('EMAILS');
    expect(fieldByName(fields, 'contactPhone')?.type).toBe('PHONES');
    expect(fieldByName(fields, 'isActive')?.type).toBe('BOOLEAN');
  });

  it('attributes a patient to exactly one employer', () => {
    expect(employerOnPersonField.config.name).toBe('employer');
    expect(employerOnPersonField.config.universalSettings).toMatchObject({
      relationType: 'MANY_TO_ONE',
    });
    expect(patientsOnEmployerField.config.name).toBe('patients');
    expect(patientsOnEmployerField.config.universalSettings).toMatchObject({
      relationType: 'ONE_TO_MANY',
    });
  });

  it('lists employers with their covered patients', () => {
    expect(employersView.errors).toEqual([]);
    expect(employersView.config.fields).toHaveLength(3);
  });
});
