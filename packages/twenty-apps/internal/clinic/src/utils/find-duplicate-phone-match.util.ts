export type PhoneDuplicateCandidate = {
  id: string;
};

export const findDuplicatePhoneMatch = ({
  candidates,
  personId,
}: {
  candidates: PhoneDuplicateCandidate[];
  personId: string;
}): PhoneDuplicateCandidate | undefined =>
  candidates.find((candidate) => candidate.id !== personId);

export const normalizePhoneNumber = (
  phoneNumber: string | null | undefined,
): string =>
  (phoneNumber ?? '').replace(/[^0-9]/g, '').replace(/^0+/, '');
