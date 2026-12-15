# PAEORA

**Research and architecture for a proposed movement-disorder rehabilitation and self-tracking companion**

> **Project status:** Research, mathematical analyses, figures, and an implementation blueprint. There is currently **no Android application code**, working product, or PAEORA clinical validation in this repository. Hardware performance values for the proposed iQOO 16 target are estimates unless explicitly identified as published reference measurements.

PAEORA is intended as a **non-diagnostic physiotherapy adjunct and longitudinal self-tracking companion**. It is not a validated or approved medical device, diagnostic tool, substitute for professional care, or source of medication advice. The name is used as a project name; no expansion is specified.

## The problem

People with Parkinson's disease and other movement disorders may experience changing motor and non-motor symptoms, while brief clinic assessments do not capture every day-to-day fluctuation. Many digital tools also assume precise touch input, reliable connectivity, and English-language interaction. Movement and balance exercises can carry risk when they are not appropriately constrained.

The research explores whether an accessible, offline-first phone companion could help users record symptom context, complete short guided checks, and review changes over time, while keeping exercise suggestions subordinate to deterministic safety rules and clinician guidance. This is a proposed direction, not a demonstrated clinical benefit.

## Proposed user workflow

1. **Check in:** Optionally record `ON`, `OFF`, or `DYSKINESIA` as symptom/medication-state context. These are labels, not medication instructions.
2. **Choose a short check:** Complete an appropriate touch, voice, seated movement, or (only if safety conditions allow) supported activity.
3. **Review a non-diagnostic summary:** Compare recorded measures with the user's own past entries and optionally add a non-motor check-in.
4. **Discuss trends with a clinician:** Any future export would be for discussion, not diagnosis or treatment decisions.

The source UX proposal targets a daily interaction under 90 seconds; that target has not been tested with users.

## Proposed modules

The six modules are architectural proposals, not implemented features. Applicability and safety differ by condition; see the [cross-condition compendium](docs/08_cross_condition_clinical_compendium.md).

| Module | Research concept | Important boundary |
|---|---|---|
| **1. Adaptive rhythmic cueing** | Audio and optional haptic rhythmic auditory stimulation (RAS), with tempo informed by observed cadence. | A cueing concept, not a prescribed gait treatment. |
| **2. Support-gated rehabilitation** | Environmental checks and support verification before any proposed standing activity; seated fallback otherwise. | Computer vision cannot guarantee a safe environment. Any future system must fail closed and be clinically evaluated. |
| **3. Handwriting and tremor checks** | Touchscreen spirals or writing tasks to derive kinematic measures and tremor-frequency features. | Self-tracking signals are not a diagnosis or disease stage. |
| **4. Seated movement and voice checks** | Voluntary finger-tapping measures and optional sustained-vowel acoustic features. | Measures active movement and voice only; does not claim to measure passive rigidity. Voice input must have a non-voice alternative. |
| **5. Gait, freezing, and balance research** | Separate concepts for body-worn IMU gait analysis and propped-camera observation of supported balance. | The phone cannot occupy both positions simultaneously. Standing/balance activity is high risk and must remain guarded. |
| **6. Cognitive and non-motor tracking** | Brief cognitive tasks, optional bowel/sleep check-ins, and optional biosensing research. | These are contextual self-reports or research signals, not diagnostic tests. Optional data collection would require explicit consent. |

The research discusses five cohorts: Parkinson's disease (PD), essential tremor (ET), atypical parkinsonism (including PSP/MSA/CBS), post-stroke rehabilitation, and cerebellar ataxia. This does **not** mean all modules are appropriate for all cohorts.

### Medication and care scope

The currently specified check-in is limited to recording `ON`, `OFF`, and `DYSKINESIA` context. It does not specify or implement medication prescriptions, dose schedules, refill reminders, adherence alerts, caregiver notifications, or clinician messaging. Those broader care-management features are **out of scope for the documented design** unless separately specified and reviewed; PAEORA must not recommend or change medication.

## Proposed system and safety boundaries

The research proposes an offline-first system that separates deterministic signal processing and safety checks from optional on-device AI. A generative model must never override a safety lock. If any future gate is uncertain or fails, the proposed behavior is to withhold standing activity and offer a seated alternative.

```mermaid
flowchart TD
    U[User chooses a check-in or activity] --> C[Consent and cohort-aware eligibility]
    C --> S[Phone sensors: touch, audio, camera, IMU]
    S --> D[Deterministic signal processing]
    D --> G{Activity safety gates pass?}
    G -->|No or uncertain| F[Do not unlock standing activity; offer seated alternative]
    G -->|Yes, where applicable| A[Optional constrained on-device adaptation]
    A --> R[User reviews non-diagnostic result]
    F --> R
    R --> V[Locally stored longitudinal record, if consented]
    V --> H[Optional clinician discussion or export]
```

The figure below is a **proposed architecture**, not a running application:

![Proposed six-layer PAEORA architecture](research_proofs/fig10_six_module_system_architecture.png)

The source architecture also proposes a privacy vault and volatile-memory processing for raw media. These are design requirements only: no app, data store, consent flow, encryption implementation, or privacy audit exists yet. The proposal is not a claim of regulatory compliance.

## Target device and evidence status

The research uses the iQOO 16 as a target-device concept. Device configurations, regional availability, Android APIs, OEM behavior, supported sensors, and AI runtime compatibility must be confirmed on actual production hardware before implementation. Published results from other devices are reference benchmarks, not PAEORA measurements.

| Area | Research proposal | What is and is not established |
|---|---|---|
| Phone platform | iQOO 16 / Snapdragon 8 Elite Extreme Gen 6, Android 17 / OriginOS 7 | Specs and regional configurations are documented in the research; target-device behavior has not been verified here. |
| Sensors | Camera, touch, IMU, microphones, light, haptics, and optional health/GNSS inputs | Sensor availability, sampling rates, permissions, and OEM restrictions require runtime/device verification. |
| On-device models | Vision, speech, and language models with proposed NPU/GPU/CPU delegation | Model roles and reference benchmarks are researched. Inference latency, memory, thermals, and compatibility on the target phone are estimates, not measured PAEORA performance. |
| Safety | Photometric, hazard, support, cohort, and runtime checks before proposed standing activities | Conceptual gates and mathematical analyses do not establish real-world safety or acceptable clinical risk. |
| Clinical evidence | Literature on rehabilitation, biomarkers, and related technologies | The evidence is from external studies with different populations, interventions, and outcomes; it is not evidence that PAEORA works. |

### Evidence labels used in the repository

- **Established clinical evidence / preliminary research:** Findings reported by external studies; applicability to PAEORA remains to be tested.
- **Technical benchmark:** A published benchmark or technical specification, often on hardware other than the proposed device.
- **Engineering estimate:** A projection or design target requiring measurement.
- **Mathematical proof / simulation:** An analytical derivation or synthetic example; not a clinical trial or device validation.
- **Implemented:** At present, this applies to research documents, figure-generation scripts, and numerical proof verification—not to an application.

For example, the forest plot below compiles published study outcomes; its effect sizes are **not PAEORA results**.

![Published study effect sizes, not PAEORA outcomes](research_proofs/fig1_clinical_effect_sizes_forest.png)

The support-gate and memory figures likewise show proposed logic and analytical estimates, not tested safety or measured device performance:

![Proposed support-gating and thermal safety concept](research_proofs/fig8_safety_support_gate_decision_tree.png)

![Analytical memory and bandwidth estimates](research_proofs/fig14_memory_bandwidth_roofline_and_ram_budget.png)

## Current status and verification

**Completed in this repository**

- Clinical, UX, hardware, software-architecture, and implementation-plan research.
- Six-module and five-cohort conceptual specifications.
- Figure-generation scripts and 16 research/analysis figures.
- A numerical verification script for six mathematical proof sets.

**Not completed**

- Android app, backend, user interface, or production data handling.
- Hardware-in-the-loop tests on an iQOO 16.
- Usability studies, prospective clinical evaluation, or regulatory review.
- Verification of the proposed safety gates in real environments.

To rerun the numerical proof checks, use PowerShell from the repository root:

```powershell
Push-Location .\research_proofs
uv run --with numpy --with matplotlib --with scipy python -B verify_proofs.py
Pop-Location
```

To regenerate all figures, run the four `generate_*.py` scripts in the same folder using the dependencies shown in [the figure guide](research_proofs/statistical_data_and_visual_guide.md). These scripts reproduce research visualizations; they do not build or test an application.

## Implementation roadmap

This is a proposed sequencing of work, synthesized from the repository's five-stage blueprint. No phase is represented as completed application work; dates and delivery commitments are intentionally omitted.

1. **Scope and clinical governance:** Confirm intended use, eligible users, contraindications, clinical oversight, and outcome measures.
2. **Requirements and risk analysis:** Convert the research into testable requirements, hazard analysis, privacy requirements, and regulatory review.
3. **Device and sensor feasibility:** Verify target-phone hardware, APIs, permissions, sensor quality, OEM limits, and runtime support.
4. **Accessible shell and consent:** Prototype accessible interaction, language choices, consent, data controls, and non-voice alternatives.
5. **Local data and security:** Implement and independently test data minimization, encryption, key management, deletion, and raw-media handling.
6. **Low-risk measurement prototypes:** Build and bench-test touch, seated movement, voice, and signal-processing components individually.
7. **Cueing and gait research:** Validate audio/haptic timing and body-worn IMU measurements before any user-facing intervention.
8. **Safety-gated activities:** Evaluate environmental checks, supported balance, abort behavior, and fallback with clinical and safety experts; do not unlock standing tasks based on unvalidated computer vision.
9. **Optional non-motor and integrations:** Assess the value, consent, interoperability, and risks of sleep, GI, PPG, GNSS, and clinician-facing exports.
10. **Usability and clinical evaluation:** Conduct staged accessibility, technical, safety, and prospective clinical studies before making product or clinical claims.

## UI concept placeholders

There are no app screenshots or implemented screens in the repository. The following are **design placeholders**, not existing UI:

- **Home / check-in:** large `ON`, `OFF`, and `DYSKINESIA` context options; consent and undo states.
- **Guided check:** one task at a time, large controls, clear stop action, and touch-only path.
- **Safety check:** explicit eligibility and support checks; a clear seated alternative when a check fails or is unavailable.
- **Progress:** plain-language personal trends with uncertainty and non-diagnostic wording.
- **Settings and data:** language, accessibility, optional integrations, consent, export, and deletion controls.

The detailed UX proposal is in [04 — UX, Safety & Regulatory Framework](docs/04_ux_safety_and_regulatory_framework.md).

## Repository guide

### Core research

- [01 — Ideation and Problem Discovery](docs/01_ideation_and_problem_discovery.md)
- [02 — Clinical and Scientific Evidence](docs/02_clinical_and_scientific_evidence.md)
- [03 — Hardware, Sensors and AI Architecture](docs/03_hardware_sensors_and_ai_architecture.md)
- [04 — UX, Safety and Regulatory Framework](docs/04_ux_safety_and_regulatory_framework.md)
- [05 — Phased Implementation Plan](docs/05_phased_implementation_plan.md)
- [06 — DSP and Algorithm Specifications](docs/06_technical_dsp_and_algorithm_specifications.md)
- [07 — Literature Bibliography](docs/07_comprehensive_literature_bibliography.md)
- [08 — Cross-Condition Clinical Compendium](docs/08_cross_condition_clinical_compendium.md)
- [09 — Hardware, OS and AI Runtime Whitepaper](docs/09_hardware_os_ai_runtime_whitepaper.md)
- [10 — Mathematical and Statistical Proofs](docs/10_mathematical_and_statistical_proofs.md)
- [Scope review and source gaps](docs/readme_scope_review.md)

### Supporting dossiers and research artifacts

- [PAEORA hackathon research](docs/hackathon_research/)
- [iQOO Builders Cup hackathon dossiers](docs/hackathon_details/)
- [Figure data, interpretation, and reproduction guide](research_proofs/statistical_data_and_visual_guide.md)
- [Proof verification script](research_proofs/verify_proofs.py)
- Figure generators: [core](research_proofs/generate_core_figures.py), [extended](research_proofs/generate_extended_figures.py), [deep research](research_proofs/generate_deep_research_figures.py), and [bibliography](research_proofs/generate_bibliography_figure.py)

The hackathon dossiers are source material, not proof of a PAEORA prototype. In particular, the winning-demo dossier documents a separate selected STEM-education solution and must not be presented as a PAEORA demo.

## Safety and use notice

This repository is for research and planning. It does not provide medical advice, and its content should not be used to diagnose, stage, or treat a condition; make clinical decisions; change medication; or decide whether a person can safely stand or exercise. The proposed self-tracking measures are not validated for clinical monitoring. Any future implementation would require appropriate clinical, usability, privacy, security, and regulatory review before use with patients.
