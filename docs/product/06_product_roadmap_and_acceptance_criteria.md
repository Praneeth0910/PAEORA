# PAEORA Product Roadmap and Acceptance Criteria

**Purpose:** Turn the product vision into staged, testable delivery.  
**Principle:** Represent all six modules in the architecture, but implement and validate them in phases.

## 1. Product principles

1. Parkinson's disease is the initial focus.
2. The six modules feed one longitudinal patient record.
3. Daily plans are personalized; users are not expected to complete every module every day.
4. Clinician-approved activities take priority over AI-generated suggestions.
5. Offline-first behaviour is important for core patient workflows.
6. The product must distinguish patient-reported data from sensor-derived observations.
7. Every feature must have an explicit status: Implemented, Prototype, Designed, or Future.

## 2. Suggested application navigation

Five primary destinations:

1. **Home:** today's plan, next medication, check-in, assigned activity, recent progress.
2. **Care:** medication, symptom records, appointments, documents, caregiver permissions.
3. **Activities:** six modules, assigned tasks, activity history.
4. **Reports:** longitudinal trends, assessment history, shareable summaries.
5. **Profile:** personal preferences, accessibility, consent, privacy, device and account settings.

Navigation should be tested with older adults and users with motor, visual, and cognitive accessibility needs.

## 3. Six module requirements

### Module 1 — Rhythmic auditory stimulation
- Select a clinician-approved rhythm or preset.
- Support audio and haptic cueing where available.
- Provide volume and accessibility controls.
- Record activity completion and user feedback.
- Do not claim disease modification.

### Module 2 — Guided, environment-aware rehabilitation
- Present only reviewed, approved activities.
- Provide clear setup, safety, and stop instructions.
- Use object/environment recognition only as a bounded assistive feature.
- Never allow an LLM to invent unsupervised exercises.
- Provide seated alternatives and clinician restrictions.

### Module 3 — Digital handwriting and drawing
- Guided spiral, line, shape, or writing tasks.
- Capture stroke timing and trajectory features where technically available.
- Record task conditions and device details.
- Support repeatability and data-quality flags.
- Do not output a diagnosis.

### Module 4 — Camera-based upper-limb / hand assessment
- Guided finger tapping and hand opening/closing.
- Define camera placement, lighting, distance, and task duration.
- Capture only the movement features supported by the implementation.
- Include permission and privacy explanation.
- Do not infer clinical rigidity from video.

### Module 5 — Gait and balance
- Use safe, protocol-defined tasks only.
- Screen for suitability and provide seated alternatives.
- Avoid unsupervised balance challenges.
- Capture only verified sensor/video features.
- Do not present fall-risk predictions without validation.

### Module 6 — Cognitive and non-motor monitoring
- Provide short, accessible tasks and patient-reported check-ins.
- Record language and task conditions.
- Track fatigue, sleep, mood, and other selected symptoms only with clear consent.
- Avoid presenting app tasks as formal neuropsychological testing.

## 4. Core platform requirements

### Patient and caregiver
- Onboarding and profile.
- Consent and sharing permissions.
- Caregiver invitation and revocation.
- Accessibility and language preferences.
- Emergency contacts and care information.

### Medication
- Prescription schedule and version history.
- Reminder scheduling.
- Taken / skipped / snoozed event logging.
- Missed-event history.
- Refill reminders.
- No autonomous dose changes.

### Symptom and care records
- Daily check-ins.
- Symptom history and notes.
- Appointments and documents.
- Patient-reported versus sensor-derived labels.
- Clear timestamps and data provenance.

### Longitudinal event engine
Represent important actions as structured events, for example:
- Medication reminder delivered.
- Medication event confirmed by patient.
- Symptom check-in submitted.
- Assessment started / completed / interrupted.
- Activity assigned / completed.
- Report generated / shared.
- Consent granted / changed / withdrawn.

Each event should include a timestamp, user/source, relevant protocol version, data quality, and permission context.

### Reports
- Daily, weekly, and monthly summaries where useful.
- Clear time window and missing-data indicators.
- No unsupported disease severity or diagnosis.
- Share/export only with permission.
- Keep patient-reported and sensor-derived information distinct.

## 5. Suggested implementation phases

### Phase 0 — Research and product foundation
- Define intended use and non-goals.
- Confirm patient and clinician needs.
- Review safety and privacy.
- Finalize data model and event vocabulary.
- Define target-device test plan.

**Exit criteria:** reviewed product requirements, data model, safety requirements, and prototype scope.

### Phase 1 — Reliable patient-care foundation
- Onboarding and profile.
- Medication schedule and event logging.
- Daily check-in.
- Care records and appointments.
- Local storage and basic reports.

**Exit criteria:** core workflows work offline, events persist correctly, reminder states are unambiguous, and tests cover critical flows.

### Phase 2 — First functional assessments
Prioritize the most feasible, safest, and most useful tasks, such as:
- Digital handwriting / drawing.
- Seated finger-tapping or hand movement.

**Exit criteria:** capture protocol documented, device behaviour tested, features reproducible enough for a feasibility study, and results labelled as non-diagnostic.

### Phase 3 — Rehabilitation and cueing
- Rhythm cueing.
- Clinician-assigned activity library.
- Completion and tolerability records.
- Safety gates and stop controls.

**Exit criteria:** reviewed activity protocols, safety checks, and usable completion history.

### Phase 4 — Gait and broader sensor workflows
- Safe gait protocol.
- Sensor verification.
- Accessibility and mobility alternatives.

**Exit criteria:** device-specific performance and safety verified before pilot use.

### Phase 5 — Clinician workflow and pilot
- Clinician dashboard.
- Consent-based sharing.
- Report review.
- Pilot protocol and governance.

**Exit criteria:** institutional approval where required, clinician workflow review, security testing, and pre-specified evaluation plan.

### Phase 6 — Condition-specific expansion
- Add condition configuration.
- Conduct condition-specific research.
- Validate modules and protocols independently.

**Exit criteria:** condition-specific clinical review and evidence; no automatic expansion based on software reuse alone.

## 6. Suggested technical architecture

A practical Android-first stack to evaluate:
- Kotlin and Jetpack Compose.
- Material 3.
- MVVM or unidirectional data flow.
- Coroutines and Flow.
- Room for local structured data.
- DataStore for preferences.
- WorkManager for deferrable background work.
- CameraX for camera workflows.
- Android sensor APIs for IMU access.
- Media3 or platform audio APIs for cueing.
- ONNX Runtime / LiteRT only where the selected model and device support are verified.
- Secure transport and appropriately protected backend storage.

Use a modular architecture. Keep medication logic, consent, and safety gates deterministic and testable. Do not make core care records dependent on an online AI service.

## 7. Acceptance criteria for a credible demo

### Functional
- [ ] App launches reliably on the demo device.
- [ ] User can complete onboarding with fictional data.
- [ ] Medication schedule appears correctly.
- [ ] Reminder event states are distinguishable.
- [ ] Daily check-in can be submitted and retrieved.
- [ ] At least one assessment can be completed end-to-end.
- [ ] Result is stored with timestamp and task context.
- [ ] A history/report view shows the event.
- [ ] App does not crash during the scripted walkthrough.

### Safety and privacy
- [ ] No real patient data appears in the demo.
- [ ] No diagnosis or dose recommendation is generated.
- [ ] Activity instructions include appropriate safety guidance.
- [ ] Camera/microphone permissions are requested transparently.
- [ ] Caregiver sharing is not enabled without permission.
- [ ] Demo credentials and personal notifications are hidden.

### Evidence and communication
- [ ] Every feature is labelled by implementation status.
- [ ] Sensor and AI claims match the actual code.
- [ ] Proposed features are not shown as live functionality.
- [ ] Clinical limitations are visible in the deck and demo.
- [ ] All external evidence claims have references.

## 8. Definition of done for a feature

A feature is not complete merely because a screen exists. It should have:
1. Defined user and intended use.
2. Documented workflow and edge cases.
3. Data model and provenance.
4. Permission and privacy behaviour.
5. Accessibility review.
6. Unit and integration tests.
7. Device verification where hardware is involved.
8. Clear failure and offline behaviour.
9. User-facing limitations.
10. Documentation and implementation status.

## 9. Immediate priorities

1. Make the patient-care foundation reliable.
2. Implement and demonstrate one or two functional assessments end-to-end.
3. Connect every interaction to the longitudinal event record.
4. Build a clear report view.
5. Verify device sensor behaviour on the actual target phone.
6. Prepare a demo using synthetic data.
7. Seek clinical feedback before making clinical-performance claims.

The strongest early PAEORA demonstration is a complete, reliable patient journey—not six partially working feature screens.
