import { describe, expect, it, vi } from 'vitest';

import {
  getReminderWindow,
  reminderDedupeKey,
  shouldMarkReminderHandled,
} from '../reminder-windows.util';
import { sendDueReminders } from '../send-due-reminders.util';
import { type MessageClient } from '../send-whatsapp-message.util';
import { type WhatsAppProvider } from '../../providers/whatsapp.provider';

type AppointmentRow = {
  id: string;
  startsAt: string;
  patientId: string;
  reminder24hSentAt: string | null;
  reminder2hSentAt: string | null;
  branch: { name: string };
};

const NOW = new Date('2026-12-01T08:00:00.000Z');

const buildClient = ({
  appointments,
  consent = true,
}: {
  appointments: AppointmentRow[];
  consent?: boolean;
}) => {
  const updates: { id: string; data: Record<string, unknown> }[] = [];

  const client: MessageClient = {
    query: async (selection) => {
      if ('person' in selection) {
        return {
          person: {
            id: 'person-1',
            consentWhatsapp: consent,
            preferredLanguage: 'EN',
            whatsappNumber: { primaryPhoneNumber: '60123456789' },
          },
        };
      }

      if ('messageLogs' in selection) {
        return { messageLogs: { edges: [] } };
      }

      const appointmentsSelection = selection.appointments as {
        __args?: { filter?: { startsAt?: { lte?: string } } };
      };
      const cutoff =
        appointmentsSelection.__args?.filter?.startsAt?.lte ??
        '9999-12-31T00:00:00.000Z';

      return {
        appointments: {
          edges: appointments
            .filter((appointment) => appointment.startsAt <= cutoff)
            .map((appointment) => ({ node: appointment })),
        },
      };
    },
    mutation: async (selection) => {
      const update = selection.updateAppointment as
        | { __args?: { id?: string; data?: Record<string, unknown> } }
        | undefined;

      if (update?.__args?.id && update.__args.data) {
        updates.push({ id: update.__args.id, data: update.__args.data });
      }

      if ('createMessageLog' in selection) {
        return { createMessageLog: { id: 'log-1' } };
      }

      return {};
    },
  };

  return { client, updates };
};

const createProvider = () => {
  const send = vi.fn(async () => ({ providerMessageId: 'wamid.1' }));

  return { provider: { send } as WhatsAppProvider, send };
};

const appointments: AppointmentRow[] = [
  {
    id: 'appointment-soon',
    startsAt: '2026-12-01T09:00:00.000Z',
    patientId: 'person-1',
    reminder24hSentAt: null,
    reminder2hSentAt: null,
    branch: { name: 'Bangsar' },
  },
  {
    id: 'appointment-tomorrow',
    startsAt: '2026-12-02T04:00:00.000Z',
    patientId: 'person-1',
    reminder24hSentAt: null,
    reminder2hSentAt: null,
    branch: { name: 'Damansara' },
  },
];

describe('reminder windows', () => {
  it('builds an inclusive range from now to the horizon', () => {
    const window = getReminderWindow({ now: NOW, hoursAhead: 24 });

    expect(window.gte).toBe('2026-12-01T08:00:00.000Z');
    expect(window.lte).toBe('2026-12-02T08:00:00.000Z');
  });

  it('keys a send by appointment and reminder', () => {
    expect(
      reminderDedupeKey({
        appointmentId: 'appointment-soon',
        template: 'REMINDER_2H',
      }),
    ).toBe('appointment:appointment-soon:REMINDER_2H');
  });

  it('marks every handled outcome, but not a failure', () => {
    expect(shouldMarkReminderHandled('sent')).toBe(true);
    expect(shouldMarkReminderHandled('already_sent')).toBe(true);
    expect(shouldMarkReminderHandled('skipped_no_consent')).toBe(true);
    expect(shouldMarkReminderHandled('failed')).toBe(false);
  });
});

describe('sendDueReminders', () => {
  it('sends one 24h reminder now and one 2h reminder as the window closes', async () => {
    const { client } = buildClient({ appointments });
    const { provider, send } = createProvider();

    const results = await sendDueReminders({
      client,
      provider,
      now: () => NOW,
    });

    expect(results).toEqual([
      { window: 'REMINDER_24H', sent: 2, skipped: 0, failed: 0 },
      { window: 'REMINDER_2H', sent: 1, skipped: 0, failed: 0 },
    ]);
    expect(send).toHaveBeenCalledTimes(3);
  });

  it('marks each reminder as handled on the appointment', async () => {
    const { client, updates } = buildClient({ appointments });
    const { provider } = createProvider();

    await sendDueReminders({ client, provider, now: () => NOW });

    expect(updates).toContainEqual({
      id: 'appointment-soon',
      data: { reminder24hSentAt: NOW.toISOString() },
    });
    expect(updates).toContainEqual({
      id: 'appointment-soon',
      data: { reminder2hSentAt: NOW.toISOString() },
    });
  });

  it('does not send to a patient without consent but stops rescanning them', async () => {
    const { client, updates } = buildClient({ appointments, consent: false });
    const { provider, send } = createProvider();

    const results = await sendDueReminders({
      client,
      provider,
      now: () => NOW,
    });

    expect(send).not.toHaveBeenCalled();
    expect(results[0]).toMatchObject({ sent: 0, skipped: 2 });
    expect(updates).toHaveLength(3);
  });
});
