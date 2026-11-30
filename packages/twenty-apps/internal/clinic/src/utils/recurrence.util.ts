export type RecurrenceSource = {
  id: string;
  startsAt: string;
  patientId?: string | null;
  branchId?: string | null;
  practitionerId?: string | null;
  serviceTypeId?: string | null;
  recurrenceIntervalDays?: number | null;
  recurrenceGroupId?: string | null;
};

export const buildNextRecurrence = ({
  appointment,
}: {
  appointment: RecurrenceSource;
}):
  | {
      startsAt: string;
      recurrenceGroupId: string;
      recurrenceIntervalDays: number;
    }
  | undefined => {
  const interval = appointment.recurrenceIntervalDays;

  if (typeof interval !== 'number' || interval <= 0) {
    return undefined;
  }

  const nextStart = new Date(
    new Date(appointment.startsAt).getTime() + interval * 24 * 60 * 60 * 1000,
  );

  return {
    startsAt: nextStart.toISOString(),
    recurrenceGroupId:
      typeof appointment.recurrenceGroupId === 'string' &&
      appointment.recurrenceGroupId.length > 0
        ? appointment.recurrenceGroupId
        : appointment.id,
    recurrenceIntervalDays: interval,
  };
};
