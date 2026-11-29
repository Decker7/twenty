export const ENQUIRY_SOURCES = [
  'WALK_IN',
  'PHONE',
  'WEBSITE',
  'WHATSAPP',
  'REFERRAL',
  'EMPLOYER',
] as const;

export type EnquirySource = (typeof ENQUIRY_SOURCES)[number];

export type EnquiryInput = {
  firstName: string;
  lastName?: string;
  phoneNumber: string;
  source: EnquirySource;
  branchId?: string;
  preferredLanguage?: string;
};

export const parseEnquiryInput = (
  payload: unknown,
): { ok: true; value: EnquiryInput } | { ok: false; error: string } => {
  const body = (payload ?? {}) as Record<string, unknown>;

  const firstName =
    typeof body.firstName === 'string' ? body.firstName.trim() : '';
  const lastName = typeof body.lastName === 'string' ? body.lastName.trim() : '';
  const phoneNumber =
    typeof body.phoneNumber === 'string' ? body.phoneNumber.trim() : '';
  const source = body.source;
  const branchId = typeof body.branchId === 'string' ? body.branchId : undefined;
  const preferredLanguage =
    typeof body.preferredLanguage === 'string' ? body.preferredLanguage : 'EN';

  if (!firstName || !phoneNumber) {
    return { ok: false, error: 'firstName and phoneNumber are required' };
  }

  if (!ENQUIRY_SOURCES.includes(source as EnquirySource)) {
    return {
      ok: false,
      error: `source must be one of ${ENQUIRY_SOURCES.join(', ')}`,
    };
  }

  return {
    ok: true,
    value: {
      firstName,
      lastName,
      phoneNumber,
      source: source as EnquirySource,
      branchId,
      preferredLanguage,
    },
  };
};

export const enquiryResponseDue = (nowIso: string): string =>
  new Date(new Date(nowIso).getTime() + 60 * 60 * 1000).toISOString();
