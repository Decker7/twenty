import { describe, expect, it } from 'vitest';

import { shouldHandleNoShow, shouldOpenRecall } from '../no-show.util';

describe('shouldHandleNoShow', () => {
  it('handles a fresh no-show only', () => {
    expect(
      shouldHandleNoShow({ previousStatus: 'BOOKED', nextStatus: 'NO_SHOW' }),
    ).toBe(true);
    expect(
      shouldHandleNoShow({ previousStatus: 'NO_SHOW', nextStatus: 'NO_SHOW' }),
    ).toBe(false);
    expect(
      shouldHandleNoShow({ previousStatus: 'BOOKED', nextStatus: 'ATTENDED' }),
    ).toBe(false);
  });
});

describe('shouldOpenRecall', () => {
  it('opens a recall at the second no-show', () => {
    expect(shouldOpenRecall({ noShowCount: 2, openRecallCount: 0 })).toBe(true);
    expect(shouldOpenRecall({ noShowCount: 2, openRecallCount: 1 })).toBe(false);
  });

  it('does not open a recall at the first no-show', () => {
    expect(shouldOpenRecall({ noShowCount: 1, openRecallCount: 0 })).toBe(false);
  });
});
