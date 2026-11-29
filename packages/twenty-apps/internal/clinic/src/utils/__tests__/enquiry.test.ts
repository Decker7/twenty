import { describe, expect, it } from 'vitest';

import { enquiryResponseDue, parseEnquiryInput } from '../enquiry.util';

describe('parseEnquiryInput', () => {
  it('accepts a named enquiry with a source', () => {
    const result = parseEnquiryInput({
      firstName: 'Aisyah',
      phoneNumber: '60111222333',
      source: 'WEBSITE',
    });

    expect(result.ok).toBe(true);
    expect(result.ok && result.value.source).toBe('WEBSITE');
  });

  it('refuses an enquiry with no source', () => {
    const result = parseEnquiryInput({
      firstName: 'Aisyah',
      phoneNumber: '60111222333',
    });

    expect(result.ok).toBe(false);
    expect(!result.ok && result.error).toContain('source must be one of');
  });

  it('refuses an unknown source', () => {
    expect(
      parseEnquiryInput({
        firstName: 'Aisyah',
        phoneNumber: '60111222333',
        source: 'TIKTOK',
      }).ok,
    ).toBe(false);
  });

  it('refuses a missing name or phone', () => {
    expect(parseEnquiryInput({ phoneNumber: '1', source: 'PHONE' }).ok).toBe(
      false,
    );
    expect(parseEnquiryInput({ firstName: 'A', source: 'PHONE' }).ok).toBe(false);
  });
});

describe('enquiryResponseDue', () => {
  it('sets the response target one hour out', () => {
    expect(enquiryResponseDue('2026-12-01T08:00:00.000Z')).toBe(
      '2026-12-01T09:00:00.000Z',
    );
  });
});
