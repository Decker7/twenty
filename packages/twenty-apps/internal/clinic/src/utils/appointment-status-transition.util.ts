import {
  type AppointmentStatus,
} from '../objects/appointment.object';

const ALLOWED_TRANSITIONS: Record<AppointmentStatus, AppointmentStatus[]> = {
  BOOKED: ['CONFIRMED', 'ATTENDED', 'NO_SHOW', 'CANCELLED'],
  CONFIRMED: ['ATTENDED', 'NO_SHOW', 'CANCELLED'],
  ATTENDED: [],
  NO_SHOW: [],
  CANCELLED: [],
};

export const isAllowedAppointmentTransition = ({
  from,
  to,
}: {
  from: AppointmentStatus | null | undefined;
  to: AppointmentStatus | null | undefined;
}): boolean => {
  if (!from || !to || from === to) {
    return true;
  }

  return ALLOWED_TRANSITIONS[from]?.includes(to) ?? false;
};

export const isCancellationWithoutReason = ({
  status,
  cancellationReason,
}: {
  status: AppointmentStatus | null | undefined;
  cancellationReason: string | null | undefined;
}): boolean =>
  status === 'CANCELLED' && (cancellationReason ?? '').trim().length === 0;
