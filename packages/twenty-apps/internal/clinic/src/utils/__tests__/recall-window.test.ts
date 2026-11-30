import { describe, expect, it } from 'vitest';

import { resolveRecallWindowMonths } from '../recall-window.util';

describe('resolveRecallWindowMonths', () => {
  it('prefers the service type cadence', () => {
    expect(
      resolveRecallWindowMonths({ serviceTypeMonths: 6, branchMonths: 12 }),
    ).toBe(6);
  });

  it('falls back to the branch window', () => {
    expect(
      resolveRecallWindowMonths({ serviceTypeMonths: null, branchMonths: 9 }),
    ).toBe(9);
  });

  it('falls back to the clinic default when neither is set', () => {
    expect(
      resolveRecallWindowMonths({ serviceTypeMonths: null, branchMonths: null }),
    ).toBe(12);
  });

  it('ignores a nonsensical window', () => {
    expect(
      resolveRecallWindowMonths({ serviceTypeMonths: 0, branchMonths: 6 }),
    ).toBe(6);
  });
});
