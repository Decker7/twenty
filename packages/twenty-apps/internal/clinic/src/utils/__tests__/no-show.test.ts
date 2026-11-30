import { describe, expect, it } from 'vitest';

import { shouldFlagNoShowRisk, shouldHandleNoShow } from '../no-show.util';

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

describe('shouldFlagNoShowRisk', () => {
  it('flags risk at the second no-show, not the first', () => {
    expect(shouldFlagNoShowRisk(1)).toBe(false);
    expect(shouldFlagNoShowRisk(2)).toBe(true);
    expect(shouldFlagNoShowRisk(3)).toBe(true);
  });
});
