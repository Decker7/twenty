import { describe, expect, it } from 'vitest';

import { buildNextRecurrence } from '../recurrence.util';

describe('buildNextRecurrence', () => {
  it('schedules the next appointment one interval later', () => {
    const next = buildNextRecurrence({
      appointment: {
        id: 'appointment-1',
        startsAt: '2026-12-01T02:00:00.000Z',
        recurrenceIntervalDays: 7,
      },
    });

    expect(next).toEqual({
      startsAt: '2026-12-08T02:00:00.000Z',
      recurrenceGroupId: 'appointment-1',
      recurrenceIntervalDays: 7,
    });
  });

  it('keeps the existing group id for a series', () => {
    expect(
      buildNextRecurrence({
        appointment: {
          id: 'appointment-2',
          startsAt: '2026-12-01T02:00:00.000Z',
          recurrenceIntervalDays: 30,
          recurrenceGroupId: 'group-1',
        },
      })?.recurrenceGroupId,
    ).toBe('group-1');
  });

  it('treats an empty group id as a new series', () => {
    expect(
      buildNextRecurrence({
        appointment: {
          id: 'appointment-3',
          startsAt: '2026-12-01T02:00:00.000Z',
          recurrenceIntervalDays: 14,
          recurrenceGroupId: '',
        },
      })?.recurrenceGroupId,
    ).toBe('appointment-3');
  });

  it('does nothing for a one-off appointment', () => {
    expect(
      buildNextRecurrence({
        appointment: { id: 'a', startsAt: '2026-12-01T02:00:00.000Z' },
      }),
    ).toBeUndefined();
  });
});
