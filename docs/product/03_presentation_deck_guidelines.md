# PAEORA Pitch Presentation: Structure, Content, and Required Changes

**Purpose:** A clear, credible pitch for a hackathon, technical review, or early clinical / institutional discussion.  
**Recommended length:** 10–12 core slides for a 5–7 minute pitch, adjusted to the event's rules.  
**Status:** Deck blueprint. Exact slide-by-slide edits require the editable source deck.

## 1. The story the deck must tell

The audience should understand this sequence:

**Problem → Why current care has a gap → PAEORA solution → How it works → What is demonstrated → How safety is handled → How it can be validated → Why it can scale.**

Do not make the deck a catalogue of six features. Show how the modules create one connected patient-care workflow.

## 2. Recommended slide sequence

### Slide 1 — Title
**Title:** PAEORA  
**Subtitle:** A connected digital platform for neurological monitoring and rehabilitation support.

Include:
- Team and institution.
- Event name.
- One concise value proposition.
- The approved PAEORA logo.

Visual: clean hero composition showing a patient using a smartphone, with subtle visual cues for monitoring, rehabilitation, and care coordination.

### Slide 2 — The problem
Explain the between-visit gap:
- Symptoms and daily function vary.
- Patient information may be fragmented.
- Medication routines and rehabilitation records may be disconnected.
- Clinicians may not have a consistent view of daily experience.

Use a simple patient journey or fragmented-information diagram. Avoid unsupported prevalence or cost statistics unless sourced.

### Slide 3 — Why a connected approach is needed
Show the relationship between:
- Medication events.
- Symptom check-ins.
- Functional assessments.
- Rehabilitation activities.
- Clinician review.

Key message: each data point becomes more useful when interpreted in its timeline and context.

### Slide 4 — The PAEORA solution
Show the end-to-end workflow:

Patient onboarding → Personalized care plan → Daily check-in / medication → Assigned activity / assessment → Longitudinal record → Clinician review.

State that Parkinson's disease is the initial focus.

### Slide 5 — Six modules
Use a clear six-card grid. For every module show:
1. What the patient does.
2. What the phone captures.
3. What output is generated.
4. What the output is not allowed to claim.

Examples:
- Rhythm cueing: follows a chosen audio/haptic beat; records task completion, not treatment efficacy.
- Handwriting: traces a spiral or writes a prompt; extracts speed, pauses, stroke timing, and trajectory features, not a standalone diagnosis.
- Upper-limb assessment: performs guided tapping or hand movement; measures task-specific movement features, not clinical rigidity.
- Gait: completes a safe, approved walking protocol; records cadence or step variability only where validated and safe.
- Cognitive/non-motor: completes simple tasks and symptom diaries; provides trends, not a neuropsychological diagnosis.
- Guided rehabilitation: follows clinician-approved activities; records completion and tolerability, not autonomous exercise prescription.

### Slide 6 — Product experience
Show actual app screens:
- Home dashboard.
- Medication schedule and event history.
- Daily check-in.
- One assessment.
- One activity.
- Progress report.

Use real screenshots from the current build. If a screen is a mockup, label it “Concept UI” or “Prototype”.

### Slide 7 — Technical architecture
Show:
- Android app and local storage.
- Camera / touchscreen / IMU / audio / haptics.
- Signal processing and feature extraction.
- ML inference where implemented.
- Longitudinal event and record layer.
- Optional sync and clinician dashboard.

Clearly label implemented versus planned components. Do not list model names as deployed unless they have been integrated and benchmarked on the target device.

### Slide 8 — What is distinctive
Explain the connected workflow:
- Multi-modal functional observations.
- Medication and symptom context.
- Longitudinal history.
- Patient-caregiver-clinician workflow.
- Offline-tolerant design.

Avoid “first”, “only”, “revolutionary”, or competitor-superiority claims without evidence.

### Slide 9 — Safety, privacy, and accessibility
Show:
- Not a diagnostic or treatment-replacement tool.
- No autonomous medication changes.
- Clinician-approved activities and stop conditions.
- Consent-based caregiver sharing.
- Data minimization, encryption, and access controls.
- Seated alternatives and accessibility options.

### Slide 10 — Validation plan and measurable impact
Separate current evidence from planned evaluation.

Proposed evaluation dimensions:
- Task completion and usability.
- Repeatability of digital measurements.
- Agreement with appropriate reference assessments.
- Data completeness.
- Medication-event logging usability.
- Clinician usefulness of reports.
- Safety and adverse events.

Do not present targets as achieved results.

### Slide 11 — Business and deployment model
Briefly show:
- Patient app.
- Clinical SaaS.
- Research partnerships.
- Pilot → clinical collaboration → validation → deployment.

Keep pricing out unless the event specifically asks for a business model. If included, label it as a hypothesis.

### Slide 12 — Roadmap and close
Show:
- Now: reliable Parkinson's-focused prototype.
- Next: device testing and clinician-guided feasibility.
- Later: controlled pilot and clinical workflow.
- Future: condition-specific expansion after validation.

End with one memorable sentence:
**“PAEORA connects the moments between clinical visits into a clearer picture of everyday care.”**

## 3. Required corrections and additions

### Must correct
- Remove any suggestion that PAEORA cures Parkinson's or restores dopamine.
- Do not equate a sensor-derived score with a clinical diagnosis.
- Do not claim clinical validation from synthetic data or mathematical simulations.
- Do not claim that every module works for every neurological condition.
- Do not claim device-level NPU, touch sampling, camera, or sensor performance without measurement on the actual device.
- Do not claim regulatory compliance without legal and technical assessment.

### Must add
- A single end-to-end patient journey.
- Actual product screenshots or clearly labelled prototype screens.
- A system architecture diagram.
- A validation plan with defined measures.
- A safety and privacy slide.
- A clear distinction between implemented, prototype, planned, and future features.

### Improve
- Reduce long paragraphs to short statements.
- Use one key message per slide.
- Use diagrams instead of dense prose.
- Put references in a small readable footer on research/evidence slides.
- Ensure screenshots are legible when projected.
- Use consistent terminology across slides and demo.

## 4. Visual identity

Recommended direction:
- 16:9 widescreen.
- White or deep navy backgrounds with restrained brand colours.
- Use the selected PAEORA logo consistently.
- Use the brighter logo variant only if it remains legible on the chosen background.
- Use one clean sans-serif font family.
- Large titles, short body copy, high-contrast labels.
- Consistent icon style and spacing.
- Use real app screens wherever possible.

Do not mix unrelated palettes or use neon gradients, excessive glow, generic stock medical imagery, or decorative brain graphics on every slide.

## 5. Evidence and claim labels

Use a consistent status legend:

- **Implemented:** available and tested in the current build.
- **Prototype:** demonstrated but not fully validated or production-ready.
- **Designed:** specified but not implemented.
- **Future:** planned research or roadmap item.

Use the legend on architecture and feature slides. Never allow a concept mockup to look like a completed clinical product.

## 6. Suggested backup slides

Appendix slides can contain:
1. Detailed feature-to-sensor mapping.
2. Measurement definitions and limitations.
3. Condition applicability matrix.
4. Data flow and privacy architecture.
5. Validation protocol outline.
6. Technical device benchmark results.
7. References.

## 7. Final deck quality checklist

- [ ] The problem is clear within the first two slides.
- [ ] Parkinson's is clearly the initial focus.
- [ ] All six modules are explained without overclaiming.
- [ ] The product is presented as one connected workflow.
- [ ] Actual screens are used and labelled accurately.
- [ ] Implemented and proposed capabilities are distinguished.
- [ ] Device claims have test evidence.
- [ ] Clinical safety and privacy are addressed.
- [ ] Validation is presented as a plan unless already completed.
- [ ] Every statistic and external research claim has a source.
- [ ] The final slide has one clear takeaway and a specific ask.

**Note:** The current source presentation was not available for a fresh slide-by-slide audit when this document was prepared. This is the recommended target structure and correction checklist, not a claim that particular existing slides contain specific errors.
