import { describe, expect, it } from 'vitest';

import { parseCsv, toCsv } from '../csv.util';
import { toAppointmentRow, toPatientRow } from '../pms.util';

describe('parseCsv', () => {
  it('parses a header and rows', () => {
    expect(
      parseCsv('nationalId,firstName\n900101,Aisyah\n900202,Nurul'),
    ).toEqual([
      { nationalId: '900101', firstName: 'Aisyah' },
      { nationalId: '900202', firstName: 'Nurul' },
    ]);
  });

  it('handles quoted commas, quotes, and newlines', () => {
    const rows = parseCsv(
      'name,note\n"Rahman, Aisyah","said ""hello""\nthen left"',
    );

    expect(rows[0].name).toBe('Rahman, Aisyah');
    expect(rows[0].note).toContain('said "hello"');
  });
});

describe('toCsv', () => {
  it('round-trips values containing commas and quotes', () => {
    const csv = toCsv({
      headers: ['name', 'note'],
      rows: [['Rahman, Aisyah', 'said "hello"']],
    });

    expect(parseCsv(csv)[0]).toEqual({
      name: 'Rahman, Aisyah',
      note: 'said "hello"',
    });
  });
});

describe('toPatientRow', () => {
  it('accepts a row with a national ID', () => {
    const result = toPatientRow({
      nationalId: '900101',
      firstName: 'Aisyah',
      lastName: 'Rahman',
    });

    expect(result.ok).toBe(true);
  });

  it('accepts a row with only a phone number', () => {
    expect(
      toPatientRow({ firstName: 'Aisyah', phone: '60111222333' }).ok,
    ).toBe(true);
  });

  it('rejects a row with no identity key', () => {
    const result = toPatientRow({ firstName: 'Aisyah' });

    expect(result.ok).toBe(false);
    expect(!result.ok && result.reason).toContain('nationalId or phone');
  });

  it('rejects an unparseable visit date', () => {
    expect(
      toPatientRow({
        nationalId: '900101',
        firstName: 'Aisyah',
        lastVisitAt: 'last tuesday',
      }).ok,
    ).toBe(false);
  });
});

describe('toAppointmentRow', () => {
  it('accepts an ISO start time', () => {
    expect(
      toAppointmentRow({
        nationalId: '900101',
        startsAt: '2026-12-01T10:00:00.000Z',
      }).ok,
    ).toBe(true);
  });

  it('rejects a missing start time', () => {
    expect(toAppointmentRow({ nationalId: '900101' }).ok).toBe(false);
  });
});
