import { defineValidationRule, ruleExpression } from 'twenty-sdk/define';

import { APPOINTMENT_UNIVERSAL_IDENTIFIER } from '../objects/appointment.object';

const { field, previous, or, notEq, isIn } = ruleExpression;

export default defineValidationRule({
  universalIdentifier: '4ea6e6e3-e9b7-49ce-9d64-9ae9b9732997',
  objectUniversalIdentifier: APPOINTMENT_UNIVERSAL_IDENTIFIER,
  name: 'appointment-no-show-from-open',
  message: 'Only a booked or confirmed appointment can be marked no-show.',
  expression: or(
    notEq(field('status'), 'NO_SHOW'),
    isIn(previous('status'), ['BOOKED', 'CONFIRMED']),
  ),
});
