export const CONFIRMATION_REPLIES = [
  'yes',
  'y',
  'ya',
  'yep',
  'confirm',
  'ok',
  '是',
  '是的',
  'ஆம்',
  'சரி',
] as const;

export const resolveReplyIntent = (
  text: string | null | undefined,
): 'confirm' | 'unknown' => {
  const normalized = (text ?? '').trim().toLowerCase();

  return CONFIRMATION_REPLIES.some((reply) => reply === normalized)
    ? 'confirm'
    : 'unknown';
};

export type ReplyAppointmentCandidate = {
  id: string;
  startsAt: string;
  status?: string | null;
};

export const pickReplyAppointment = ({
  candidates,
  nowIso,
}: {
  candidates: ReplyAppointmentCandidate[];
  nowIso: string;
}): ReplyAppointmentCandidate | undefined =>
  candidates
    .filter(
      (candidate) =>
        candidate.startsAt >= nowIso &&
        (candidate.status === 'BOOKED' || candidate.status === 'CONFIRMED'),
    )
    .sort((left, right) => left.startsAt.localeCompare(right.startsAt))[0];

export const inboundDedupeKey = (messageId: string): string =>
  `inbound:${messageId}`;
