import {
  renderWhatsAppTemplate,
  type WhatsAppTemplateKey,
} from 'src/utils/whatsapp-templates.util';
import { type WhatsAppProvider } from 'src/providers/whatsapp.provider';

export type MessageClient = {
  query: (selection: Record<string, unknown>) => Promise<Record<string, unknown>>;
  mutation: (
    selection: Record<string, unknown>,
  ) => Promise<Record<string, unknown>>;
};

export type SendWhatsAppOutcome =
  | 'sent'
  | 'already_sent'
  | 'skipped_no_consent'
  | 'skipped_no_phone'
  | 'failed';

type PersonQuery = {
  person?: {
    id: string;
    consentWhatsapp?: boolean | null;
    marketingConsentWhatsapp?: boolean | null;
    firstContactedAt?: string | null;
    createdAt?: string | null;
    preferredLanguage?: string | null;
    whatsappNumber?: { primaryPhoneNumber?: string | null } | null;
  } | null;
};

type MessageLogQuery = {
  messageLogs?: {
    edges?: { node: { id: string; status?: string | null } }[];
  };
};

const findExistingLog = async ({
  client,
  dedupeKey,
}: {
  client: MessageClient;
  dedupeKey: string;
}) => {
  const result = (await client.query({
    messageLogs: {
      __args: { filter: { dedupeKey: { eq: dedupeKey } }, first: 1 },
      edges: { node: { id: true, status: true } },
    },
  })) as MessageLogQuery;

  return result.messageLogs?.edges?.[0]?.node;
};

const writeLog = async ({
  client,
  logId,
  data,
}: {
  client: MessageClient;
  logId?: string;
  data: Record<string, unknown>;
}): Promise<string | undefined> => {
  if (logId) {
    await client.mutation({
      updateMessageLog: { __args: { id: logId, data }, id: true },
    });

    return logId;
  }

  const result = (await client.mutation({
    createMessageLog: { __args: { data }, id: true },
  })) as { createMessageLog?: { id?: string } | null };

  return result.createMessageLog?.id;
};

export const sendWhatsAppMessage = async ({
  client,
  provider,
  patientId,
  template,
  dedupeKey,
  variables = {},
  now = () => new Date(),
}: {
  client: MessageClient;
  provider: WhatsAppProvider;
  patientId: string;
  template: WhatsAppTemplateKey;
  dedupeKey: string;
  variables?: Record<string, string>;
  now?: () => Date;
}): Promise<SendWhatsAppOutcome> => {
  const personResult = (await client.query({
    person: {
      __args: { filter: { id: { eq: patientId } } },
      id: true,
      consentWhatsapp: true,
      marketingConsentWhatsapp: true,
      preferredLanguage: true,
      whatsappNumber: { primaryPhoneNumber: true },
      firstContactedAt: true,
      createdAt: true,
    },
  })) as PersonQuery;

  const person = personResult.person;

  if (!person) {
    return 'failed';
  }

  const existingLog = await findExistingLog({ client, dedupeKey });

  if (existingLog?.status === 'SENT') {
    return 'already_sent';
  }

  const baseLog = {
    patientId,
    dedupeKey,
    channel: 'WHATSAPP',
    template,
    language: person.preferredLanguage ?? 'EN',
  };

  const requiresMarketingConsent = template === 'RECALL';
  const hasConsent = requiresMarketingConsent
    ? person.marketingConsentWhatsapp
    : person.consentWhatsapp;

  if (!hasConsent) {
    await writeLog({
      client,
      logId: existingLog?.id,
      data: {
        ...baseLog,
        status: 'SKIPPED',
        failureReason: requiresMarketingConsent
          ? 'No marketing consent'
          : 'No WhatsApp consent',
      },
    });

    return 'skipped_no_consent';
  }

  const phoneNumber = person.whatsappNumber?.primaryPhoneNumber;

  if (!phoneNumber) {
    await writeLog({
      client,
      logId: existingLog?.id,
      data: { ...baseLog, status: 'SKIPPED', failureReason: 'No WhatsApp number' },
    });

    return 'skipped_no_phone';
  }

  const pendingLogId = await writeLog({
    client,
    logId: existingLog?.id,
    data: { ...baseLog, status: 'PENDING', failureReason: null },
  });

  try {
    const { providerMessageId } = await provider.send({
      to: phoneNumber,
      template,
      body: renderWhatsAppTemplate({
        template,
        language: person.preferredLanguage,
        variables,
      }),
    });
    const sentAtIso = now().toISOString();

    if (!person.firstContactedAt) {
      const responseMinutes = person.createdAt
        ? Math.max(
            0,
            Math.round(
              (new Date(sentAtIso).getTime() -
                new Date(person.createdAt).getTime()) /
                60000,
            ),
          )
        : undefined;

      await client.mutation({
        updatePerson: {
          __args: {
            id: patientId,
            data: {
              firstContactedAt: sentAtIso,
              ...(responseMinutes === undefined
                ? {}
                : { enquiryResponseMinutes: responseMinutes }),
            },
          },
          id: true,
        },
      });
    }

    await writeLog({
      client,
      logId: pendingLogId,
      data: {
        ...baseLog,
        status: 'SENT',
        sentAt: sentAtIso,
        providerMessageId,
        failureReason: null,
      },
    });

    return 'sent';
  } catch (error) {
    await writeLog({
      client,
      logId: pendingLogId,
      data: {
        ...baseLog,
        status: 'FAILED',
        failureReason:
          error instanceof Error ? error.message : 'Unknown provider error',
      },
    });

    return 'failed';
  }
};
