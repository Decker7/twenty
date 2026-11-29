import { defineValidationRule, ruleExpression } from 'twenty-sdk/define';

import { STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS } from 'twenty-sdk/define';

const { field, or, notEq } = ruleExpression;

export default defineValidationRule({
  universalIdentifier: 'f24af379-97d5-4477-a4d7-a104b08909ca',
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  name: 'enquiry-needs-source',
  message: 'An enquiry needs an enquiry source.',
  expression: or(
    notEq(field('lifecycleStage'), 'ENQUIRY'),
    notEq(field('enquirySource'), ''),
  ),
});
