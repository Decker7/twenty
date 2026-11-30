export const buildMergeNote = ({
  sourcePatientId,
  targetPatientId,
  operator,
  reason,
  nowIso,
}: {
  sourcePatientId: string;
  targetPatientId: string;
  operator: string;
  reason: string;
  nowIso: string;
}): string =>
  `${nowIso} · merged ${sourcePatientId} into ${targetPatientId} · ${operator} · ${reason}`;

export const shouldMoveBranchAccess = ({
  targetBranchIds,
  sourceBranchId,
}: {
  targetBranchIds: string[];
  sourceBranchId: string;
}): boolean => !targetBranchIds.includes(sourceBranchId);

export const parseMergeRequest = (
  payload: unknown,
):
  | {
      ok: true;
      value: {
        sourcePatientId: string;
        targetPatientId: string;
        reason: string;
        operator: string;
      };
    }
  | { ok: false; error: string } => {
  const body = (payload ?? {}) as Record<string, unknown>;
  const sourcePatientId =
    typeof body.sourcePatientId === 'string' ? body.sourcePatientId : '';
  const targetPatientId =
    typeof body.targetPatientId === 'string' ? body.targetPatientId : '';
  const reason = typeof body.reason === 'string' ? body.reason.trim() : '';
  const operator =
    typeof body.operator === 'string' ? body.operator.trim() : '';

  if (!sourcePatientId || !targetPatientId) {
    return {
      ok: false,
      error: 'sourcePatientId and targetPatientId are required',
    };
  }

  if (sourcePatientId === targetPatientId) {
    return { ok: false, error: 'A patient cannot be merged into themselves' };
  }

  if (!reason) {
    return { ok: false, error: 'A merge reason is required' };
  }

  return {
    ok: true,
    value: {
      sourcePatientId,
      targetPatientId,
      reason,
      operator: operator || 'unspecified operator',
    },
  };
};
