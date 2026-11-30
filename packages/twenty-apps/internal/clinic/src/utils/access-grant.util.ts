export const ACCESS_REASONS = ['ENQUIRY', 'BOOKING', 'VISIT'] as const;
export type AccessReason = (typeof ACCESS_REASONS)[number];

export const buildAccessGrant = ({
  at,
  reason,
}: {
  at: string;
  reason: AccessReason;
}): { grantedAt: string; firstVisitAt?: string; reason: AccessReason } =>
  reason === 'VISIT'
    ? { grantedAt: at, firstVisitAt: at, reason }
    : { grantedAt: at, reason };
