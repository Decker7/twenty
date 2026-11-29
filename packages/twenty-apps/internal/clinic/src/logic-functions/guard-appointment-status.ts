import {
  defineLogicFunction,
  type ObjectRecordUpdateEvent,
} from 'twenty-sdk/define';
import { type DatabaseEventPayload } from 'twenty-sdk/logic-function';
import { CoreApiClient } from 'twenty-client-sdk/core';

import {
  type AppointmentStatus,
} from 'src/objects/appointment.object';
import {
  isAllowedAppointmentTransition,
  isCancellationWithoutReason,
} from 'src/utils/appointment-status-transition.util';

export const GUARD_APPOINTMENT_STATUS_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER =
  '79bed2b0-782b-439e-80db-cd2025383aa7';

type AppointmentUpdate = {
  id?: string | null;
  status?: AppointmentStatus | null;
  cancellationReason?: string | null;
};

const handler = async (
  event: DatabaseEventPayload<ObjectRecordUpdateEvent<AppointmentUpdate>>,
): Promise<void> => {
  const appointmentId = event.properties.after.id ?? event.recordId;
  const previousStatus = event.properties.before.status;
  const nextStatus = event.properties.after.status;

  if (!appointmentId) {
    return;
  }

  const isIllegalTransition = !isAllowedAppointmentTransition({
    from: previousStatus,
    to: nextStatus,
  });
  const isReasonlessCancellation = isCancellationWithoutReason({
    status: nextStatus,
    cancellationReason: event.properties.after.cancellationReason,
  });

  if (!isIllegalTransition && !isReasonlessCancellation) {
    return;
  }

  await new CoreApiClient().mutation({
    updateAppointment: {
      __args: {
        id: appointmentId,
        // Custom fields are absent from the packaged client's update input.
        data: { status: previousStatus } as never,
      },
      id: true,
    },
  });
};

export default defineLogicFunction({
  universalIdentifier:
    GUARD_APPOINTMENT_STATUS_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER,
  name: 'guard-appointment-status',
  description:
    'Reverts an appointment status change that skips the lifecycle, or a cancellation with no reason.',
  timeoutSeconds: 30,
  databaseEventTriggerSettings: {
    eventName: 'appointment.updated',
  },
  handler,
});
