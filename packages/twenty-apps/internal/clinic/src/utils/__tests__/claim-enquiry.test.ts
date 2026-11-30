import { describe, expect, it } from 'vitest';

import { shouldClaimEnquiry } from '../claim-enquiry.util';

describe('shouldClaimEnquiry', () => {
  it('claims an unassigned enquiry when a branch is set', () => {
    expect(
      shouldClaimEnquiry({
        previousBranchId: null,
        nextBranchId: 'branch-1',
        lifecycleStage: 'ENQUIRY',
      }),
    ).toBe(true);
  });

  it('does not claim when the branch was already set', () => {
    expect(
      shouldClaimEnquiry({
        previousBranchId: 'branch-1',
        nextBranchId: 'branch-2',
        lifecycleStage: 'ENQUIRY',
      }),
    ).toBe(false);
  });

  it('does not claim a patient who is past the enquiry stage', () => {
    expect(
      shouldClaimEnquiry({
        previousBranchId: null,
        nextBranchId: 'branch-1',
        lifecycleStage: 'ACTIVE',
      }),
    ).toBe(false);
  });

  it('does not claim when the branch is cleared', () => {
    expect(
      shouldClaimEnquiry({
        previousBranchId: 'branch-1',
        nextBranchId: null,
        lifecycleStage: 'ENQUIRY',
      }),
    ).toBe(false);
  });
});
