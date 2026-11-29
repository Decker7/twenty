import { describe, expect, it } from 'vitest';

import appointmentObject from '../objects/appointment.object';
import practitionerObject from '../objects/practitioner.object';
import branchOnAppointmentField from '../fields/branch-on-appointment.field';
import patientOnAppointmentField from '../fields/patient-on-appointment.field';
import practitionerOnAppointmentField from '../fields/practitioner-on-appointment.field';
import appointmentCalendarView from '../views/appointment-calendar.view';
import appointmentTerminalStatusRule from '../validation-rules/appointment-terminal-status-is-final.validation-rule';
import appointmentCancellationRule from '../validation-rules/appointment-cancellation-needs-reason.validation-rule';

const fieldByName = (
  fields: {
    name: string;
    type?: string;
    defaultValue?: unknown;
    options?: { value: string }[] | null;
  }[],
  name: string,
) => fields.find((field) => field.name === name);

describe('appointment', () => {
  it('books an appointment with a patient, practitioner, branch, and time', () => {
    expect(appointmentObject.errors).toEqual([]);
    expect(appointmentObject.config.nameSingular).toBe('appointment');

    const fields = appointmentObject.config.fields;

    expect(fieldByName(fields, 'startsAt')?.type).toBe('DATE_TIME');
    expect(fieldByName(fields, 'endsAt')?.type).toBe('DATE_TIME');
    expect(fieldByName(fields, 'status')?.type).toBe('SELECT');
    expect(fieldByName(fields, 'status')?.defaultValue).toBe("'BOOKED'");
    expect(fieldByName(fields, 'cancellationReason')?.type).toBe('TEXT');

    expect(
      fieldByName(fields, 'status')?.options?.map((option) => option.value),
    ).toEqual(['BOOKED', 'CONFIRMED', 'ATTENDED', 'NO_SHOW', 'CANCELLED']);

    expect(patientOnAppointmentField.config.name).toBe('patient');
    expect(branchOnAppointmentField.config.name).toBe('branch');
    expect(practitionerOnAppointmentField.config.name).toBe('practitioner');

    for (const relationField of [
      patientOnAppointmentField,
      branchOnAppointmentField,
      practitionerOnAppointmentField,
    ]) {
      expect(relationField.config.universalSettings).toMatchObject({
        relationType: 'MANY_TO_ONE',
      });
    }
  });

  it('records a practitioner who may exist without a login', () => {
    expect(practitionerObject.errors).toEqual([]);
    expect(practitionerObject.config.nameSingular).toBe('practitioner');
    expect(
      fieldByName(practitionerObject.config.fields, 'name')?.type,
    ).toBe('FULL_NAME');
    expect(
      fieldByName(practitionerObject.config.fields, 'specialties')?.type,
    ).toBe('MULTI_SELECT');
  });

  it('refuses a status change out of a terminal state', () => {
    expect(appointmentTerminalStatusRule.errors).toEqual([]);
    expect(appointmentTerminalStatusRule.config.expression).toContain(
      'previous.status',
    );
    expect(appointmentTerminalStatusRule.config.expression).toContain(
      'ATTENDED',
    );
    expect(appointmentTerminalStatusRule.config.message).toContain('cannot change status');
  });

  it('requires a reason when an appointment is cancelled', () => {
    expect(appointmentCancellationRule.errors).toEqual([]);
    expect(appointmentCancellationRule.config.expression).toContain(
      'cancellationReason',
    );
    expect(appointmentCancellationRule.config.message).toContain(
      'cancellation reason',
    );
  });

  it('shows the branch week in a calendar', () => {
    expect(appointmentCalendarView.errors).toEqual([]);
    expect(appointmentCalendarView.config.type).toBe('CALENDAR');
    expect(appointmentCalendarView.config.calendarLayout).toBe('WEEK');
    expect(
      appointmentCalendarView.config.calendarFieldMetadataUniversalIdentifier,
    ).toBe('3fe0221d-9e43-48f1-bdf6-0403932ed691');
  });
});
