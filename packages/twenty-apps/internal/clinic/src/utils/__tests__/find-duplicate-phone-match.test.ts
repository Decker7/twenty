import { describe, expect, it } from 'vitest';

import {
  findDuplicatePhoneMatch,
  normalizePhoneNumber,
} from '../find-duplicate-phone-match.util';

describe('findDuplicatePhoneMatch', () => {
  it('ignores the person being created', () => {
    expect(
      findDuplicatePhoneMatch({
        candidates: [{ id: 'person-a' }],
        personId: 'person-a',
      }),
    ).toBeUndefined();
  });

  it('returns another patient already using the phone number', () => {
    expect(
      findDuplicatePhoneMatch({
        candidates: [{ id: 'person-a' }, { id: 'person-b' }],
        personId: 'person-a',
      }),
    ).toEqual({ id: 'person-b' });
  });
});

describe('normalizePhoneNumber', () => {
  it('compares numbers independently of spacing and leading zeros', () => {
    expect(normalizePhoneNumber('012-345 6789')).toBe('123456789');
    expect(normalizePhoneNumber('60123456789')).toBe('60123456789');
  });

  it('treats a missing number as empty', () => {
    expect(normalizePhoneNumber(undefined)).toBe('');
    expect(normalizePhoneNumber(null)).toBe('');
  });
});
