export const REMINDER_SCAN_CRON_PATTERN = '*/15 * * * *';

export const getReminderWindow = ({
  now,
  hoursAhead,
}: {
  now: Date;
  hoursAhead: number;
}): { gte: string; lte: string } => ({
  gte: now.toISOString(),
  lte: new Date(now.getTime() + hoursAhead * 60 * 60 * 1000).toISOString(),
});

export const reminderDedupeKey = ({
  appointmentId,
  template,
}: {
  appointmentId: string;
  template: 'REMINDER_24H' | 'REMINDER_2H';
}): string => `appointment:${appointmentId}:${template}`;

export const shouldMarkReminderHandled = (outcome: string): boolean =>
  outcome === 'sent' ||
  outcome === 'already_sent' ||
  outcome === 'skipped_no_consent' ||
  outcome === 'skipped_no_phone';

export const formatAppointmentTime = (startsAt: string): string =>
  startsAt.slice(11, 16);
