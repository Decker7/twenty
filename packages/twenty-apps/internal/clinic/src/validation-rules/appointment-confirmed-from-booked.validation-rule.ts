import { defineValidationRule, ruleExpression } from 'twenty-sdk/define';

import { APPOINTMENT_UNIVERSAL_IDENTIFIER } from '../objects/appointment.object';

const { field, previous, or, notEq, eq } = ruleExpression;

export default defineValidationRule({
  universalIdentifier: '7ddeac98-93dc-4530-80e6-bd941124fa7d',
  objectUniversalIdentifier: APPOINTMENT_UNIVERSAL_IDENTIFIER,
  name: 'appointment-confirmed-from-booked',
  message: 'Only a booked appointment can be confirmed.',
  expression: or(notEq(field('status'), 'CONFIRMED'), eq(previous('status'), 'BOOKED')),
});
