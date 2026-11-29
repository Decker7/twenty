export const getLapseCutoff = ({
  now,
  months,
}: {
  now: Date;
  months: number;
}): string => {
  const cutoff = new Date(now);

  cutoff.setMonth(cutoff.getMonth() - months);

  return cutoff.toISOString();
};

export const isLapsed = ({
  lastVisitAt,
  cutoff,
}: {
  lastVisitAt: string | null | undefined;
  cutoff: string;
}): boolean => typeof lastVisitAt === 'string' && lastVisitAt.length > 0
  ? lastVisitAt < cutoff
  : false;

export const shouldExhaustRecall = ({
  attempts,
  status,
}: {
  attempts: number | null | undefined;
  status: string | null | undefined;
}): boolean =>
  (attempts ?? 0) >= 2 &&
  (status === 'PENDING' || status === 'ATTEMPTED');

export const isOpenRecallStatus = (status: string | null | undefined) =>
  status === 'PENDING' || status === 'ATTEMPTED';
