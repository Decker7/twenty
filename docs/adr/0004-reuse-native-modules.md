# Reuse Twenty's native modules rather than rebuild them

The clinic app keeps its domain logic in code (consent gating, recall rules, transitions) but takes scheduling, documents, files, messaging, and forms from Twenty itself: workflow cron triggers instead of OS cron, the `public/whatsapp` provider pattern instead of a bespoke webhook, the document-generator example for PDFs, native FILES fields, and front components for the two staff surfaces.

The alternative — building each capability in the app — duplicates code that upstream already maintains, and every duplicate is a merge conflict on a fast-moving AGPL project. What we accept: the app now depends on platform behaviour we do not control, so a Twenty upgrade can change our integration points. The boundary is deliberate: **business rules stay ours, plumbing stays Twenty's.**
