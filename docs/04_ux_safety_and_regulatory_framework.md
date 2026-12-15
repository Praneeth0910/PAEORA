# 04 — PD-Accessible UX, Support-Gated Safety & Regulatory Framework

**Epistemic Tagging Legend:** `[Established Clinical Evidence]` · `[Preliminary Research]` · `[Technical Benchmark]` · `[Engineering Estimate]` · `[Regulatory Framework]`

---

## 1. Tremor-Tolerant, Multilingual UX Specification

People living with Parkinson's disease (PD), Essential Tremor (ET), Atypical Parkinsonism, Post-Stroke hemiparesis, or Cerebellar Ataxia manage resting/kinetic tremor (4–12 Hz), bradykinesia, dysmetria, visual fatigue, and `ON`/`OFF` motor fluctuations `[Established Clinical Evidence]`. NEUROSYNC replaces consumer-app micro-controls with a deterministic motor-accessible interface:

### 1.1 Ergonomic & Motor-Accessibility Standards (`[Engineering Estimate]` / `[Established Clinical Evidence]`)
- **Oversized Touch Targets & Dead-Zone Isolation:** Minimum **56–64 dp** interactive touch targets separated by **≥16 dp non-clickable gutters** to prevent accidental adjacent-button triggers under 4–12 Hz hand tremor or cerebellar dysmetria.
- **Zero Error-Prone Gestures:** Strictly zero tiny range sliders, pinch-to-zoom, swipe-to-delete, edge-drag gestures, or mandatory long-presses. All numeric inputs (e.g., RAS BPM adjustment) use discrete `±2 BPM` / `±5%` step buttons.
- **Mistap Filtering & Recovery:** `350 ms` touch-debounce filter rejecting tremor double-taps, paired with a persistent **5-second high-contrast "Undo"** banner after every logged medication state, Bristol Stool entry, or session abort.
- **Visual & Ambient Adaptation:** Minimum **7:1 WCAG AAA** foreground-to-background luminance contrast, **≥20 sp** sans-serif typography, zero rapid flashing (`<3 Hz` strict limit), and automatic outdoor high-contrast switching driven by `Sensor.TYPE_LIGHT` (`>10,000 lux` daylight threshold).
- **Atypical & Post-Stroke UI Adaptations (Cross-Reference [08 — Cross-Condition Clinical Compendium](./08_cross_condition_clinical_compendium.md)):**
  - **PSP Vertical Gaze Palsy Rule:** Zero downward gaze prompts or floor-level target overlays; all visual cues and instructions sit at **eye-level upper-screen bands**.
  - **Post-Stroke Aphasia Fallback:** Every voice-prompted screen carries parallel **touch-only icon + large pill confirmation** so expressive/receptive aphasia never blocks rehabilitation.

### 1.2 Daily Low-Burden Patient Loop (`<90 Seconds Total`)
1. **Tap 1 (`~5 s`) — Medication Context:** Three full-width pill buttons: **`ON` (Moving Well)** | **`OFF` (Stiff / Slow)** | **`DYSKINESIA` (Extra Movement)**. *(Optional condition-adapted tag: `PRE-DOSE` / `POST-DOSE` or MSA pre-standing dizziness check.)*
2. **Tap 2 (`45–60 s`) — Guided Sensor Session:** Daily adaptive rotation across **Mod 3** (165 Hz spiral/micrographia), **Mod 4** (seated finger-tap + sustained `/a/` voice), **Mod 1** (WSOLA music + `X+Z` haptic RAS walk/seated tap), or **Mod 2** (support-gated / seated rehab).
3. **Tap 3 (`~10 s`) — Plain-Language Baseline Delta & 1-Tap Non-Motor Log:** Non-diagnostic self-tracking delta (*"Spiral amplitude +11% vs. Tuesday OFF"*) + optional 1-tap Bristol Stool Type (1–7 icon) / sleep quality check-in.

### 1.3 Offline 5-Language Voice-First Command Taxonomy (`[Technical Benchmark]`)
Because unconstrained open-ended ASR degrades substantially under hypokinetic dysarthria (`DOI: 10.21437/Interspeech.2024-1969`), NEUROSYNC executes a **closed-vocabulary finite-state command grammar** gated by `Silero VAD` (`~2 MB`) over `Moonshine-Base` (`EN`, `61.5M` params, `3.23%` Clean / `8.18%` Other WER per `arXiv:2410.15608`) and single-active-language `IndicConformer` (`HI` / `KN` / `TE` / `TA`) + `Piper VITS` TTS feedback:

| Canonical Intent | English (EN) | Hindi (HI) | Kannada (KN) | Telugu (TE) | Tamil (TA) | Deterministic Action |
|---|---|---|---|---|---|---|
| `START_RAS` | `"Start beat"` / `"Start walk"` | `"बीट शुरू करो"` (*Beet shuru karo*) | `"ಬೀಟ್ ಶುರು ಮಾಡು"` (*Beat shuru maadu*) | `"బీట్ మొదలుపెట్టు"` (*Beet modalupettu*) | `"பீட் தொடங்கு"` (*Beat thodangu*) | Launches WSOLA + `X+Z` haptic RAS at baseline cadence |
| `STOP_ABORT` | `"Stop"` / `"Pause"` | `"रुको"` (*Ruko*) / `"बंद करो"` | `"ನಿಲ್ಲಿಸು"` (*Nillisu*) | `"ఆపు"` (*Aapu*) | `"நிறுத்து"` (*Niruththu*) | Immediate `<50 ms` stop of audio/RAS/standing task |
| `LOG_ON` | `"Log ON"` / `"Moving well"` | `"ऑन दर्ज करो"` (*ON darj karo*) | `"ಆನ್ ದಾಖಲಿಸು"` (*ON daakhalisu*) | `"ఆన్ నమోదు చేయి"` (*ON namodu cheyi*) | `"ஆன் பதிவு செய்"` (*ON pathivu sei*) | Logs `ON` medication timestamp + 5s Undo |
| `LOG_OFF` | `"Log OFF"` / `"Stiff"` | `"ऑफ दर्ज करो"` (*OFF darj karo*) | `"ಆಫ್ ದಾಖಲಿಸು"` (*OFF daakhalisu*) | `"ಆಫ್ నమోదు చేయి"` / `"ఆఫ్ నమోదు"` (*OFF namodu cheyi*) | `"ஆஃப் பதிவு செய்"` (*OFF pathivu sei*) | Logs `OFF` state + switches Mod 2/5 to cautious preset |
| `LOG_DYSKINESIA` | `"Extra movement"` | `"ज़्यादा हरकत"` (*Zyada harkat*) | `"ಹೆಚ್ಚುವರಿ ಚಲನೆ"` (*Hechchuvari chalane*) | `"అదనపు కదలిక"` (*Adanapu kadalika*) | `"அதிக அசைவு"` (*Athiga asaivu*) | Tags dyskinesia state; suppresses aggressive tempo push |
| `UNDO_LAST` | `"Undo"` | `"वापस लो"` (*Waapas lo*) | `"ರದ್ದು ಮಾಡು"` (*Raddu maadu*) | `"వెనక్కి తీయి"` (*Venakki theeyi*) | `"தவிர்த்துவிடு"` (*Thavirththuvidu*) | Reverts last database write within 5-second window |

---

## 2. Support-Gated Standing & Balance Safety Architecture

Given PD's `~60%` annual fall prevalence (`Allen et al., 2013, PMID: 23533953`) and `3.13×` hip fracture Hazard Ratio (`Yan et al., 2018, PMID: 29767373`) `[Established Clinical Evidence]`, **standing tasks are locked by default** and never rely on uncalibrated monocular depth alone.

### 2.1 Module 2 Sequential Pre-Scan Gate & Deterministic-Gate Dominance Invariant
Before any non-seated upper/lower-limb rehabilitation task unlocks, **three deterministic/vision gates** must pass sequentially:
1. **Gate 1 — Photometric & Blur Gate (`TYPE_LIGHT` + Frame Quality):** Rejects standing unlock if ambient illuminance $E_v < 50\text{ lux}$, saturated glare pixels $>15\%$, or Laplacian focus variance $\text{Var}(\nabla^2 I) < \tau_{\text{blur}}$.
2. **Gate 2 — Floor-Hazard Detection (`YOLO26n`, `w8a8` Hexagon NPU):** Scans the lower 45% floor-plane ROI for cords, loose rugs, clutter, pets, or sharp/hot objects. Any floor hazard immediately asserts `STANDING_LOCK = TRUE`.
3. **Gate 3 — Ordinal Clearance & Support Verification (`Depth-Anything-V2-Small`, INT8 NPU):** Because monocular depth predicts relative inverse depth $d_{\text{rel}}(u, v)$ rather than metric meters, NEUROSYNC evaluates **3 ordinal proximity tiers** (`Near / Arm's Reach`, `Mid / Clear Path`, `Far`). Standing tasks unlock **only if** (a) floor ROI shows `Mid/Far` clear path, (b) `YOLO26n` + ordinal `Near` tier confirms a sturdy wall, heavy table, or chair back within arm's reach, AND (c) the user/caregiver confirms support readiness (plus MSA orthostatic dizziness check = clear).

```mermaid
stateDiagram-v2
    [*] --> CohortCheck: Session Requested
    CohortCheck --> SeatedOnlyLock: H&Y IV-V OR Recurrent Faller OR PSP/MSA Standing Lock OR MSA Orthostatic (+)
    CohortCheck --> Gate1_Photometric: Eligible for Support Scan
    Gate1_Photometric --> SeatedOnlyFallback: Lux < 50 OR Glare > 15% OR Blur
    Gate1_Photometric --> Gate2_FloorHazard: Photometric PASS
    Gate2_FloorHazard --> SeatedOnlyFallback: YOLO26n Floor Hazard Detected
    Gate2_FloorHazard --> Gate3_SupportOrdinal: Floor Clear
    Gate3_SupportOrdinal --> SeatedOnlyFallback: No Near Wall/Table/Chair Support OR User Unconfirmed
    Gate3_SupportOrdinal --> StandingUnlocked: All 3 Gates PASS
    StandingUnlocked --> GemmaSessionPlan: Deterministic Standing Mask = TRUE
    SeatedOnlyLock --> GemmaSessionPlan: Deterministic Standing Mask = FALSE
    SeatedOnlyFallback --> GemmaSessionPlan: Deterministic Standing Mask = FALSE
    GemmaSessionPlan --> ActiveExercise: Schema Validated & Mask Enforced
    GemmaSessionPlan --> DeterministicSeatedPreset: JSON Parse/Schema Failure
    StandingUnlocked --> SeatedRecoveryAbort: Wobble / Tilt > 12° / Wall-Reach Reflex
```

> **Hard Invariant — Deterministic-Gate Dominance Over `Gemma-4-E2B-it`:**  
> `Gemma-4-E2B-it` (Int4 `.litertlm` on Adreno 850 GPU) acts strictly as a **constrained session-adaptation formatter** receiving the deterministic `standing_allowed` boolean from Gates 1–3. Its schema-locked JSON output:  
> 1. **Can NEVER override** a deterministic `standing_allowed = false` lock from Photometric, `YOLO26n`, `Depth-Anything-V2-Small`, H&Y IV–V, or PSP/MSA safety rules.  
> 2. **Can NEVER emit** diagnostic statements, disease staging claims, or dopaminergic/medication dosage advice (blocked by schema enum constraints + post-generation lexical filter).  
> 3. **Fails closed deterministically:** Any JSON parse error, out-of-range parameter, thermal tier `>=0.95` preemption, or `standing_allowed` mismatch triggers immediate fallback to a pre-validated **Seated-Only Safe Preset**.

#### Canonical Safety-Gated Session Plan JSON Contract
```json
{
  "schema_version": "1.0.0",
  "deterministic_gates": {
    "photometric_pass": true,
    "floor_hazard_clear": true,
    "ordinal_support_near": true,
    "cohort_standing_eligible": true,
    "standing_allowed": true
  },
  "llm_adaptation": {
    "posture_mode": "SUPPORTED_STANDING",
    "selected_preset_id": "REACH_SUPPORTED_WALL_L1",
    "target_duration_sec": 45,
    "cue_modality": "AUDIO_HAPTIC_SYNC",
    "non_diagnostic_summary": "Steady arm reach near wall support at comfortable pace."
  },
  "runtime_enforcement": {
    "override_blocked": true,
    "fallback_preset_on_error": "SEATED_UPPER_LIMB_REACH_L1"
  }
}
```

### 2.2 Module 5 Physical Sensor-Topology Split (`Mode 5A` vs. `Mode 5B`)
Because a single smartphone cannot simultaneously view the full body from 1.5–2 m away *and* measure waist/sternum linear acceleration directly on the torso, Module 5 enforces a strict dual-mode physical split:

| Mode | Physical Placement | Active Sensors & Sampling | Primary Algorithms & Safety Auto-Abort |
|---|---|---|---|
| **Mode 5A — Stationary Propped-Camera Wall-Adjacent Balance** | Phone propped stably on a shelf/tripod **1.5–2.0 m** in front of the patient; patient stands **within arm's reach of a wall or sturdy table** (caregiver recommended for H&Y III). | **Primary:** Front/Rear Camera (`MediaPipe Pose`, `30/60 fps`).<br>**Integrity Check:** Internal phone IMU acts strictly as a **stationary/bump detector** (pausing test if tripod/phone slips). *(Optional BLE wearable IMU fusion only if paired.)* | Tracks shoulder midpoint, hip midpoint, and bilateral wrists. **Immediate Auto-Abort** if trunk tilt $\theta_{\text{trunk}} > 12^\circ$ from vertical OR rapid lateral wrist extension (`wall-reach` reflex) occurs. Plays calm audio/haptic stop cue, logs stability event, and locks to seated recovery. |
| **Mode 5B — Body-Worn IMU Gait, FOG & Sway** | Phone worn securely on body (hip/waist holster, sternum pouch, or tight front trouser pocket) during walking or quiet stance. | **Primary:** `200–500 Hz` internal 6-axis IMU (`TYPE_ACCELEROMETER`, `TYPE_GYROSCOPE_UNCALIBRATED`).<br>**Guard:** `TYPE_PROXIMITY` confirms pocket/body occlusion and pauses camera CV to save power/thermals. | Computes **Moore's Freeze Index** (`3–8 Hz / 0.5–3 Hz` power ratio + locomotor drop gate, `Moore et al., 2008, PMID: 17928063`; `Capecci et al., 2016, PMID: 27567449`) for closed-loop haptic/audio FOG rescue, and `CC-PSI` ML/AP/rotational sway (`Ozinga et al., 2017, PMID: 28527232`). **Immediate Auto-Abort** during standing sway if $\|\boldsymbol{\omega}\|_2 > 45^\circ/\text{s}$ sustained $>250\text{ ms}$. |

![NEUROSYNC Safety Architecture: Support-Gated Rehab & Android 17 Thermal Governance](../research_proofs/fig8_safety_support_gate_decision_tree.png)

---

## 3. Indian Regulatory, Bioethics & Data Privacy Compliance (`[Regulatory Framework]`)

NEUROSYNC is engineered for strict compliance with India's tripartite digital health governance landscape:

| Regulatory / Ethical Instrument | Statutory Scope & Clinical Risk Boundary | NEUROSYNC Architectural Compliance |
|---|---|---|
| **CDSCO Medical Devices Rules (MDR), 2017 & MDSW Guidance (`CDSCO/MD/GD/MDSW/01/2026`)**<br>Portals: [cdsco.gov.in](https://cdsco.gov.in) · [cdscomdonline.gov.in](https://cdscomdonline.gov.in) · [nsws.gov.in](https://www.nsws.gov.in) | Under the Drugs and Cosmetics Act, standalone Software as a Medical Device (SaMD / MDSW) intended for diagnosis, screening, monitoring, or treatment of neurological disorders falls into **Risk Classes A, B, C, or D** (classifying PD diagnostic/therapeutic decision tools as **Class B/C**), requiring **ISO 13485** Quality Management System, **IEC 62304** software lifecycle traceability, **ISO 14971** risk management, Device Master File (DMF) registration via SUGAM/NSWS, and clinical validation. | **Strict Non-Diagnostic Regulatory Posture:** NEUROSYNC is explicitly positioned and labeled as a *"Non-diagnostic physiotherapy-adjunct & longitudinal self-tracking companion — never for diagnosis, staging, or medication adjustment."* All outputs report objective raw physical kinematics (Hz, mm/s, dBFS, ms) rather than automated MDS-UPDRS scores or dosing prompts; any future transition to regulated Class B/C SaMD requires formal IEC 62304 / ISO 14971 / CDSCO clinical investigation filing. |
| **ICMR Ethical Guidelines for Application of AI in Biomedical Research & Healthcare (2023)**<br>Official PDF: [icmr.gov.in AI Guidelines 2023](https://www.icmr.gov.in/icmrobject/uploads/Guidelines/1724842648_ethical_guidelines_application_artificial_intelligence_biomed_rsrch_2023.pdf) | Mandates 10 core principles including autonomy (human-in-the-loop), safety & risk minimization, transparency/explainability, accountability, data privacy, and **fairness/equity across Indian demographics and languages**, requiring multi-center clinical validation before clinical claims. | **Explainability & Regional Equity:** Deterministic DSP metrics (tremor peak Hz, spiral amplitude, step cadence) replace opaque black-box scores; offline **5-language support (EN/HI/KN/TE/TA)** eliminates English-only literacy barriers; all `iQOO 16` outputs carry explicit epistemic tags until prospective IRB-approved multi-center Indian validation is completed. |
| **Digital Personal Data Protection (DPDP) Act, 2023**<br>Official Portal: [meity.gov.in DPDP Act 2023](https://www.meity.gov.in/content/digital-personal-data-protection-act-2023) | Governs digital personal data processing in India via **Data Fiduciary** obligations and **Data Principal** rights: explicit, itemized, revocable informed consent; strict purpose limitation & data minimization; security safeguards against breaches; and absolute right to correction and erasure. | **Zero-Cloud Privacy Vault:** Raw camera frames and 48 kHz microphone PCM reside strictly in volatile RAM (`AHardwareBuffer` / heap) and are discarded within milliseconds after feature extraction—**zero raw video or audio is ever persisted to disk or transmitted**. Longitudinal tabular metrics sit inside an AES-256 `SQLCipher` database keyed by Android StrongBox / KeyStore (`BiometricPrompt`), with granular opt-in for Health Connect and **1-tap complete cryptographic erasure**. |

---

## References

1. Allen NE, Schwarzel AK, Canning CG (2013). Recurrent falls in Parkinson's disease: a systematic review. *Parkinson's Disease*, 2013:906274. [PMID: 23533953]
2. Barrantes S, Sánchez Egea AJ, Morales HA, Martí MJ, Compta Y, Valldeoriola F, et al. (2017). Differential diagnosis between Parkinson's disease and essential tremor using the smartphone's accelerometer. *PLoS ONE*, 12(8):e0183843. [PMID: 28841694 | PMCID: PMC5571972 | DOI: 10.1371/journal.pone.0183843]
3. Bhatia KP, Bain P, Bajaj N, Elble RJ, Hallett M, Louis ED, et al. (2018). Consensus Statement on the classification of tremors. From the task force on tremor of the International Parkinson and Movement Disorder Society. *Movement Disorders*, 33(1):75–87. [PMID: 29193359 | DOI: 10.1002/mds.27121]
4. Capecci M, Pepa L, Verdini F, Ceravolo MG (2016). A smartphone-based architecture to detect and quantify freezing of gait in Parkinson's disease. *Gait & Posture*, 50:28–33. [PMID: 27567449 | DOI: 10.1016/j.gaitpost.2016.08.018]
5. Central Drugs Standard Control Organisation (CDSCO) (2017 / 2026). Medical Devices Rules, 2017 & Guidance Document on Medical Device Software (`CDSCO/MD/GD/MDSW/01/2026`). Ministry of Health & Family Welfare, Government of India. [URL: https://cdsco.gov.in]
6. Indian Council of Medical Research (ICMR) (2023). Ethical Guidelines for Application of Artificial Intelligence in Biomedical Research and Healthcare. Department of Health Research, Government of India. [URL: https://www.icmr.gov.in/icmrobject/uploads/Guidelines/1724842648_ethical_guidelines_application_artificial_intelligence_biomed_rsrch_2023.pdf]
7. Interspeech Speech Accessibility Project Collaborators (2024). Fine-Tuning Automatic Speech Recognition for People with Parkinson's: An Effective Strategy for Enhancing Speech Technology Accessibility. *Proceedings of Interspeech 2024*. [DOI: 10.21437/Interspeech.2024-1969]
8. Jeffries N, King E, Kudlur M, Nicholson G, Wang J, Warden P (2024). Moonshine: Speech Recognition for Live Transcription and Voice Commands. *arXiv preprint*. [arXiv:2410.15608]
9. Ministry of Electronics and Information Technology (MeitY) (2023). The Digital Personal Data Protection Act, 2023. Government of India. [URL: https://www.meity.gov.in/content/digital-personal-data-protection-act-2023]
10. Moore ST, MacDougall HG, Ondo WG (2008). Ambulatory monitoring of freezing of gait in Parkinson's disease. *Journal of Neuroscience Methods*, 167(2):340–348. [PMID: 17928063]
11. Ozinga SJ, Koop MM, Linder SM, Machado AG, Dey T, Alberts JL (2017). Three-dimensional evaluation of postural stability in Parkinson's disease with mobile technology. *NeuroRehabilitation*, 41(1):211–218. [PMID: 28527232 | PMCID: PMC13488994]
12. Yan LN, et al. (2018). Parkinson's disease and risk of hip fracture: systematic review and meta-analysis. *Acta Neurologica Belgica*, 118(3):369–376. [PMID: 29767373]
