import { describe, expect, it } from 'vitest';

import {
  isAllowedAppointmentTransition,
  isCancellationWithoutReason,
} from '../appointment-status-transition.util';

describe('isAllowedAppointmentTransition', () => {
  it('allows the booked to attended path', () => {
    expect(
      isAllowedAppointmentTransition({ from: 'BOOKED', to: 'ATTENDED' }),
    ).toBe(true);
    expect(
      isAllowedAppointmentTransition({ from: 'CONFIRMED', to: 'ATTENDED' }),
    ).toBe(true);
  });

  it('refuses reopening an attended appointment', () => {
    expect(
      isAllowedAppointmentTransition({ from: 'ATTENDED', to: 'BOOKED' }),
    ).toBe(false);
    expect(
      isAllowedAppointmentTransition({ from: 'CANCELLED', to: 'CONFIRMED' }),
    ).toBe(false);
  });

  it('refuses skipping straight from booked to confirmed twice', () => {
    expect(
      isAllowedAppointmentTransition({ from: 'CONFIRMED', to: 'BOOKED' }),
    ).toBe(false);
  });

  it('treats an unchanged status as allowed', () => {
    expect(
      isAllowedAppointmentTransition({ from: 'ATTENDED', to: 'ATTENDED' }),
    ).toBe(true);
  });
});

describe('isCancellationWithoutReason', () => {
  it('flags a cancellation with no reason', () => {
    expect(
      isCancellationWithoutReason({ status: 'CANCELLED', cancellationReason: ' ' }),
    ).toBe(true);
  });

  it('accepts a cancellation with a reason', () => {
    expect(
      isCancellationWithoutReason({
        status: 'CANCELLED',
        cancellationReason: 'Patient rescheduled',
      }),
    ).toBe(false);
  });
});
