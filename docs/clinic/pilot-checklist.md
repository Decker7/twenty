# Clinic pilot checklist — front desk

One branch, one owner. Tick each line in order; if a line fails, stop and note it rather than working around it.

## Before opening

- [ ] Sign in at the workspace URL with your own account.
- [ ] **Branches** shows this branch, marked active.
- [ ] **Branch assignments** lists you against this branch as Front desk.
- [ ] **Practitioners** lists today's clinicians.
- [ ] **Appointment calendar** opens on this week and shows today's column.

## Booking

- [ ] Find an existing patient by phone or national ID in **Patients**.
- [ ] Book them into a free slot with the right practitioner and branch.
- [ ] Check the appointment appears on the calendar and in **Appointments**.
- [ ] Reschedule it once; confirm the time changed and no second record appeared.

## Reminders

- [ ] An appointment inside 24 hours shows a **24h reminder sent** timestamp after the scan runs.
- [ ] An appointment inside 2 hours shows a **2h reminder sent** timestamp.
- [ ] **Messages** shows those sends as `SENT` with the patient's language.
- [ ] A patient with WhatsApp consent switched off shows `SKIPPED` with a reason, not silence.

## Attending and no-shows

- [ ] Mark an appointment **Attended**; a **Visit** appears once and the patient's last visit updates.
- [ ] Re-save the same appointment; confirm no second visit.
- [ ] Mark another appointment **No-show**; a follow-up task appears for this branch.
- [ ] Confirm the patient's no-show count went up by one.

## Recall

- [ ] **Recall board** opens, grouped by status.
- [ ] Record one attempt; the attempt count increments.
- [ ] Record a second attempt without a booking; the card moves to **Exhausted**.
- [ ] Book a recalled patient; the card leaves the open columns.

## Enquiries

- [ ] Submit the website form with a source; the enquiry appears at stage **Enquiry**.
- [ ] A response task with a one-hour target appears for this branch.
- [ ] Send the first WhatsApp; the patient's first-contacted time is filled in.

## End of day

- [ ] **Clinic overview** opens and shows today's enquiries, appointments, visits, no-shows, and open recalls.
- [ ] Every appointment from today has a status — none left as Booked.
- [ ] Any `FAILED` message or failed import row is written down for the branch manager.
- [ ] Sign out.

## If something goes wrong

- A reminder that never appears: check **Messages** for `SKIPPED` or `FAILED`, then tell the branch manager with the patient name and time.
- A patient who appears twice: do not merge by hand; note both records and the matching phone or national ID.
- An import row rejected: keep the PMS row number and the reason shown in the import result.
