export const shouldHandleNoShow = ({
  previousStatus,
  nextStatus,
}: {
  previousStatus: string | null | undefined;
  nextStatus: string | null | undefined;
}): boolean => nextStatus === 'NO_SHOW' && previousStatus !== 'NO_SHOW';

export const shouldFlagNoShowRisk = (noShowCount: number): boolean =>
  noShowCount >= 2;

export const OPEN_RECALL_STATUSES = ['PENDING', 'ATTEMPTED'] as const;
