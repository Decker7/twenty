import { type AppointmentStatus } from '../objects/appointment.object';

export const shouldRecordVisit = ({
  previousStatus,
  nextStatus,
}: {
  previousStatus: AppointmentStatus | null | undefined;
  nextStatus: AppointmentStatus | null | undefined;
}): boolean => nextStatus === 'ATTENDED' && previousStatus !== 'ATTENDED';
