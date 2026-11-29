# One global patient identity across branches

A patient can visit any branch, so identity cannot be scoped to a branch. We keep one **Patient** record per person for the whole clinic, and scope by relationship instead: **Appointment**s and **Visit**s belong to a branch, and staff at a branch gain visibility of a patient once that branch has a **Visit** for them.

The alternative — one record per branch — buys simple isolation, but fragments recall (a patient lapses at branch A while still attending branch B), and merging duplicate identities later is expensive and error-prone. The cost we accept: branch visibility cannot be enforced by separating workspaces, so the permission model must handle record-level scoping.
