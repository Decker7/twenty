import { describe, expect, it } from 'vitest';

import { buildAccessGrant } from '../access-grant.util';

describe('buildAccessGrant', () => {
  it('records the first visit when access is earned by attending', () => {
    expect(
      buildAccessGrant({ at: '2026-12-01T09:00:00.000Z', reason: 'VISIT' }),
    ).toEqual({
      grantedAt: '2026-12-01T09:00:00.000Z',
      firstVisitAt: '2026-12-01T09:00:00.000Z',
      reason: 'VISIT',
    });
  });

  it('records intent without pretending a visit happened', () => {
    expect(
      buildAccessGrant({ at: '2026-12-01T09:00:00.000Z', reason: 'BOOKING' }),
    ).toEqual({ grantedAt: '2026-12-01T09:00:00.000Z', reason: 'BOOKING' });
    expect(
      buildAccessGrant({ at: '2026-12-01T09:00:00.000Z', reason: 'ENQUIRY' }),
    ).not.toHaveProperty('firstVisitAt');
  });
});
