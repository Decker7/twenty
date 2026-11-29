import {
  formatAppointmentTime,
  getReminderWindow,
  reminderDedupeKey,
  shouldMarkReminderHandled,
} from 'src/utils/reminder-windows.util';
import { type WhatsAppProvider } from 'src/providers/whatsapp.provider';
import {
  sendWhatsAppMessage,
  type MessageClient,
} from 'src/utils/send-whatsapp-message.util';

type AppointmentNode = {
  id: string;
  startsAt: string;
  patientId?: string | null;
  reminder24hSentAt?: string | null;
  reminder2hSentAt?: string | null;
  branch?: { name?: string | null } | null;
};

type AppointmentsQuery = {
  appointments?: { edges?: { node: AppointmentNode }[] };
};

export type ReminderScanResult = {
  window: 'REMINDER_24H' | 'REMINDER_2H';
  sent: number;
  skipped: number;
  failed: number;
};

const fetchDueAppointments = async ({
  client,
  hoursAhead,
  reminderField,
  now,
}: {
  client: MessageClient;
  hoursAhead: number;
  reminderField: 'reminder24hSentAt' | 'reminder2hSentAt';
  now: Date;
}): Promise<AppointmentNode[]> => {
  const result = (await client.query({
    appointments: {
      __args: {
        filter: {
          status: { in: ['BOOKED', 'CONFIRMED'] },
          startsAt: { lte: getReminderWindow({ now, hoursAhead }).lte },
        },
        first: 100,
      },
      edges: {
        node: {
          id: true,
          startsAt: true,
          patientId: true,
          [reminderField]: true,
          branch: { name: true },
        },
      },
    },
  })) as AppointmentsQuery;

  const nowIso = now.toISOString();

  return (result.appointments?.edges ?? [])
    .map(({ node }) => node)
    .filter(
      (node) =>
        !node[reminderField] && node.patientId && node.startsAt >= nowIso,
    );
};

export const sendDueReminders = async ({
  client,
  provider,
  now = () => new Date(),
}: {
  client: MessageClient;
  provider: WhatsAppProvider;
  now?: () => Date;
}): Promise<ReminderScanResult[]> => {
  const windows = [
    {
      window: 'REMINDER_24H' as const,
      hoursAhead: 24,
      reminderField: 'reminder24hSentAt' as const,
    },
    {
      window: 'REMINDER_2H' as const,
      hoursAhead: 2,
      reminderField: 'reminder2hSentAt' as const,
    },
  ];

  const results: ReminderScanResult[] = [];

  for (const { window, hoursAhead, reminderField } of windows) {
    const appointments = await fetchDueAppointments({
      client,
      hoursAhead,
      reminderField,
      now: now(),
    });

    const result: ReminderScanResult = {
      window,
      sent: 0,
      skipped: 0,
      failed: 0,
    };

    for (const appointment of appointments) {
      if (!appointment.patientId) {
        continue;
      }

      const outcome = await sendWhatsAppMessage({
        client,
        provider,
        patientId: appointment.patientId,
        template: window,
        dedupeKey: reminderDedupeKey({
          appointmentId: appointment.id,
          template: window,
        }),
        variables: {
          branch: appointment.branch?.name ?? 'the clinic',
          time: formatAppointmentTime(appointment.startsAt),
        },
        now,
      });

      if (outcome === 'sent' || outcome === 'already_sent') {
        result.sent += 1;
      } else if (outcome === 'failed') {
        result.failed += 1;
      } else {
        result.skipped += 1;
      }

      if (shouldMarkReminderHandled(outcome)) {
        await client.mutation({
          updateAppointment: {
            __args: {
              id: appointment.id,
              data: { [reminderField]: now().toISOString() },
            },
            id: true,
          },
        });
      }
    }

    results.push(result);
  }

  return results;
};
