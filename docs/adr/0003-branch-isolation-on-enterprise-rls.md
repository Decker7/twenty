# Branch isolation depends on Twenty Enterprise RLS

Branch-scoped patient visibility is enforced with row-level permission predicates, which require a Twenty enterprise licence and the `RLS` entitlement. The alternative — object-level roles plus filtered views — leaves every patient readable by any authenticated user over the API and export, which is not defensible for patient data under PDPA.

We accept the licence dependency rather than forking the permission layer. The consequence to remember: without a valid enterprise key the clinic app installs and runs, but branch isolation silently degrades, so licence validity is a deployment prerequisite, not a nice-to-have.
