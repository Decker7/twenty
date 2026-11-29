import { defineValidationRule, ruleExpression } from 'twenty-sdk/define';

import { APPOINTMENT_UNIVERSAL_IDENTIFIER } from '../objects/appointment.object';

const { field, or, notEq } = ruleExpression;

export default defineValidationRule({
  universalIdentifier: '04911c44-47b4-4582-959c-dfe26d77d617',
  objectUniversalIdentifier: APPOINTMENT_UNIVERSAL_IDENTIFIER,
  name: 'appointment-cancellation-needs-reason',
  message: 'A cancelled appointment needs a cancellation reason.',
  expression: or(
    notEq(field('status'), 'CANCELLED'),
    notEq(field('cancellationReason'), ''),
  ),
});
