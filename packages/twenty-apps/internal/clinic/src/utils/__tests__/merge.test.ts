import { describe, expect, it } from 'vitest';

import {
  buildMergeNote,
  parseMergeRequest,
  shouldMoveBranchAccess,
} from '../merge.util';

describe('parseMergeRequest', () => {
  it('accepts two different patients with a reason', () => {
    expect(
      parseMergeRequest({
        sourcePatientId: 'a',
        targetPatientId: 'b',
        reason: 'Same person, two records',
      }).ok,
    ).toBe(true);
  });

  it('refuses self-merge and missing reason', () => {
    expect(
      parseMergeRequest({ sourcePatientId: 'a', targetPatientId: 'a', reason: 'x' })
        .ok,
    ).toBe(false);
    expect(
      parseMergeRequest({ sourcePatientId: 'a', targetPatientId: 'b' }).ok,
    ).toBe(false);
  });
});

describe('shouldMoveBranchAccess', () => {
  it('skips a branch the target already has', () => {
    expect(
      shouldMoveBranchAccess({
        targetBranchIds: ['branch-1'],
        sourceBranchId: 'branch-1',
      }),
    ).toBe(false);
  });

  it('moves access the target does not have', () => {
    expect(
      shouldMoveBranchAccess({
        targetBranchIds: ['branch-1'],
        sourceBranchId: 'branch-2',
      }),
    ).toBe(true);
  });
});

describe('buildMergeNote', () => {
  it('records both patients, the operator, and the reason', () => {
    const note = buildMergeNote({
      sourcePatientId: 'source-1',
      targetPatientId: 'target-1',
      operator: 'frontdesk@clinic',
      reason: 'Duplicate from PMS import',
      nowIso: '2026-12-01T09:00:00.000Z',
    });

    expect(note).toContain('source-1');
    expect(note).toContain('target-1');
    expect(note).toContain('frontdesk@clinic');
    expect(note).toContain('Duplicate from PMS import');
  });
});
