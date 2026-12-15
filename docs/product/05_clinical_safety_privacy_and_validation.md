# PAEORA Clinical Safety, Privacy, and Validation Principles

**Status:** Product requirements for responsible development; not a legal opinion or regulatory determination.

## 1. Intended role

PAEORA is a digital care-support and monitoring platform. It may help patients organize care, record symptoms and medication events, complete clinician-approved activities, and share longitudinal information with care teams.

It must not be represented as:
- A cure for Parkinson's or another neurological condition.
- A dopamine-restoration or dopamine-level measurement tool.
- A replacement for a neurologist, physiotherapist, or prescribed treatment.
- A diagnostic system unless a specific intended use has been properly validated and authorized.
- A tool that independently changes medication or prescribes rehabilitation.

## 2. Medication safety

Required behaviours:
- Store medication instructions from a user-entered or clinician-provided prescription.
- Keep prescription history and effective dates.
- Support reminder, taken, skipped, and snoozed events.
- Record timestamps and source of each event.
- Distinguish “reminder dismissed” from “dose confirmed taken”.
- Support refill reminders without changing the prescribed schedule.
- Allow caregiver support only with permission and clear roles.

Prohibited behaviours:
- Recommend a new dose.
- Recommend doubling a missed dose.
- Change medication timing or dosage autonomously.
- Interpret symptom changes as a reason to alter treatment.

When a user is unsure what to do about a missed dose, direct them to the prescription instructions or their clinician.

## 3. Rehabilitation and assessment safety

- Activities must be clinician-approved or drawn from a reviewed protocol appropriate to the user's profile.
- Do not generate unrestricted exercises from a generative AI model.
- Screen for relevant limitations and provide stop instructions.
- Provide seated alternatives where appropriate.
- Avoid unsupervised balance challenges and fall-risk activities.
- Avoid excessive repetition or fatigue-inducing tasks.
- Let the user stop at any time.
- Record discomfort or task interruption where appropriate.
- Do not infer clinical rigidity from voluntary camera movement.
- Do not interpret a single digital score as a diagnosis or disease stage.

## 4. Measurement boundaries

| Digital observation | Possible output | Must not be claimed without validation |
|---|---|---|
| Handwriting / drawing | Timing, pauses, trajectory, speed, variability | Parkinson's diagnosis or severity |
| Finger tapping | Task timing, rate, amplitude proxies, variability | Clinical rigidity or definitive bradykinesia diagnosis |
| Camera-based hand movement | Task-specific movement features | Full neurological examination |
| Gait recording | Cadence / step-related features under a defined protocol | Fall prediction or diagnosis without validation |
| Cognitive tasks | Task completion and performance trends | Formal neuropsychological diagnosis |
| Rhythm activity | Cue-following and activity completion | Disease modification or treatment efficacy |

## 5. Privacy and data governance

Minimum requirements:
- Collect only data necessary for defined product functions.
- Explain what is collected and why.
- Obtain meaningful consent for collection and sharing.
- Separate patient, caregiver, clinician, and researcher permissions.
- Encrypt sensitive data in transit and at rest.
- Use secure authentication and role-based access.
- Maintain audit logs for sensitive access and changes.
- Provide clear retention, export, correction, and deletion processes.
- Protect backups and sync flows.
- Use synthetic data for demos and development.
- Never place identifiable patient data in public repositories, analytics logs, or issue trackers.

Caregiver access must be revocable and limited to the permissions granted by the patient or an authorized representative.

Research data use requires appropriate consent, ethics review where applicable, governance, and agreements. De-identification reduces risk but does not guarantee anonymity.

## 6. AI and automation boundaries

Use deterministic logic for:
- Medication schedules and reminder timing.
- Permission checks.
- Safety gates.
- Activity eligibility.
- Data validation and event recording.

Use signal processing / ML for:
- Extracting task-specific features.
- Detecting task completion where validated.
- Summarizing patterns with uncertainty and data-quality flags.

Use generative AI only for bounded tasks such as:
- Plain-language summaries of already-recorded data.
- Drafting questions for a clinical appointment.
- Explaining app workflows.

Generative AI must not:
- Diagnose a condition.
- Prescribe or modify treatment.
- Invent measurements or missing records.
- Convert weak correlations into causal conclusions.
- Hide uncertainty or missing data.

All summaries should identify the time window, missing data, and whether information is patient-reported or sensor-derived.

## 7. Validation framework

Separate four evidence levels:

1. **Technical feasibility:** Can the app capture and process the signal?
2. **Measurement reliability:** Does it produce repeatable measurements under defined conditions?
3. **Clinical validity:** Does the measurement relate appropriately to a recognized clinical construct or reference measure?
4. **Clinical utility:** Does using it improve a meaningful workflow or outcome?

Evidence at one level does not prove the next.

### Suggested evaluation workstreams

| Workstream | Example evaluation |
|---|---|
| Usability | Task success, completion time, usability questionnaire, accessibility review |
| Reliability | Test-retest consistency under controlled protocol |
| Measurement validity | Comparison with an appropriate reference assessment |
| Data quality | Missingness, sensor failure, environmental sensitivity |
| Clinical workflow | Clinician review time, report usefulness, follow-up relevance |
| Safety | Task interruptions, discomfort, falls or near-falls, confusing guidance |
| Privacy | Permission testing, access audit, data export/deletion verification |
| Device performance | Latency, memory, thermals, battery, sensor availability |

Use a pre-specified protocol and appropriate statistical analysis. Report sample size, participant characteristics, limitations, and uncertainty.

## 8. Device verification

Do not assume a phone's advertised display refresh rate equals touch sampling rate.

Verify on each target device:
- Android API and sensor availability.
- MotionEvent timestamp behaviour.
- Accelerometer and gyroscope sampling and dropouts.
- Camera frame rate and exposure behaviour.
- Microphone capture quality and permissions.
- Haptic actuator behaviour.
- On-device model latency and memory.
- CPU / GPU / NPU delegate compatibility.
- Thermal throttling and battery impact.
- Offline behaviour and sync recovery.

A proposed model or hardware acceleration path is not “integrated” until tested on the actual device.

## 9. Regulatory and legal caution

Medical-device classification and obligations depend on intended use, claims, functionality, jurisdiction, and deployment context. Do not claim compliance with Indian or international medical-device, health-data, or AI regulations without a qualified legal/regulatory assessment.

Before any clinical deployment:
- Obtain appropriate institutional and clinical review.
- Determine whether ethics approval is required.
- Review applicable data-protection and medical-device requirements.
- Define incident reporting and escalation.
- Document intended use and limitations.

## 10. Required user-facing safety language

Suggested concise wording:

“PAEORA helps you record health information and complete selected care activities. It does not diagnose a medical condition or replace advice from your healthcare professional. Do not change or stop prescribed medication based on app information. Follow your clinician's instructions.”

Adapt this with legal and clinical review before release.
