import { describe, expect, it, vi } from 'vitest';

import { type WhatsAppProvider } from '../providers/whatsapp.provider';
import {
  sendWhatsAppMessage,
  type MessageClient,
} from '../utils/send-whatsapp-message.util';
import { renderWhatsAppTemplate } from '../utils/whatsapp-templates.util';

type FakePerson = {
  id: string;
  consentWhatsapp: boolean;
  marketingConsentWhatsapp: boolean;
  preferredLanguage: string;
  whatsappNumber: { primaryPhoneNumber: string | null } | null;
};

type FakeLog = {
  id: string;
  dedupeKey: string;
  status: string;
  failureReason?: string | null;
  providerMessageId?: string | null;
  sentAt?: string | null;
};

const createFakeClient = ({ person }: { person: FakePerson }) => {
  const logs: FakeLog[] = [];
  let sequence = 0;

  const client: MessageClient = {
    query: async (selection) => {
      if ('person' in selection) {
        return { person };
      }

      const messageLogsSelection = selection.messageLogs as {
        __args?: { filter?: { dedupeKey?: { eq?: string } } };
      };
      const dedupeKey = messageLogsSelection.__args?.filter?.dedupeKey?.eq;

      return {
        messageLogs: {
          edges: logs
            .filter((log) => log.dedupeKey === dedupeKey)
            .map((log) => ({ node: { id: log.id, status: log.status } })),
        },
      };
    },
    mutation: async (selection) => {
      const createSelection = selection.createMessageLog as
        | { __args?: { data?: Record<string, unknown> } }
        | undefined;
      const updateSelection = selection.updateMessageLog as
        | { __args?: { id?: string; data?: Record<string, unknown> } }
        | undefined;

      if (createSelection?.__args?.data) {
        sequence += 1;
        logs.push({
          id: `log-${sequence}`,
          ...(createSelection.__args.data as Omit<FakeLog, 'id'>),
        });

        return { createMessageLog: { id: `log-${sequence}` } };
      }

      if (updateSelection?.__args?.id) {
        const log = logs.find(
          (candidate) => candidate.id === updateSelection.__args?.id,
        );

        if (log) {
          Object.assign(log, updateSelection.__args.data);
        }
      }

      return {};
    },
  };

  return { client, logs };
};

const createProvider = (fail = false) => {
  const send = vi.fn(async () => {
    if (fail) {
      throw new Error('Provider rejected the message');
    }

    return { providerMessageId: 'wamid.123' };
  });

  return { provider: { send } as WhatsAppProvider, send };
};

const consentingPerson: FakePerson = {
  id: 'person-1',
  consentWhatsapp: true,
  marketingConsentWhatsapp: true,
  preferredLanguage: 'MS',
  whatsappNumber: { primaryPhoneNumber: '60123456789' },
};

describe('sendWhatsAppMessage', () => {
  it('sends to a consenting patient and marks the log sent', async () => {
    const { client, logs } = createFakeClient({ person: consentingPerson });
    const { provider, send } = createProvider();

    const outcome = await sendWhatsAppMessage({
      client,
      provider,
      patientId: 'person-1',
      template: 'REMINDER_24H',
      dedupeKey: 'appointment-1:REMINDER_24H',
      variables: { branch: 'Bangsar', time: '10:00' },
    });

    expect(outcome).toBe('sent');
    expect(send).toHaveBeenCalledOnce();
    expect(logs).toHaveLength(1);
    expect(logs[0]).toMatchObject({
      status: 'SENT',
      providerMessageId: 'wamid.123',
      language: 'MS',
    });
  });

  it('never sends without consent, and records why', async () => {
    const { client, logs } = createFakeClient({
      person: { ...consentingPerson, consentWhatsapp: false },
    });
    const { provider, send } = createProvider();

    const outcome = await sendWhatsAppMessage({
      client,
      provider,
      patientId: 'person-1',
      template: 'REMINDER_24H',
      dedupeKey: 'appointment-1:REMINDER_24H',
    });

    expect(outcome).toBe('skipped_no_consent');
    expect(send).not.toHaveBeenCalled();
    expect(logs[0]).toMatchObject({ status: 'SKIPPED' });
  });

  it('skips a patient with no WhatsApp number', async () => {
    const { client } = createFakeClient({
      person: { ...consentingPerson, whatsappNumber: null },
    });
    const { provider, send } = createProvider();

    const outcome = await sendWhatsAppMessage({
      client,
      provider,
      patientId: 'person-1',
      template: 'RECALL',
      dedupeKey: 'recall-1',
    });

    expect(outcome).toBe('skipped_no_phone');
    expect(send).not.toHaveBeenCalled();
  });

  it('does not send twice for the same dedupe key', async () => {
    const { client } = createFakeClient({ person: consentingPerson });
    const { provider, send } = createProvider();

    const first = await sendWhatsAppMessage({
      client,
      provider,
      patientId: 'person-1',
      template: 'REMINDER_24H',
      dedupeKey: 'appointment-1:REMINDER_24H',
    });
    const second = await sendWhatsAppMessage({
      client,
      provider,
      patientId: 'person-1',
      template: 'REMINDER_24H',
      dedupeKey: 'appointment-1:REMINDER_24H',
    });

    expect(first).toBe('sent');
    expect(second).toBe('already_sent');
    expect(send).toHaveBeenCalledOnce();
  });

  it('records a failure and retries the same log', async () => {
    const { client, logs } = createFakeClient({ person: consentingPerson });
    const failing = createProvider(true);
    const succeeding = createProvider();

    const failedOutcome = await sendWhatsAppMessage({
      client,
      provider: failing.provider,
      patientId: 'person-1',
      template: 'REMINDER_2H',
      dedupeKey: 'appointment-1:REMINDER_2H',
    });

    expect(failedOutcome).toBe('failed');
    expect(logs[0]).toMatchObject({ status: 'FAILED' });

    const retriedOutcome = await sendWhatsAppMessage({
      client,
      provider: succeeding.provider,
      patientId: 'person-1',
      template: 'REMINDER_2H',
      dedupeKey: 'appointment-1:REMINDER_2H',
    });

    expect(retriedOutcome).toBe('sent');
    expect(logs).toHaveLength(1);
    expect(logs[0]).toMatchObject({ status: 'SENT' });
  });
});

describe('sendWhatsAppMessage marketing consent', () => {
  it('refuses a recall without marketing consent even when service consent is granted', async () => {
    const { client } = createFakeClient({
      person: { ...consentingPerson, marketingConsentWhatsapp: false },
    });
    const { provider, send } = createProvider();

    const outcome = await sendWhatsAppMessage({
      client,
      provider,
      patientId: 'person-1',
      template: 'RECALL',
      dedupeKey: 'recall-1',
    });

    expect(outcome).toBe('skipped_no_consent');
    expect(send).not.toHaveBeenCalled();
  });

  it('still sends a service reminder with service consent alone', async () => {
    const { client } = createFakeClient({
      person: { ...consentingPerson, marketingConsentWhatsapp: false },
    });
    const { provider } = createProvider();

    const outcome = await sendWhatsAppMessage({
      client,
      provider,
      patientId: 'person-1',
      template: 'REMINDER_24H',
      dedupeKey: 'appointment-1:REMINDER_24H',
    });

    expect(outcome).toBe('sent');
  });
});

describe('renderWhatsAppTemplate', () => {
  it('renders the patient language', () => {
    expect(
      renderWhatsAppTemplate({
        template: 'REMINDER_24H',
        language: 'MS',
        variables: { branch: 'Bangsar', time: '10:00' },
      }),
    ).toContain('Peringatan');
  });

  it('falls back to English for an unknown or missing language', () => {
    const rendered = renderWhatsAppTemplate({
      template: 'RECALL',
      language: null,
      variables: { branch: 'Bangsar' },
    });

    expect(rendered).toContain('It has been a while');
    expect(rendered).not.toContain('{{branch}}');
  });
});
