import { describe, expect, it } from 'vitest';

import { buildConsentEvents } from '../consent-history.util';

describe('buildConsentEvents', () => {
  it('records a grant', () => {
    expect(
      buildConsentEvents({
        before: { consentWhatsapp: false },
        after: { consentWhatsapp: true },
      }),
    ).toEqual([
      { channel: 'WHATSAPP', purpose: 'SERVICE', granted: true },
    ]);
  });

  it('records a revocation', () => {
    expect(
      buildConsentEvents({
        before: { marketingConsentEmail: true },
        after: { marketingConsentEmail: false },
      }),
    ).toEqual([
      { channel: 'EMAIL', purpose: 'MARKETING', granted: false },
    ]);
  });

  it('records nothing when consent was untouched', () => {
    expect(
      buildConsentEvents({
        before: { consentVoice: true },
        after: { consentVoice: true },
      }),
    ).toEqual([]);
  });

  it('records several channels changed at once', () => {
    expect(
      buildConsentEvents({
        before: { consentWhatsapp: false, marketingConsentWhatsapp: false },
        after: { consentWhatsapp: true, marketingConsentWhatsapp: true },
      }),
    ).toHaveLength(2);
  });
});
