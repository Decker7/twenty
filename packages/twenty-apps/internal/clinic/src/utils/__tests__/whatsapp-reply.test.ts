import { describe, expect, it } from 'vitest';

import {
  inboundDedupeKey,
  pickReplyAppointment,
  resolveReplyIntent,
} from '../whatsapp-reply.util';

describe('resolveReplyIntent', () => {
  it.each(['YES', 'yes', ' Ya ', 'confirm', '是', 'ஆம்'])(
    'treats %s as a confirmation',
    (text) => {
      expect(resolveReplyIntent(text)).toBe('confirm');
    },
  );

  it('treats anything else as unknown', () => {
    expect(resolveReplyIntent('maybe later')).toBe('unknown');
    expect(resolveReplyIntent('')).toBe('unknown');
    expect(resolveReplyIntent(null)).toBe('unknown');
  });
});

describe('pickReplyAppointment', () => {
  const nowIso = '2026-12-01T08:00:00.000Z';

  it('chooses the soonest upcoming open appointment', () => {
    expect(
      pickReplyAppointment({
        nowIso,
        candidates: [
          { id: 'later', startsAt: '2026-12-02T08:00:00.000Z', status: 'BOOKED' },
          { id: 'soonest', startsAt: '2026-12-01T10:00:00.000Z', status: 'CONFIRMED' },
          { id: 'past', startsAt: '2026-11-30T08:00:00.000Z', status: 'BOOKED' },
        ],
      })?.id,
    ).toBe('soonest');
  });

  it('ignores terminal appointments', () => {
    expect(
      pickReplyAppointment({
        nowIso,
        candidates: [
          { id: 'attended', startsAt: '2026-12-01T10:00:00.000Z', status: 'ATTENDED' },
        ],
      }),
    ).toBeUndefined();
  });
});

describe('inboundDedupeKey', () => {
  it('keys an inbound message by provider id', () => {
    expect(inboundDedupeKey('wamid.1')).toBe('inbound:wamid.1');
  });
});
