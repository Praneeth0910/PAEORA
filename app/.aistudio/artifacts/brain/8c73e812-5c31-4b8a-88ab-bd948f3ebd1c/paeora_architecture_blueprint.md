# PAEORA — Complete Android Application Architecture, UI/UX & Clinical Blueprint

**Primary Reference Baseline:** `https://github.com/Praneeth0910/PAEORA` (`docs/01`–`docs/10`, `docs/hackathon_research/paeora_01`–`03`)  
**Target Platform:** Android 17 (API Level 37) · Initial Target Device: `iQOO 16` (`SM8975`, OriginOS 7) with runtime capability fallback across Android devices  
**Regulatory Posture:** Non-diagnostic physiotherapy-adjunct & longitudinal self-tracking companion (CDSCO MDR 2017 / MDSW `CDSCO/MD/GD/MDSW/01/2026`, ICMR AI Ethics 2023, India DPDP Act 2023)

---

## 0. Repository Research Audit & Resolved Contradictions

Before locking the architecture, all existing PAEORA repository documents (`docs/01`–`docs/10`, `docs/hackathon_research/paeora_01`–`03`) were audited and reconciled:

1. **6-Module Platform vs. 3-Module Hackathon Cut (`paeora_03` vs. `README.md` / `docs/01–10`):**  
   `paeora_03_flaws_ux_mvp.md` originally proposed deferring Modules 2, 5, and 6 for a 30-hour sprint, whereas `README.md`, `docs/01–10`, and the Master Prompt define the complete **6-Module + Generic Medical Companion** platform. **Resolution:** Architect the full 6-module platform unified under a 5-destination navigation shell (`Home`, `Care`, `Activities`, `Reports`, `Profile`), while retaining `paeora_03`'s **<90-second 3-Tap Daily Loop**, **non-overwhelming progressive onboarding**, **1-tap low-friction GI/sleep entry + optional Health Connect**, and **strict clinical-safety gates**.
2. **Zero-Cloud Privacy Vault vs. Caregiver Sync (`docs/04`/`09` vs. Master Prompt §§11–12, 15):**  
   `docs/04` and `docs/09` mandate zero raw media persistence and local `SQLCipher` storage, while the Master Prompt requires offline-first sync and revocable caregiver sharing. **Resolution:** Enforce **Zero-Media-Persistence** strictly—raw `CameraX` `AHardwareBuffer` frames and `48 kHz` microphone PCM live exclusively in volatile RAM and are wiped within milliseconds of DSP/CV extraction. Only **patient-consented, end-to-end encrypted tabular biomarkers, adherence events, and reports** synchronize to the optional backend for caregiver access and encrypted backup.
3. **Hardware Omissions & TEE Constraints on iQOO 16 (`docs/03`/`09`):**  
   `iQOO 16` omits **Barometer (`Sensor.TYPE_PRESSURE`)** and **UWB (`UwbManager`)**; its **3D Ultrasonic Fingerprint** is TEE-sandboxed by `BiometricPrompt`; OriginOS 7 Camera HAL restricts auxiliary lenses/8K RAW. **Resolution:** Lock vision to `ID 0` (50 MP Main) & `ID 1` (32 MP Front) at fixed `30/60 fps`; use IMU sagittal pitch + step cadence instead of barometer; use optional BLE 6.0 `RangingManager` + IMU-PDR instead of UWB; confine Ultrasonic Fingerprint to `BIOMETRIC_STRONG` + `CryptoObject` vault unlock; route optional resting HR/HRV to Rear-Cam `ID 0` + LED Contact PPG.
4. **Cohort & Safety Generalization (`docs/08` vs. Master Prompt):**  
   Parkinson's Disease (PD) is primary; `MedicalProfile` optionally records clinician-entered cohort flags (`PD`, `ET`, `PSP/MSA/CBS`, `Post-Stroke`, `Cerebellar Ataxia`) and clinician-documented H&Y stage (never auto-diagnosed/auto-staged). Cohort flags drive deterministic safety locks (e.g., seated-only lock for H&Y IV–V, PSP, and MSA; eye-level UI for PSP vertical gaze palsy; touch-only fallback for Post-Stroke aphasia).
5. **Deterministic-Gate Dominance Over Generative AI (`docs/03`/`06`/`09`):**  
   No generative audio AI is used in Module 1 (deterministic C++20 WSOLA + `X+Z` linear-motor haptics only). In Module 2, `Gemma-4-E2B-it` (`LiteRT-LM` Int4) cannot override deterministic safety gates (`TYPE_LIGHT ≥ 50 lux`, Laplacian blur, `YOLO26n` floor-hazard, `Depth-Anything-V2-Small` ordinal clearance + user-confirmed support) and never diagnoses or modifies medication.

---

## Deliverable 1 — Product Requirements Document (PRD)

### 1.1 Product Objectives
- Create a calm, accessible, offline-first Android neurological companion implementing the continuous loop: **Observe → Assess → Understand → Personalize → Intervene → Track Progress**.
- Unify medication scheduling, daily symptom check-ins, appointments/records, caregiver consent sharing, and six evidence-grounded monitoring/rehabilitation modules.
- Preserve every session as an immutable, timestamped, algorithm-versioned longitudinal record distinguishing **patient-reported**, **directly measured sensor**, **algorithm-derived**, and **plain-language AI summary** data.

### 1.2 Target Users & Roles
| Role | Clinical & Technical Profile | Primary Capabilities |
|---|---|---|
| **Patient (Primary)** | Idiopathic PD (H&Y I–V) and Indian Early-Onset PD (ages 22–49, 40–45% of Indian PD); optional clinician-tagged ET, PSP/MSA/CBS, Post-Stroke, Ataxia | `<90 s` daily check-in & biomarker loop, medication confirmations, guided 6-module rehab/assessments, offline 5-language voice/touch UI (`EN/HI/KN/TE/TA`), consent management |
| **Caregiver (Consent-Scoped)** | Family member or home aide | View explicitly shared adherence & selected reports, receive missed-dose or safety-abort alerts, supervise Mode 5A/5B sessions when required |
| **Authorized Clinician (Optional Read/Note)** | Neurologist or Physiotherapist | Review longitudinal `ON`/`OFF`/Dyskinesia-stratified PDF/QR reports, configure safe assessment frequencies & rehab boundaries, attach clinician notes |

### 1.3 Core Use Cases
1. **UC-01 Morning Medication & `<90s` Check-in:** Patient wakes, receives notification, logs `Taken` (or `Skipped`/`Snooze`), taps `ON`/`OFF`/`DYSKINESIA`, completes 1 scheduled sensor session, and views baseline delta.
2. **UC-02 Adaptive Gait/Seated RAS Therapy (Module 1):** Patient launches WSOLA (`±15%` BPM) audio + `X+Z` linear-motor haptic cueing phase-locked to `200 Hz` IMU step/tap cadence.
3. **UC-03 Support-Gated Environment Rehab (Module 2):** 3-stage photometric + `YOLO26n` + `Depth-Anything-V2-Small` ordinal gate verifies hazard-free floor and near-reach wall/table support before unlocking standing reach tasks; otherwise enforces seated preset.
4. **UC-04 165 Hz Micrographia & Tremor Tracking (Module 3):** Patient traces an Archimedean spiral & 5-word sentence; `MotionEvent` history extracts mm-calibrated $J_{\text{norm}}$, pause ratio, $\beta_{\text{micro}}$, and `4–12 Hz` Welch PSD.
5. **UC-05 Seated Bradykinesia & Hypophonia Screening (Module 4):** Seated `MediaPipe Hands` measures thumb-index aperture $D_{\text{norm}}(t)$ decrement/halts (**active bradykinesia only**); volatile-RAM vowel `/a/` at `30 cm` extracts SPL dBFS, YIN $F_0$, jitter, shimmer, and HNR.
6. **UC-06 Guarded Gait, FOG & Wall-Adjacent Balance (Module 5):** Mode 5A (propped camera + wall reach/tilt `>12°` abort) or Mode 5B (pocket/waist `200–500 Hz` IMU Moore FI with ataxia guard + `>45°/s` abort); seated alternative mandatory for fall-risk/H&Y IV–V/PSP/MSA.
7. **UC-07 Cognitive Staircase & Non-Motor Diary (Module 6):** 2-up-1-down staircase cognitive tasks + 1-tap Rome IV/Bristol GI & sleep diary (+ optional Health Connect actigraphy & Rear-Cam `ID 0` Contact PPG).
8. **UC-08 Clinician-Ready Longitudinal Reporting:** Export offline encrypted PDF/QR stratified by medication `ON`/`OFF` state without making diagnostic claims.

### 1.4 Functional Requirements (FR)
- **FR-01–FR-04 (Onboarding & Profile):** Guided 8-screen setup; manual confirmation required for OCR prescriptions; clinician-entered H&Y/cohort only; gradual optional baseline assessments.
- **FR-05–FR-09 (Medication & Care):** Separate immutable `Prescription` versions, `MedicationSchedule`, and `MedicationEvent` logs; never alter dose, recommend replacements, or instruct doubling missed doses; distinguish notification delivery vs. user confirmation.
- **FR-10–FR-15 (Six Modules):** Standardized 10-step module lifecycle (Overview → Purpose → Safety → Readiness Check → Guided Activity → Acquisition → DSP/ML → Results → History → Save); mandatory safety gates and seated fallbacks.
- **FR-16–FR-20 (Reports, Caregiver & Privacy):** Daily/Weekly/Monthly/Module/Adherence/Clinician reports; granular revocable DPDP consent; `SQLCipher` + StrongBox; encrypted sync queue; 1-tap cryptographic erasure.

### 1.5 Non-Functional Requirements (NFR)
- **NFR-01 Accessibility:** `56–64 dp` touch targets, `≥16 dp` gutters, `350 ms` mistap debounce, 5s Undo bar, `≥7:1` WCAG AAA contrast, `≥20 sp` base typography, zero swipe/pinch/long-press dependencies, eye-level PSP layout, touch-only aphasia fallback.
- **NFR-02 Performance & Thermals:** CV `<35 ms/frame` (`≥28 FPS`), RAS sync jitter `<10 ms`, 3-Tier Thermal Governor via `PowerManager.getThermalHeadroom(10)` (`<0.85` / `0.85–0.95` / `≥0.95`), `0` `REASON_MEMORY_LIMITER` crashes, strict 1-active-ASR-language-in-RAM paging.
- **NFR-03 Offline-First:** 100% of core daily tracking, all 6 modules, `SQLCipher` storage, and PDF/QR export operate in airplane mode; sync resolves conflicts via version + monotonic timestamp without discarding records.
- **NFR-04 Zero Raw Media Persistence:** Zero raw video frames or raw voice PCM ever written to flash or transmitted to cloud.

### 1.6 Constraints & Out-of-Scope Capabilities
- **Out-of-Scope:** Autonomous PD diagnosis or H&Y staging; passive-stretch rigidity inference via camera; autonomous L-DOPA dose titration; unsupervised standing/walking tasks for H&Y IV–V/PSP/MSA; generative audio diffusion for RAS; PPG via Ultrasonic Fingerprint sensor; barometric stairs or UWB ranging on iQOO 16.

---

## Deliverable 2 — Information Architecture & 30-Screen Hierarchy

### 2.1 Primary Five-Destination Navigation Shell
Persistent bottom navigation bar (`64 dp` height, `≥56 dp` per item, icon + text label, no horizontal swipe):
1. **Home** — Patient Dashboard (`S08`), Quick Daily Check-in (`S12`), Medication Reminder Sheet (`S10`)
2. **Care** — Medication Schedule (`S09`), Medication History (`S11`), Appointments (`S25`), Medical Documents (`S26`)
3. **Activities** — Activities Overview (`S13`), Module 1 (`S14`), Module 2 (`S15`), Module 3 (`S16`), Module 4 (`S17`), Module 5 (`S18`), Module 6A (`S19`), Module 6B (`S20`)
4. **Reports** — Daily Report (`S21`), Weekly Report (`S22`), Monthly Report (`S23`), Module Historical Results (`S24`)
5. **Profile** — Patient Profile (`S28`), Caregiver Dashboard/Permissions (`S27`/`S06`), Notifications & Reminders (`S29`), Privacy & Settings (`S30`)

### 2.2 Pre-Home Onboarding Stack (Unauthenticated / First Launch)
`S01 Splash (Biometric/KeyStore Check)` → `S02 Welcome & Auth` → `S03 Patient Onboarding (Role + Demographics + Accessibility)` → `S04 Parkinson's Medical Profile` → `S05 Prescription Setup` → `S06 Caregiver Permissions` → `S07 Gradual Baseline Assessment` → `Personalized Daily Plan Confirmation` → `Home (S08)`.

*(Full 30-screen specifications with Purpose, Entry Point, Main Components, Hierarchy, Primary/Secondary Actions, Empty/Loading/Error states, Accessibility, and Post-Completion Destinations are codified in the Interactive Blueprint Studio and Section 6 below.)*

---

## Deliverable 3 — End-to-End Patient Journey (Onboarding to Daily & Periodic Care)

1. **First-Time Onboarding (Day 0):** Patient or caregiver opens PAEORA (`S01` → `S02`), chooses role (`Patient` / `Caregiver` / `Clinician Read-Only`), configures preferred name, language (`EN/HI/KN/TE/TA`), accessibility (`High Contrast`, `Voice Guidance`, `Reduced Motion`, `Left/Right Hand`), OriginOS 7 `Autostart`/`Unrestricted` battery guidance, and emergency contact (`S03`). Enters clinician-documented diagnosis date, neurologist, clinician-provided H&Y stage (optional), symptoms, and mobility aids (`S04`). Adds prescriptions manually or via camera OCR with **mandatory manual line-by-line confirmation** (`S05`). Optionally invites a caregiver with granular consent (`S06`). Completes 0–2 optional baseline modules (`S07`)—never forced to finish all 6—and receives a Personalized Daily Plan respecting clinician safety limits.
2. **Morning Routine (`<90s` Daily Loop):** Notification fires for morning dose (`S10`). Patient taps `Taken` (logged with exact timestamp; 5s Undo banner shown). On Home (`S08`), patient taps `ON` / `OFF` / `DYSKINESIA`, logs quick Sleep/Mood check-in (`S12`), and performs the single scheduled morning activity (e.g., 30s Module 3 Spiral).
3. **Afternoon Rehabilitation:** Scheduled Module 1 (WSOLA + `X+Z` Haptic RAS) or Module 2 (Support-Gated Seated/Standing Rehab). Deterministic safety gate runs automatically before any standing prompt.
4. **Evening Review:** Evening medication confirmation, optional 1-tap Bristol GI / fatigue check-in, and concise Daily Summary (`S21`).
5. **Weekly & Monthly Clinician Loop:** Weekly Summary (`S22`) highlights adherence, `ON`/`OFF`-stratified trends, and questions to discuss with the neurologist (never diagnosing cause), exporting a 1-page offline encrypted PDF/QR (`S23`/`S24`).

---

## Deliverable 4 — Six-Module Standardized 10-Step Clinical Workflow

Every clinical module follows the uniform **10-Stage Contract**:
`1. Overview → 2. Purpose & Limitations → 3. Safety Instructions → 4. Pre-Assessment Readiness Check → 5. Guided Activity → 6. Volatile-RAM Data Acquisition → 7. Deterministic DSP / Edge ML → 8. Plain-Language Results → 9. Historical Longitudinal Comparison → 10. Immutable SQLCipher Save`.

| Module | Sensors & Models | Extracted Biomarkers | Deterministic Safety & Clinical Guardrails |
|---|---|---|---|
| **1. Rhythmic Auditory Stimulation** | `AAudio` (`<5 ms`), `VibratorManager` (`X+Z` `PRIMITIVE_TICK`), `200 Hz` IMU step detector | Target vs. actual cadence (SPM), sync jitter (`<10 ms`), session duration, comfort rating | Deterministic WSOLA (`±15%` BPM), zero generative audio AI; no dopaminergic cure claims; seated tapping mode mandatory if fall-risk |
| **2. Environment-Aware Rehab** | `TYPE_LIGHT`, `CameraX` `ID 0`, `YOLO26n` (`w8a8` NPU), `Depth-Anything-V2-Small` (`INT8` NPU), `Gemma-4-E2B-it` (`LiteRT-LM` GPU) | Exercise ID, repetitions, range/completion quality, gate pass/fail telemetry | **Sequential 3-Gate AND-Lock** (`lux ≥ 50` & sharp → zero floor hazards → Near wall/table support + user confirm); `Gemma-4-E2B-it` schema-locked to clinician library; zero climbing/heavy doors/unsupported reach |
| **3. 165 Hz Handwriting & Micrographia** | `165 Hz` Touch `MotionEvent` + `getHistorySize()`, `DisplayMetrics` mm calibration | Tangential velocity (`mm/s`), $J_{\text{norm}}$, pause ratio (`v < 2.0 mm/s`), $\beta_{\text{micro}}$, Welch PSD (`4–6 Hz` PD vs `6–10 Hz` ET) | Distinguishes direct kinematic measures from spectral features; zero diagnostic labels |
| **4. Camera Motor & Voice Lab** | `CameraX` `ID 0/1` (`60 fps`), `MediaPipe Hands` (21 landmarks), `48 kHz` Multi-Mic (`Silero VAD`, `YIN`) | $D_{\text{norm}}(t)$ tap frequency, $\Delta A_{\%}$ decrement, halts; SPL dBFS (`30 cm`), $F_0$, Jitter, Shimmer, HNR | **Active voluntary bradykinesia only**—explicit UI notice that passive rigidity requires physical clinician exam; touch fallback for aphasia; zero raw video/audio saved |
| **5. Gait & Balance Monitoring** | **Mode 5A:** Propped `CameraX` + `MediaPipe Pose` + stationary IMU bump check. **Mode 5B:** Body-worn `200–500 Hz` IMU + `TYPE_PROXIMITY` | Trunk tilt $\theta_{\text{trunk}}$, `Moore FI` (`3–8 / 0.5–3 Hz` + $P_{\text{walk}}$ guard), `CC-PSI` sway, step cadence/variability | Auto-abort `<300 ms` on $\theta_{\text{trunk}} > 12^\circ$, wall-reach reflex, or $\|\omega\|_2 > 45^\circ/\text{s}$; mandatory caregiver/wall-adjacent check; hard seated lock for H&Y IV–V/PSP/MSA |
| **6. Cognitive & Non-Motor Care** | Touch/voice staircase, 1-tap Bristol/Rome IV UI, optional Health Connect sleep, optional `ID 0` Contact PPG | Staircase reaction time/accuracy, sleep TST/WASO, Bristol 1–7, resting HR/HRV RMSSD | Cognitive tasks labeled activity metrics (not formal neuropsych testing); wearable vs. self-reported sleep strictly tagged; zero camera constipation claims |

---

## Deliverable 5 — Home Dashboard Specification (`S08`)

1. **Section 1: Greeting & Daily Status** — Preferred name, localized date, contextual greeting, daily loop progress (`X of Y planned items`).
2. **Section 2: Next Medication Card** — Medication name, dosage, scheduled time, `Pending`/`Taken`/`Snoozed` status, oversized `64 dp` `"Mark Taken"` / `"More Options"` actions (`350 ms` debounce + 5s Undo).
3. **Section 3: Today's Care Plan Timeline** — Chronological timeline combining scheduled doses, `<90s` check-in, 1–2 assigned activities (never all 6 daily), and upcoming appointments.
4. **Section 4: Quick Health Indicators** — Four non-diagnostic metrics: Medication Adherence (7-day %), Activity Completion, Last Assessment Timestamp, Today's Check-in State (`ON` / `OFF` / `DYSKINESIA`). *(Never displays an invented overall disease-severity score.)*
5. **Section 5: Six-Module Activity Cards (3 Categories)** — Grouped under *Movement & Motor Monitoring* (Mod 3, 4, 5), *Rehabilitation* (Mod 1, 2), and *Cognitive & Non-Motor Care* (Mod 6), each showing purpose, last session, next scheduled slot, and `"Start"` / `"Results"`.
6. **Section 6: Progress Snapshot** — Recent session deltas vs. personal baseline (e.g., `+11% spiral amplitude vs. OFF baseline`) + link to Weekly Report (`S22`).
7. **Section 7: Support Strip** — Caregiver sync status, next neurologist/PT appointment, and explicit-confirmation Emergency Contact shortcut.

---

## Deliverable 6 — UI/UX Design System

- **Palette (Calm Clinical High-Contrast, 60-30-10):** Canvas `#F8FAFC` / Surface `#FFFFFF` (60/30), Ink Primary `#0F172A` (`>15:1` contrast), Ink Secondary `#475569` (`>7:1`), Primary Action Clinical Blue `#0F52BA`, Secondary Calm Teal `#0D9488`, Nominal Green `#15803D`, Caution Amber `#B45309`, Alert Crimson `#B91C1C` (always paired with text + icon, never hue-only). High-Contrast Outdoor Mode (`TYPE_LIGHT > 10,000 lux`) switches to `#FFFFFF` on `#000000` / `#000000` on `#FFFFFF`.
- **Typography:** `Plus Jakarta Sans` (Display/Headings, `22–28 sp`), `DM Sans` (Body/Labels, `≥20 sp` patient mode), `JetBrains Mono` (`tabular-nums` for dosages, timestamps, Hz/mm/dBFS metrics).
- **Motor Ergonomics:** `56–64 dp` min touch targets, `≥16 dp` gutters, zero pinch/swipe/slider/long-press requirements, discrete `±2` steppers, `350 ms` tremor debounce, 5s Undo snackbar, `<3 Hz` motion safety + `Reduced Motion` toggle, eye-level band option (PSP), touch-only aphasia mode.

---

## Deliverable 7 — Android Technical Architecture

- **Layers:** Presentation (`Compose + Material 3 + StateFlow ViewModels + Navigation Compose`) → Domain (`Deterministic Rules Engine + Use Cases + Clinical Safety Policies`) → Data (`Room + SQLCipher 4.6.1@aar + DataStore + Encrypted Sync Queue`) → Device (`CameraX + SensorManager + AAudio + VibratorManager + Health Connect + RangingManager`) → Native AI/DSP (`C++20 JNI DSP + MediaPipe + QNN Hexagon NPU + LiteRT-LM Adreno 850 + sherpa-onnx Oryon CPU`).
- **Compute & Memory Governance (Android 17 API 37 / iQOO 16):**
  - `PerformanceHintManager` + 3-Tier Thermal Governor (`getThermalHeadroom(10)` `<0.85` Tier 1, `0.85–0.95` Tier 2, `≥0.95` Tier 3 DSP-only).
  - `ApplicationExitInfo` inspection (`REASON_MEMORY_LIMITER = 17`) on cold boot; strict **1 active ASR language in RAM** (`Moonshine-Base` EN OR 1 `IndicConformer` language); `useLegacyPackaging = true` for `Safer Native DCL—C`.
  - Guided OriginOS 7 `Autostart` & `Unrestricted` battery setup + `WorkManager` + `AlarmManager` fallback without unverified exact-alarm promises.

---

## Deliverable 8 — Normalized Database Specification (34 Entities)

All 34 required entities are implemented in local **Room + SQLCipher (AES-256)** keyed by **Android KeyStore / StrongBox (`BiometricPrompt`)**, with append-only versioned history and explicit sync metadata (`sync_status`, `version`, `updated_at_utc`):
- **Identity & Consent (4):** `UserAccount`, `Patient`, `Caregiver`, `ConsentRecord`
- **Clinical Profile & Medication (6):** `MedicalProfile`, `DiagnosisRecord`, `Prescription` *(versioned immutable)*, `Medication`, `MedicationSchedule`, `MedicationEvent` *(append-only dose confirmation log)*
- **Daily Care & Records (3):** `DailyCheckIn`, `Appointment`, `MedicalDocument`
- **Core Assessment Framework (4):** `AssessmentDefinition` *(algorithm version & schema)*, `AssessmentSession` *(device, med state, quality, safety flags)*, `AssessmentMeasurement` *(source tag: `PATIENT_REPORTED` | `SENSOR_DIRECT` | `ALGORITHM_DERIVED` | `AI_SUMMARY`)*, `SensorDataReference` *(volatile-only or consented anonymized summary)*
- **Rehabilitation & 6 Modules (10):** `RehabilitationActivity`, `RehabilitationPlan`, `ActivityCompletion`, `RhythmSession`, `HandwritingSession`, `MotorAssessment`, `GaitAssessment`, `CognitiveAssessment`, `NonMotorSymptomEntry`, `SleepDiaryEntry`, `BowelMovementEntry` *(35 total including `BowelMovementEntry`)*
- **Reporting & Governance (6):** `WeeklyReport`, `MonthlyReport`, `ClinicianNote`, `NotificationEvent`, `DeviceInformation`, `SyncEvent`, `AuditLog`

**Retention & Encryption:** Raw camera/audio buffers have `0 ms` disk retention (RAM-only). Tabular biomarkers are retained encrypted locally until patient erasure; cloud sync stores only E2EE JSON payloads for consented scopes (`MEDICATION`, `REPORTS`, `APPOINTMENTS`).

---

## Deliverable 9 — Internal Module, JNI DSP, AI & Sync API Contracts

- **C++20 JNI DSP Interface (`PaeoraDspEngine`):**
  - `processHandwriting(coordsMm[], timestampsNs[]) -> HandwritingMetrics`
  - `processVocalVowel(pcm48k[], length) -> AcousticMetrics` (YIN $F_0$, Jitter, Shimmer, HNR, SPL dBFS)
  - `computeMooreFreezeIndex(accel200Hz[], gyro200Hz[]) -> GaitFogTelemetry`
  - `stepWsolaAudio(inPcm[], targetBpm, baseBpm) -> outPcm[]`
- **Deterministic Safety Gate Contract (`SafetyGateEvaluator`):** Returns `SafetyGateDecision(standingAllowed, fallbackReason, photometricPass, floorHazardClear, ordinalDepthTier, supportAnchorVerified, cohortLock)`.
- **Edge AI Inference Contract (`CoachingSynthesizer`):** Accepts `SafetyGateDecision` + clinician library IDs; returns strict JSON Schema validated `ExercisePrescription`; invalid JSON or `standingAllowed == false` triggers immediate deterministic seated fallback.
- **Offline Sync API (`/api/v1/sync/*`):** Mutual TLS + JWT + client-encrypted payload envelopes (`POST /sync/push`, `GET /sync/pull?since=cursor`, `POST /consent/revoke`, `POST /caregiver/invite`). Conflicts on append-only events (`MedicationEvent`, `AssessmentSession`) never overwrite—both timestamped records are preserved; mutable plans resolve via Last-Write-Wins with server-monotonic revision + audit trail.

---

## Deliverable 10 — Security, Privacy & Clinical Safety Specification

- **Regulatory & Privacy (DPDP Act 2023, ICMR 2023, CDSCO MDR 2017):** Itemized opt-in consent per data category; 1-tap complete data export (encrypted PDF/JSON) and cryptographic erasure; zero third-party telemetry/analytics SDKs; StrongBox KeyStore wrapping SQLCipher key.
- **Medication Safety Rules:** Read-only prescription instructions; never auto-modify dose, suggest alternatives, or advise doubling a missed dose; missed-dose modal explicitly directs patient to prescribed instructions or clinician; notification delivery timestamp stored separately from user `Taken` confirmation.
- **Clinical & Physical Safety Rules:** Explicit uncertainty flags on low-quality captures (`SNR < 12 dB`, `<50 lux`); immediate stop cue on dizziness, trunk tilt `>12°`, or `>45°/s` angular sway; zero diagnostic/staging output.

---

## Deliverable 11 — Phased Implementation Roadmap

- **Phase 1 — Foundation:** Project modules, Material 3 PD-accessible theme, `SQLCipher` + StrongBox, `BiometricPrompt`, 8-screen onboarding, OriginOS 7 background setup, Thermal/Memory governor.
- **Phase 2 — Generic Medical Features:** Versioned prescriptions, manual OCR confirmation UI, `MedicationSchedule` + `WorkManager`/`AlarmManager` reminders, `MedicationEvent` adherence, `<90s` Daily Check-in, Appointments & Documents.
- **Phase 3 — Clinical Module Framework:** 10-step module state machine, `AssessmentDefinition`/`Session`/`Measurement` storage, `sherpa-onnx` single-language manager, historical list views.
- **Phase 4 — Six Clinical Modules:** Module 3 (165 Hz spiral) → Module 4 (MediaPipe Hands + YIN vowel) → Module 1 (WSOLA + `X+Z` haptics) → Module 5 (Mode 5A/5B + auto-abort) → Module 2 (3-gate NPU + schema-locked `Gemma-4-E2B-it`) → Module 6 (2-up-1-down cognitive + Rome IV/Bristol + optional Health Connect & Contact PPG).
- **Phase 5 — Intelligence & Reporting:** Deterministic personalization within clinician bounds, `ON`/`OFF` baseline deltas, Daily/Weekly/Monthly views, offline encrypted PDF/QR clinician export.
- **Phase 6 — Reliability, Security & Hardware Verification:** Offline sync conflict suite, DPDP consent/erasure audit, 16-KPI bench verification on `iQOO 16` (`HackTracker`, `dumpsys meminfo`, `getThermalHeadroom(10)`), accessibility & tremor-jitter UI testing.

---

## Deliverable 12 — Acceptance Criteria & Verification Matrix

- **Foundation & Accessibility:** `≥92%` tap accuracy under synthetic `5 Hz` tremor perturbation on `64 dp` controls; `0` unencrypted PII bytes on disk; `0` `REASON_MEMORY_LIMITER` crashes across 20 module transitions; `≤1` ASR language pack in RAM (`<350 MB` speech RSS).
- **Medication Safety:** `100%` preservation of historical prescription versions on edit; `0` auto-marked `Taken` events on dismissed notifications; missed-dose prompt contains zero dosing arithmetic.
- **Module Technical & Clinical-Proxy Gates:**
  - Mod 1: WSOLA + `PRIMITIVE_TICK` sync jitter `<10 ms`; cadence entrainment error `≤ ±3%`; 30-min screen-off survival.
  - Mod 2: `100%` seated fallback on dark/blur/clutter/no-support frames and `H&Y IV–V`/`PSP`/`MSA` profiles; `≥95%` JSON schema compliance.
  - Mod 3: `≥12 dB` Welch PSD SNR (`4–12 Hz`); `≥85%` micrographia area-decay separation.
  - Mod 4: `r ≥ 0.75` finger-tap decrement correlation vs. frame ground truth; `CV < 8%` sustained `/a/` SPL at `30 cm`.
  - Mod 5: `<300 ms` Mode 5A/5B auto-abort on `>12°` tilt or `>45°/s` sway; `0` standing prompts for contraindicated cohorts.
  - Mod 6: Staircase convergence + optional Contact PPG `r ≥ 0.95` vs. reference oximeter/ECG + `≥7-night` Health Connect sleep baseline enforcement.
