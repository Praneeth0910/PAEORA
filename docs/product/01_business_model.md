# PAEORA Business Model and Commercial Strategy

**Version:** 1.0  
**Status:** Strategic hypothesis; pricing and demand require validation.

## 1. Executive summary

PAEORA is intended to become a connected neurological care-support platform, beginning with Parkinson's disease. It brings together:

- A patient-facing mobile experience for medication schedules, symptom check-ins, guided activities, and functional self-assessments.
- A clinician-facing workflow for reviewing longitudinal records and patient-reported progress.
- A governed research workflow for consent-based studies and structured data collection.

The core commercial proposition is not six isolated app features. It is a consistent, longitudinal view of a person's care activities and functional observations, shared with the appropriate care team when the patient consents.

## 2. The problem PAEORA addresses

Neurological care is longitudinal. A clinic visit is only a snapshot, while symptoms, medication routines, fatigue, sleep, mobility, and daily functioning can vary between visits.

Potential gaps to validate with patients, caregivers, neurologists, and rehabilitation professionals:

1. Information about symptoms and daily functioning may be scattered across memory, paper notes, messages, and separate apps.
2. Clinicians may have limited structured information about what happens between appointments.
3. Medication reminders and adherence records may not be connected to symptom timelines.
4. Home rehabilitation may lack continuity, clear activity history, or a simple way to share progress.
5. Research teams may need structured, consented longitudinal data collection.

PAEORA should test whether it can reduce these information gaps without increasing patient burden.

## 3. Product pillars

### 3.1 PAEORA Patient

A free-to-start mobile app for patients and, with explicit permission, caregivers.

Potential capabilities:
- Patient profile and care preferences.
- Medication schedule, reminders, and adherence event history.
- Daily symptom and non-motor check-ins.
- Personalized, clinician-approved activities.
- Smartphone-based functional assessments.
- Appointments, care notes, and document organization.
- Progress summaries that can be shared with a clinician.

Essential safety and care-record functionality should not be withheld behind a paid tier.

### 3.2 PAEORA Clinical

A subscription workflow for clinics, neurologists, and rehabilitation teams.

Potential capabilities:
- Patient roster and consent status.
- Longitudinal symptom, activity, and medication event timelines.
- Review of functional assessment trends.
- Patient-submitted notes and reports.
- Follow-up planning and clinician-assigned activities.
- Exportable summaries for clinical review.

The dashboard should support clinician workflow; it must not automatically diagnose, prescribe, or change treatment.

### 3.3 PAEORA Research

A governed research workspace for universities, hospitals, and research partners.

Potential capabilities:
- Study and participant workflow management.
- Consent tracking and withdrawal handling.
- Protocol-based assessments and follow-up schedules.
- De-identified or appropriately pseudonymized exports.
- Data dictionaries, provenance, and quality flags.
- Audit trails and controlled access.

Research access must be governed by ethics approval where required, informed consent, applicable law, and institutional agreements. Do not sell identifiable patient data.

## 4. Customer and stakeholder map

| Stakeholder | Need | PAEORA value |
|---|---|---|
| Patient | Easier daily care organization and meaningful progress records | Reminders, check-ins, activities, understandable history |
| Caregiver | Support without guessing or overstepping | Permission-based shared care tasks and alerts |
| Neurologist | Better context between visits | Structured longitudinal summaries |
| Rehabilitation professional | Activity continuity and functional tracking | Assigned activities and completion history |
| Clinic / hospital | Standardized follow-up workflows | Clinic dashboard and patient management |
| Research institution | Consistent longitudinal study data | Consent-governed study workflows |

## 5. Revenue model

The recommended starting model is **B2B2C + SaaS + research partnerships**.

### Primary revenue: clinic SaaS

Illustrative pricing hypotheses for customer discovery—not validated market prices:

| Tier | Illustrative monthly price | Intended customer |
|---|---:|---|
| Starter | ₹2,999–₹4,999 per clinic | Small clinic / solo practice |
| Growth | ₹7,999–₹12,999 per clinic | Growing neurology or rehabilitation practice |
| Enterprise | Custom | Hospital groups and multi-site providers |

Possible pricing variables:
- Number of active patients.
- Number of clinician seats.
- Storage and reporting requirements.
- Integrations and support level.
- Research or multi-site capabilities.

Validate willingness to pay through interviews and pilots before publishing prices.

### Patient freemium

| Tier | Illustrative price | Possible scope |
|---|---:|---|
| Basic | Free | Essential reminders, check-ins, care records, basic activities |
| Plus | ₹199–₹299/month | Advanced trends, additional reports, expanded personalization |
| Family | ₹399–₹599/month | Multiple caregiver permissions and family coordination |

These are hypotheses only. Do not put essential medication safety, emergency information, or basic patient access behind a paywall.

### Additional revenue opportunities

- Rehabilitation-centre subscriptions.
- Research institution study-management contracts.
- Hospital / HIS / telehealth integrations.
- Custom enterprise deployment and support.

Avoid monetization based on identifiable health data, targeted health advertising, or undisclosed data sharing.

## 6. Why clinics may pay

A clinic subscription is viable only if PAEORA creates measurable workflow value. Potential value hypotheses:

- More structured information available before a follow-up.
- Less time spent reconstructing symptom history from memory.
- Easier tracking of assigned home activities.
- More consistent follow-up documentation.
- Better visibility into patient engagement and missing data.

These must be measured in pilots. Do not claim reduced clinician workload or improved outcomes before evidence exists.

## 7. Competitive positioning

Position PAEORA as a **connected care and longitudinal monitoring workflow**, rather than claiming to be the first or only Parkinson's app.

Differentiate through:
- Combining medication events, patient check-ins, functional assessments, and rehabilitation records.
- A patient-to-clinician workflow with consent and clear roles.
- Offline-tolerant mobile workflows.
- Condition- and function-specific configuration.
- A research pathway with transparent data provenance.

A competitor review should compare actual products on features, evidence, availability, pricing, and target users. Avoid unsupported statements such as “no existing solution does this.”

## 8. Go-to-market

### Phase 1 — Problem discovery
- Interview patients, caregivers, neurologists, and physiotherapists.
- Map existing medication and rehabilitation workflows.
- Identify the highest-burden problems.
- Validate usability, language, accessibility, and smartphone access.

### Phase 2 — Prototype
- Build a reliable patient app flow.
- Demonstrate a small number of well-defined assessments.
- Build medication event tracking and a clinician-readable report.
- Test on real target devices.

### Phase 3 — Clinical collaboration
- Establish a clinical advisory relationship.
- Agree on assessment protocols and safety exclusions.
- Obtain ethics and institutional approvals where needed.
- Define outcome measures before collecting pilot data.

### Phase 4 — Small pilot
- Run a limited, supervised feasibility and usability pilot.
- Measure adherence to app tasks, completion rates, usability, data quality, and agreement with appropriate reference assessments.
- Report limitations and adverse events transparently.

### Phase 5 — Commercial deployment
- Convert validated clinic workflows into a paid clinic product.
- Maintain a free essential patient tier.
- Add integrations only when customer demand and governance justify them.

## 9. Market expansion

Start with Parkinson's disease. Expand only after condition-specific clinical review and validation.

Potential future segments are described in `02_expanded_neurological_conditions.md`. Each condition needs its own module applicability, contraindications, assessment protocols, and validation evidence.

## 10. Key business metrics

### Product
- Weekly active patients.
- Assessment completion and abandonment rates.
- Medication reminder interaction and confirmed-dose logging rates.
- Care-plan activity completion.
- Patient and caregiver retention.

### Clinical workflow
- Percentage of patients with usable longitudinal records.
- Clinician report review rate.
- Time required to review a report.
- Missing-data rate.
- Clinician satisfaction and workflow fit.

### Commercial
- Clinics piloting.
- Pilot-to-paid conversion.
- Monthly recurring revenue.
- Clinic retention and expansion.
- Cost to onboard and support a clinic.

### Safety and trust
- Consent coverage.
- Access-control incidents.
- Data export / deletion request completion.
- Incorrect or confusing safety messages.
- Adverse events associated with activities.

## 11. Critical assumptions to validate

1. Patients and caregivers will consistently use a smartphone-based care companion.
2. Clinicians find the generated summaries useful and not burdensome.
3. The six modules provide enough value to justify setup and maintenance.
4. Clinics will pay for a workflow that fits existing practice.
5. Functional measurements are reliable enough for their intended use.
6. The product can operate safely across different devices and abilities.

## 12. Strategic recommendation

Build PAEORA around the **longitudinal patient record and clinician workflow**. The six modules should generate structured events that contribute to this record. This creates a coherent product rather than a bundle of disconnected demos.

Do not prioritize monetization before clinical workflow validation, privacy design, and repeatable patient value.
