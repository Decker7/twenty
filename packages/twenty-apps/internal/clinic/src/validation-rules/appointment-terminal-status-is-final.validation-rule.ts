import { defineValidationRule, ruleExpression } from 'twenty-sdk/define';

import { APPOINTMENT_UNIVERSAL_IDENTIFIER } from '../objects/appointment.object';

const { field, previous, or, not, eq, isIn } = ruleExpression;

export default defineValidationRule({
  universalIdentifier: 'b812d832-b7cd-4a9f-b357-b408046e87c6',
  objectUniversalIdentifier: APPOINTMENT_UNIVERSAL_IDENTIFIER,
  name: 'appointment-terminal-status-is-final',
  message:
    'An appointment already attended, no-show, or cancelled cannot change status.',
  expression: or(
    not(isIn(previous('status'), ['ATTENDED', 'NO_SHOW', 'CANCELLED'])),
    eq(field('status'), previous('status')),
  ),
});
