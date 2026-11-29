import { describe, expect, it } from 'vitest';

import {
  getLapseCutoff,
  isLapsed,
  shouldExhaustRecall,
} from '../lapse.util';

describe('getLapseCutoff', () => {
  it('subtracts the branch window in months', () => {
    expect(
      getLapseCutoff({ now: new Date('2026-12-15T00:00:00.000Z'), months: 12 }),
    ).toBe('2025-12-15T00:00:00.000Z');
    expect(
      getLapseCutoff({ now: new Date('2026-12-15T00:00:00.000Z'), months: 6 }),
    ).toBe('2026-06-15T00:00:00.000Z');
  });
});

describe('isLapsed', () => {
  const cutoff = '2025-12-15T00:00:00.000Z';

  it('treats a visit older than the cutoff as lapsed', () => {
    expect(isLapsed({ lastVisitAt: '2025-01-01T00:00:00.000Z', cutoff })).toBe(
      true,
    );
  });

  it('keeps a recent visit active', () => {
    expect(isLapsed({ lastVisitAt: '2026-11-01T00:00:00.000Z', cutoff })).toBe(
      false,
    );
  });

  it('never lapses a patient with no recorded visit', () => {
    expect(isLapsed({ lastVisitAt: null, cutoff })).toBe(false);
  });
});

describe('shouldExhaustRecall', () => {
  it('exhausts an open recall after two attempts', () => {
    expect(shouldExhaustRecall({ attempts: 2, status: 'ATTEMPTED' })).toBe(true);
    expect(shouldExhaustRecall({ attempts: 2, status: 'PENDING' })).toBe(true);
  });

  it('leaves a booked or failed-outcome recall alone', () => {
    expect(shouldExhaustRecall({ attempts: 2, status: 'BOOKED' })).toBe(false);
    expect(shouldExhaustRecall({ attempts: 1, status: 'ATTEMPTED' })).toBe(false);
  });
});
