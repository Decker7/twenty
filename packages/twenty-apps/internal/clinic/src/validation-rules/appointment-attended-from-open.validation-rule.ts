import { defineValidationRule, ruleExpression } from 'twenty-sdk/define';

import { APPOINTMENT_UNIVERSAL_IDENTIFIER } from '../objects/appointment.object';

const { field, previous, or, notEq, isIn } = ruleExpression;

export default defineValidationRule({
  universalIdentifier: '4c883456-eefe-4884-8355-0e562c1d2deb',
  objectUniversalIdentifier: APPOINTMENT_UNIVERSAL_IDENTIFIER,
  name: 'appointment-attended-from-open',
  message: 'Only a booked or confirmed appointment can be marked attended.',
  expression: or(
    notEq(field('status'), 'ATTENDED'),
    isIn(previous('status'), ['BOOKED', 'CONFIRMED']),
  ),
});
