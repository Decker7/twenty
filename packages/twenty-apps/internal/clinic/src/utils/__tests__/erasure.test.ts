import { describe, expect, it } from 'vitest';

import { buildErasureUpdate, parseErasureRequest } from '../erasure.util';

describe('parseErasureRequest', () => {
  it('accepts a request with a reason, reference, and operator', () => {
    const result = parseErasureRequest({
      patientId: 'person-1',
      requestReference: 'PDPA-2026-001',
      reason: 'Patient requested erasure',
      operator: 'privacy@clinic.example',
    });

    expect(result.ok).toBe(true);
    expect(result.ok && result.value.operator).toBe(
      'privacy@clinic.example',
    );
  });

  it('refuses a request with no recorded reason', () => {
    const result = parseErasureRequest({
      patientId: 'person-1',
      requestReference: 'PDPA-2026-001',
      reason: '   ',
    });

    expect(result.ok).toBe(false);
    expect(!result.ok && result.error).toContain('reason is required');
  });

  it('refuses a request with no patient or reference', () => {
    expect(parseErasureRequest({ reason: 'x' }).ok).toBe(false);
    expect(
      parseErasureRequest({ patientId: 'p', reason: 'x' }).ok,
    ).toBe(false);
  });
});

describe('buildErasureUpdate', () => {
  it('clears contact and identity fields and revokes consent', () => {
    const update = buildErasureUpdate({
      patientId: 'person-1',
      requestReference: 'PDPA-2026-001',
      reason: 'Patient requested erasure',
      operator: 'privacy@clinic.example',
      nowIso: '2026-12-01T09:00:00.000Z',
    });

    expect(update).toMatchObject({
      nationalId: null,
      dateOfBirth: null,
      consentWhatsapp: false,
      consentEmail: false,
      consentVoice: false,
      consentUpdatedAt: '2026-12-01T09:00:00.000Z',
    });
    expect(update.erasureAuditNote).toContain('PDPA-2026-001');
    expect(update.erasureAuditNote).toContain('privacy@clinic.example');
    expect(update.erasureAuditNote).toContain('person-1');
  });

  it('does not delete the patient record itself', () => {
    const update = buildErasureUpdate({
      patientId: 'person-1',
      requestReference: 'ref',
      reason: 'reason',
      operator: 'op',
      nowIso: '2026-12-01T09:00:00.000Z',
    });

    expect(update).not.toHaveProperty('id');
    expect(update).not.toHaveProperty('deletedAt');
  });
});
