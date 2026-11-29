import { type CsvRow } from './csv.util';

export type PatientRow = {
  nationalId?: string;
  firstName: string;
  lastName: string;
  phone?: string;
  dateOfBirth?: string;
  lastVisitAt?: string;
  source?: string;
};

export type AppointmentRow = {
  nationalId: string;
  startsAt: string;
  branchCode?: string;
  practitionerFirstName?: string;
  practitionerLastName?: string;
};

export const PATIENT_COLUMNS = [
  'nationalId',
  'firstName',
  'lastName',
  'phone',
  'dateOfBirth',
  'lastVisitAt',
  'source',
] as const;

export const APPOINTMENT_COLUMNS = [
  'nationalId',
  'startsAt',
  'branchCode',
  'practitionerFirstName',
  'practitionerLastName',
] as const;

const isIsoDate = (value: string): boolean =>
  value.length > 0 && !Number.isNaN(new Date(value).getTime());

export const toPatientRow = (
  row: CsvRow,
): { ok: true; value: PatientRow } | { ok: false; reason: string } => {
  const firstName = (row.firstName ?? '').trim();
  const nationalId = (row.nationalId ?? '').trim();
  const phone = (row.phone ?? '').trim();

  if (!firstName) {
    return { ok: false, reason: 'firstName is required' };
  }

  if (!nationalId && !phone) {
    return {
      ok: false,
      reason: 'nationalId or phone is required to match the patient',
    };
  }

  if (row.dateOfBirth && !isIsoDate(row.dateOfBirth)) {
    return { ok: false, reason: 'dateOfBirth is not a date' };
  }

  if (row.lastVisitAt && !isIsoDate(row.lastVisitAt)) {
    return { ok: false, reason: 'lastVisitAt is not a date' };
  }

  return {
    ok: true,
    value: {
      nationalId: nationalId || undefined,
      firstName,
      lastName: (row.lastName ?? '').trim(),
      phone: phone || undefined,
      dateOfBirth: row.dateOfBirth || undefined,
      lastVisitAt: row.lastVisitAt || undefined,
      source: row.source || undefined,
    },
  };
};

export const toAppointmentRow = (
  row: CsvRow,
): { ok: true; value: AppointmentRow } | { ok: false; reason: string } => {
  const nationalId = (row.nationalId ?? '').trim();
  const startsAt = (row.startsAt ?? '').trim();

  if (!nationalId) {
    return { ok: false, reason: 'nationalId is required' };
  }

  if (!isIsoDate(startsAt)) {
    return { ok: false, reason: 'startsAt is not a date' };
  }

  return {
    ok: true,
    value: {
      nationalId,
      startsAt,
      branchCode: (row.branchCode ?? '').trim() || undefined,
      practitionerFirstName: (row.practitionerFirstName ?? '').trim() || undefined,
      practitionerLastName: (row.practitionerLastName ?? '').trim() || undefined,
    },
  };
};
