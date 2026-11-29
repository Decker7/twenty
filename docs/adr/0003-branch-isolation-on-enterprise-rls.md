# Branch isolation depends on Twenty Enterprise RLS

Branch-scoped patient visibility is enforced with row-level permission predicates, which require a Twenty enterprise licence and the `RLS` entitlement. The alternative — object-level roles plus filtered views — leaves every patient readable by any authenticated user over the API and export, which is not defensible for patient data under PDPA.

We accept the licence dependency rather than forking the permission layer. The consequence to remember: without a valid enterprise key the clinic app installs and runs, but branch isolation silently degrades — the predicate service returns no rules and filtering simply does not happen. Licence validity is a deployment prerequisite, not a nice-to-have.

## Evaluation instance

This checkout runs the community edition with synthetic data only, to evaluate Twenty as a CRM. No enterprise key is present, so `RLS`, `CUSTOM_ROLES`, `VALIDATION_RULES`, and `AUDIT_LOGS` are all inert, and the instance is capped at 25 seats. Branch visibility is therefore a convenience filter over one shared pool, not an access control, and no real patient data may be entered. Isolation, custom roles, and audit logging stay out of scope until a licence exists.
