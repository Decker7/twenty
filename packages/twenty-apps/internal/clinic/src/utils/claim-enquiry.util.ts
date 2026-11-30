export const shouldClaimEnquiry = ({
  previousBranchId,
  nextBranchId,
  lifecycleStage,
}: {
  previousBranchId?: string | null;
  nextBranchId?: string | null;
  lifecycleStage?: string | null;
}): boolean =>
  !previousBranchId &&
  typeof nextBranchId === 'string' &&
  nextBranchId.length > 0 &&
  lifecycleStage === 'ENQUIRY';
