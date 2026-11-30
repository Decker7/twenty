export type ErasureRequest = {
  patientId: string;
  requestReference: string;
  reason: string;
  operator: string;
  nowIso: string;
};

export const parseErasureRequest = (
  payload: unknown,
): { ok: true; value: ErasureRequest } | { ok: false; error: string } => {
  const body = (payload ?? {}) as Record<string, unknown>;

  const patientId = typeof body.patientId === 'string' ? body.patientId : '';
  const requestReference =
    typeof body.requestReference === 'string' ? body.requestReference.trim() : '';
  const reason = typeof body.reason === 'string' ? body.reason.trim() : '';
  const operator =
    typeof body.operator === 'string' ? body.operator.trim() : '';

  if (!patientId) {
    return { ok: false, error: 'patientId is required' };
  }

  if (!reason) {
    return {
      ok: false,
      error: 'A recorded reason is required before erasing patient data',
    };
  }

  if (!requestReference) {
    return { ok: false, error: 'requestReference is required' };
  }

  return {
    ok: true,
    value: {
      patientId,
      requestReference,
      reason,
      operator: operator || 'unspecified operator',
      nowIso: new Date().toISOString(),
    },
  };
};

export const buildErasureUpdate = ({
  patientId,
  requestReference,
  reason,
  operator,
  nowIso,
}: ErasureRequest): Record<string, unknown> => ({
  nationalId: null,
  dateOfBirth: null,
  emails: { primaryEmail: '', additionalEmails: [] },
  phones: {
    primaryPhoneNumber: '',
    primaryPhoneCountryCode: '',
    primaryPhoneCallingCode: '',
    additionalPhones: [],
  },
  whatsappNumber: {
    primaryPhoneNumber: '',
    primaryPhoneCountryCode: '',
    primaryPhoneCallingCode: '',
    additionalPhones: [],
  },
  consentWhatsapp: false,
  consentEmail: false,
  consentVoice: false,
  marketingConsentWhatsapp: false,
  marketingConsentEmail: false,
  marketingConsentVoice: false,
  consentUpdatedAt: nowIso,
  consentSource: `Erasure request ${requestReference}`,
  erasureAuditNote: `${nowIso} · ${requestReference} · ${operator} · ${reason} · patient ${patientId}`,
});
