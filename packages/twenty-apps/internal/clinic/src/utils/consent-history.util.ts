export const CONSENT_FIELDS = [
  { field: 'consentWhatsapp', channel: 'WHATSAPP', purpose: 'SERVICE' },
  { field: 'consentEmail', channel: 'EMAIL', purpose: 'SERVICE' },
  { field: 'consentVoice', channel: 'VOICE', purpose: 'SERVICE' },
  { field: 'marketingConsentWhatsapp', channel: 'WHATSAPP', purpose: 'MARKETING' },
  { field: 'marketingConsentEmail', channel: 'EMAIL', purpose: 'MARKETING' },
  { field: 'marketingConsentVoice', channel: 'VOICE', purpose: 'MARKETING' },
] as const;

export type ConsentSnapshot = Record<string, boolean | null | undefined>;

export type ConsentEventDraft = {
  channel: 'WHATSAPP' | 'EMAIL' | 'VOICE';
  purpose: 'SERVICE' | 'MARKETING';
  granted: boolean;
};

export const buildConsentEvents = ({
  before,
  after,
}: {
  before: ConsentSnapshot;
  after: ConsentSnapshot;
}): ConsentEventDraft[] =>
  CONSENT_FIELDS.flatMap(({ field, channel, purpose }) => {
    const previous = before[field] === true;
    const next = after[field] === true;

    if (previous === next) {
      return [];
    }

    return [{ channel, purpose, granted: next }];
  });
