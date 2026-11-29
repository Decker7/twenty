export const shouldHandleNoShow = ({
  previousStatus,
  nextStatus,
}: {
  previousStatus: string | null | undefined;
  nextStatus: string | null | undefined;
}): boolean => nextStatus === 'NO_SHOW' && previousStatus !== 'NO_SHOW';

export const shouldOpenRecall = ({
  noShowCount,
  openRecallCount,
}: {
  noShowCount: number;
  openRecallCount: number;
}): boolean => noShowCount >= 2 && openRecallCount === 0;

export const OPEN_RECALL_STATUSES = ['PENDING', 'ATTEMPTED'] as const;
