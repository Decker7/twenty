export const DEFAULT_RECALL_WINDOW_MONTHS = 12;

export const resolveRecallWindowMonths = ({
  serviceTypeMonths,
  branchMonths,
}: {
  serviceTypeMonths?: number | null;
  branchMonths?: number | null;
}): number =>
  typeof serviceTypeMonths === 'number' && serviceTypeMonths > 0
    ? serviceTypeMonths
    : typeof branchMonths === 'number' && branchMonths > 0
      ? branchMonths
      : DEFAULT_RECALL_WINDOW_MONTHS;
