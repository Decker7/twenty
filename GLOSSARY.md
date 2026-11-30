# Clinic CRM

The patient-relationship layer for a multi-branch outpatient clinic: enquiries, appointments, visits, and recall. Clinical records and billing stay in the clinic's practice-management system.

## Language

**Branch**:
A physical clinic location belonging to the single legal entity that operates the clinic. Staff can be assigned to one or more; a **Patient** can visit any of them.
_Avoid_: Outlet, location, site, store

**Patient**:
A person receiving or enquiring about care, recorded once for the whole clinic regardless of which **Branch** they visit.
_Avoid_: Client, customer, contact, case

**Enquiry**:
The lifecycle stage of a **Patient** who has made contact but has no **Appointment** yet.
_Avoid_: Lead, prospect

**Appointment**:
A scheduled time for a **Patient** to see a **Practitioner** at a **Branch**, carrying exactly one status: booked, confirmed, attended, no-show, or cancelled.
_Avoid_: Booking, slot, reservation

**Visit**:
The recorded fact that a **Patient** attended a **Branch**, created when an **Appointment** is marked attended. A **Visit** is what grants that branch's staff visibility of the patient.
_Avoid_: Encounter, session

**No-show**:
An **Appointment** the patient neither attended nor cancelled, counted against the patient and routed to **Recall** after two.
_Avoid_: Missed appointment, DNA, no-attend

**Practitioner**:
A clinician who delivers care at a **Branch**, recorded whether or not they have a login (locums and visiting specialists included).
_Avoid_: Doctor, provider, clinician

**Recall**:
Outreach to a **Lapsed** patient inviting them back for a **Visit**.
_Avoid_: Reactivation, re-engagement, win-back

**Lapsed**:
A **Patient** with no **Visit** inside the clinic's recall window.
_Avoid_: Inactive, dormant, churned

**Service type**:
A kind of appointment (dental hygiene, GP consultation, aesthetics) that carries its own recall window, falling back to the branch window.
_Avoid_: Appointment type, visit type, category

**Waitlist entry**:
A patient's request for an earlier or alternative slot at a branch, tracked until they are offered one, booked, or they cancel.
_Avoid_: Queue item, backlog, standby

**Practice-management system (PMS)**:
The external system that owns clinical notes, treatment records, and billing. The CRM integrates with it and never duplicates its clinical content.
_Avoid_: Clinic software, EMR, EHR

**Consent**:
A **Patient**'s recorded permission to be contacted, held separately per channel.
_Avoid_: Opt-in, agreement, permission
