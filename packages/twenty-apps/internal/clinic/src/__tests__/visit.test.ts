import { describe, expect, it } from 'vitest';

import patientBranchAccessObject from '../objects/patient-branch-access.object';
import visitObject from '../objects/visit.object';
import appointmentOnVisitField from '../fields/appointment-on-visit.field';
import oneAccessPerPatientPerBranchIndex from '../indexes/one-access-per-patient-per-branch.index';
import oneVisitPerAppointmentIndex from '../indexes/one-visit-per-appointment.index';
import visitsView from '../views/visits.view';
import { shouldRecordVisit } from '../utils/should-record-visit.util';

describe('visit', () => {
  it('records when a patient attended a branch', () => {
    expect(visitObject.errors).toEqual([]);
    expect(visitObject.config.nameSingular).toBe('visit');
    expect(
      visitObject.config.fields.find((field) => field.name === 'visitedAt')
        ?.type,
    ).toBe('DATE_TIME');
  });

  it('creates one visit per appointment', () => {
    expect(oneVisitPerAppointmentIndex.errors).toEqual([]);
    expect(oneVisitPerAppointmentIndex.config.isUnique).toBe(true);
    expect(
      oneVisitPerAppointmentIndex.config.fields.map(
        (indexField) => indexField.fieldUniversalIdentifier,
      ),
    ).toEqual([appointmentOnVisitField.config.universalIdentifier]);
  });

  it('only records a visit when an appointment becomes attended', () => {
    expect(
      shouldRecordVisit({ previousStatus: 'BOOKED', nextStatus: 'ATTENDED' }),
    ).toBe(true);
    expect(
      shouldRecordVisit({
        previousStatus: 'CONFIRMED',
        nextStatus: 'ATTENDED',
      }),
    ).toBe(true);
    expect(
      shouldRecordVisit({ previousStatus: 'ATTENDED', nextStatus: 'ATTENDED' }),
    ).toBe(false);
    expect(
      shouldRecordVisit({ previousStatus: 'BOOKED', nextStatus: 'CANCELLED' }),
    ).toBe(false);
  });

  it('grants a branch access to the patient once', () => {
    expect(patientBranchAccessObject.errors).toEqual([]);
    expect(oneAccessPerPatientPerBranchIndex.config.isUnique).toBe(true);
    expect(oneAccessPerPatientPerBranchIndex.config.fields).toHaveLength(2);
  });

  it('lists visits by most recent first', () => {
    expect(visitsView.errors).toEqual([]);
    expect(visitsView.config.sorts?.[0]).toMatchObject({ direction: 'DESC' });
  });
});
