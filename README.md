# PAEORA — Deep-Research & Ideation Compendium for Movement-Disorder Digital Rehabilitation

**Repository Status:** Deep Clinical/Technical Research, Mathematical Proofs & Architectural Specification Complete (**Zero Application Code Written**)  
**Clinical Positioning:** *Non-Diagnostic Physiotherapy-Adjunct & Longitudinal Self-Tracking Companion* (CDSCO MDR 2017 / ICMR AI Ethics 2023 / DPDP Act 2023 aligned)  
**Target Hardware & OS:** `iQOO 16` (`SM8975` Snapdragon 8 Elite Extreme Gen 6, 12/16 GB LPDDR5X, Android 17 API 37, OriginOS 7) — *India retail launch Jan 7, 2027; device-specific runtime metrics are `[Engineering Estimate]`*  
**Target Neurological Conditions (5):** Parkinson's Disease (PD), Essential Tremor (ET), Atypical Parkinsonism (PSP, MSA, CBS/CBD), Post-Stroke Rehabilitation, Cerebellar Ataxia  
**Supported Offline Languages (5):** English (EN), Hindi (HI), Kannada (KN), Telugu (TE), Tamil (TA)

---

## 1. Repository Structure & Complete Index

```
neurosync/
├── README.md
├── docs/
│   ├── 01_ideation_and_problem_discovery.md
│   ├── 02_clinical_and_scientific_evidence.md
│   ├── 03_hardware_sensors_and_ai_architecture.md
│   ├── 04_ux_safety_and_regulatory_framework.md
│   ├── 05_phased_implementation_plan.md
│   ├── 06_technical_dsp_and_algorithm_specifications.md
│   ├── 07_comprehensive_literature_bibliography.md
│   ├── 08_cross_condition_clinical_compendium.md
│   ├── 09_hardware_os_ai_runtime_whitepaper.md
│   ├── 10_mathematical_and_statistical_proofs.md
│   ├── hackathon_details/
│   │   ├── 01_hardware_sensors_stack.md
│   │   ├── 02_models_and_runtimes.md
│   │   ├── 03_competitive_intel.md
│   │   ├── 04_tracks_and_problems.md
│   │   ├── 05_scoring_top5_and_selection.md
│   │   └── 06_winning_architecture_and_demo.md
│   └── hackathon_research/
│       ├── paeora_01_medical_evidence.md
│       ├── paeora_02_tech_sensors_ai.md
│       └── paeora_03_flaws_ux_mvp.md
└── research_proofs/
    ├── statistical_data_and_visual_guide.md
    ├── generate_core_figures.py
    ├── generate_extended_figures.py
    ├── generate_deep_research_figures.py
    ├── generate_bibliography_figure.py
    ├── verify_proofs.py
    ├── fig1_clinical_effect_sizes_forest.png
    ├── fig2_diagnostic_accuracy_comparison.png
    ├── fig3_iqoo16_sensor_module_heatmap.png
    ├── fig4_on_device_model_footprint_latency.png
    ├── fig5_gait_ras_meta_analysis.png
    ├── fig6_epidemiology_and_burden_india.png
    ├── fig7_dsp_signal_processing_pipelines.png
    ├── fig8_safety_support_gate_decision_tree.png
    ├── fig9_asr_multilingual_and_cv_benchmarks.png
    ├── fig10_six_module_system_architecture.png
    ├── fig11_cross_condition_biomarker_heatmap.png
    ├── fig12_nyquist_sampling_and_tremor_psd_proof.png
    ├── fig13_wsola_and_freeze_index_dsp_proof.png
    ├── fig14_memory_bandwidth_roofline_and_ram_budget.png
    ├── fig15_acoustic_spl_distance_and_ppg_filter_proof.png
    └── fig16_evidence_pyramid_and_literature_coverage.png
```

### Structured Documentation (`docs/01`–`docs/10`)
- [`01_ideation_and_problem_discovery.md`](./docs/01_ideation_and_problem_discovery.md) — Indian & global PD/movement-disorder burden (`~10%` global PD share, `40–45%` Indian EOPD), 7 cohort personas, 5 critical flaw pivots, and 8-platform competitive differentiation matrix.
- [`02_clinical_and_scientific_evidence.md`](./docs/02_clinical_and_scientific_evidence.md) — Per-module verified evidence tables (`Modules 1–6`, Contact PPG, Health Connect `≥7-night` actigraphy, clean separation of vowel `/a/` acoustics vs. hypokinetic dysarthria ASR), neuroplasticity vs. dopamine distinction, and cross-condition summary.
- [`03_hardware_sensors_and_ai_architecture.md`](./docs/03_hardware_sensors_and_ai_architecture.md) — Complete 11-subsystem `iQOO 16` sensor maximization map, omitted/TEE-sandboxed hardware mitigations, 6-layer architecture, on-device AI/DSP stack, and `SQLCipher` + StrongBox privacy vault.
- [`04_ux_safety_and_regulatory_framework.md`](./docs/04_ux_safety_and_regulatory_framework.md) — Tremor-tolerant UI (`56–64 dp`, `≥16 dp` gutters, `350 ms` debounce, 5s Undo, `<90 s` daily loop), 5-language EN/HI/KN/TE/TA voice command taxonomy, Module 2/5 safety state machines with Deterministic-Gate Dominance over `Gemma-4-E2B-it`, and CDSCO/ICMR/DPDP compliance.
- [`05_phased_implementation_plan.md`](./docs/05_phased_implementation_plan.md) — Non-coding 5-stage engineering & bench-verification blueprint, JSON interface contracts, failure-mode fallback matrix, and 16 measurable KPIs.
- [`06_technical_dsp_and_algorithm_specifications.md`](./docs/06_technical_dsp_and_algorithm_specifications.md) — Pure mathematical/DSP specifications: WSOLA RAS (`48 kHz`), `DisplayMetrics`-calibrated `165 Hz` spiral jerk/Welch PSD, `MediaPipe` finger-tapping, YIN/Jitter/Shimmer/HNR, Mode 5A vs. Mode 5B gait/FOG/sway, Module 6 cognitive staircase / Rome IV / `≥7-night` sleep / NavIC L1+L5, and Contact PPG.
- [`07_comprehensive_literature_bibliography.md`](./docs/07_comprehensive_literature_bibliography.md) — Reconciled master bibliography of **105 unique verified entries** across all 10 domains (`44` Established Clinical, `33` Preliminary Research, `25` Technical Benchmarks, `3` Regulatory Frameworks), paired with runtime-parsed `fig16`.
- [`08_cross_condition_clinical_compendium.md`](./docs/08_cross_condition_clinical_compendium.md) — Condition-by-condition clinical review across all **5 neurological cohorts** (PD, ET, PSP/MSA/CBS, Post-Stroke, Cerebellar Ataxia) with `5–11` verified primary studies per non-PD cohort, 5-tier applicability matrix (`fig11`), and red-flag escalation triggers.
- [`09_hardware_os_ai_runtime_whitepaper.md`](./docs/09_hardware_os_ai_runtime_whitepaper.md) — Deep systems whitepaper covering `SM8975` (`84.8 GB/s` LPDDR5X roofline), Android 17 (API 37) vs. OriginOS 7 constraints, NPU/GPU/CPU delegate selection (`QNN`, `LiteRT-LM ML Drift`, `sherpa-onnx`), and 12/16 GB `REASON_MEMORY_LIMITER` budgets (`fig14`).
- [`10_mathematical_and_statistical_proofs.md`](./docs/10_mathematical_and_statistical_proofs.md) — Formal derivations, theorems, and error bounds across 6 Proof Sets (`WSOLA COLA`, `Monocular Affine Depth & AND-Gate`, `165 Hz Nyquist & J_norm`, `cos(phi) Foreshortening, YIN & SPL Distance`, `Moore FI & Inverted-Pendulum Abort`, and `Sleep/PPG/Roofline/RAM`).

### Hackathon Details (`docs/hackathon_details/`)
These six dossiers cover the iQOO Builders Cup device stack, model/runtime choices, competition research, track/problem selection, and winning-demo architecture:
- [`01_hardware_sensors_stack.md`](./docs/hackathon_details/01_hardware_sensors_stack.md) — iQOO 16 hardware, sensors, and platform constraints.
- [`02_models_and_runtimes.md`](./docs/hackathon_details/02_models_and_runtimes.md) — On-device models, runtimes, benchmarks, and licensing.
- [`03_competitive_intel.md`](./docs/hackathon_details/03_competitive_intel.md) — Competitive and hackathon landscape research.
- [`04_tracks_and_problems.md`](./docs/hackathon_details/04_tracks_and_problems.md) — Track-by-track problem discovery and candidate solutions.
- [`05_scoring_top5_and_selection.md`](./docs/hackathon_details/05_scoring_top5_and_selection.md) — Scoring framework and selected problem shortlist.
- [`06_winning_architecture_and_demo.md`](./docs/hackathon_details/06_winning_architecture_and_demo.md) — Selected solution architecture and demo plan.

### PAEORA Hackathon Research (`docs/hackathon_research/`)
These supporting dossiers capture the hackathon-specific clinical evidence, iQOO 16 technical mapping, and product/MVP critique that informed the core PAEORA specifications:
- [`paeora_01_medical_evidence.md`](./docs/hackathon_research/paeora_01_medical_evidence.md) — Clinical and biomedical evidence review, organized by PAEORA module.
- [`paeora_02_tech_sensors_ai.md`](./docs/hackathon_research/paeora_02_tech_sensors_ai.md) — iQOO 16 sensor, hardware, and on-device AI architecture dossier.
- [`paeora_03_flaws_ux_mvp.md`](./docs/hackathon_research/paeora_03_flaws_ux_mvp.md) — Product critique, accessible UX, scoped hackathon MVP, and evaluation strategy.

### Statistical Figures & Verification Scripts (`research_proofs/`)
- [`statistical_data_and_visual_guide.md`](./research_proofs/statistical_data_and_visual_guide.md) — Complete visual guide documenting all **16 figures (`fig1`–`fig16`)**, source derivations, and exact `uv run` reproduction commands.
- **Reproducible Plotting & Verification Scripts:** [`generate_core_figures.py`](./research_proofs/generate_core_figures.py) (`fig1`–`fig4`), [`generate_extended_figures.py`](./research_proofs/generate_extended_figures.py) (`fig5`–`fig10`), [`generate_deep_research_figures.py`](./research_proofs/generate_deep_research_figures.py) (`fig11`–`fig15`), [`generate_bibliography_figure.py`](./research_proofs/generate_bibliography_figure.py) (`fig16` parsed dynamically from `docs/07`), and [`verify_proofs.py`](./research_proofs/verify_proofs.py) (numerically verifies all 6 Proof Sets in `docs/10`).

---

## 2. Six Clinical Modules & Five Neurological Cohorts

| Module | Core Modalities & Algorithms | Target Cohorts & Safety Posture |
|---|---|---|
| **1. Adaptive Haptic + Audio RAS** | WSOLA (`±15%` BPM) on `AAudio` (`<5 ms` callback) phase-locked (`<10 ms` jitter) to `200 Hz` IMU cadence + `X+Z` linear-motor `PRIMITIVE_TICK` | **Primary:** PD, Post-Stroke hemiparetic gait. **Guarded:** PSP/MSA (seated/supervised), Ataxia (no aggressive speedup). **Not Indicated:** ET. |
| **2. Support-Gated Environment Rehab** | Sequential `TYPE_LIGHT ≥ 50 lux` + blur $\rightarrow$ `YOLO26n` (`w8a8`) floor hazard $\rightarrow$ `Depth-Anything-V2-Small` ordinal clearance + wall/table support $\rightarrow$ schema-locked `Gemma-4-E2B-it` | **Primary:** PD (H&Y I–III). **Seated-Only / Guarded:** H&Y IV–V, ET, PSP/MSA (eye-level UI & OH screen), Post-Stroke, Ataxia. |
| **3. 165 Hz Micrographia & Tremor Lab** | `MotionEvent` sub-sample cubic-spline resampling (`DisplayMetrics` mm calibration), normalized jerk $J_{\text{norm}}$, pause ratio, radial decrement $\beta_{\text{micro}}$, `4–12 Hz` Welch PSD | **Primary:** PD (`4–6 Hz`), ET (`6–10 Hz` FTM-TRS spiral axis). **Validated Extension:** PSP/CBS, Post-Stroke (unilateral calibration), Ataxia (overshoot/$J_{\text{norm}}$). |
| **4. Seated Bradykinesia & Voice Lab** | `MediaPipe Hands` (`D_norm`, decrement, halts — *active bradykinesia only*); sustained vowel `/a/` at `30 cm` (SPL dBFS, YIN $F_0$, Jitter, Shimmer, HNR); 5-lang offline commands (`Moonshine-Base` `3.23%` Clean WER / 1-lang `IndicConformer`) | **Primary:** PD (`LSVT` SPL, `Islam 2023` MAE `0.58`). **Validated Extension:** ET (vocal tremor), PSP/MSA (stridor/dysarthria), Post-Stroke (**touch-only aphasia fallback**), Ataxia. |
| **5. Gait/FOG & Wall-Adjacent Balance** | **Mode 5A:** Propped camera (`MediaPipe Pose`, `>12°` tilt / wall-reach abort) + stationary IMU bump check. **Mode 5B:** Pocket/waist `200–500 Hz` IMU Moore FI (`3–8 / 0.5–3 Hz` + `P_walk` ataxia guard) & `CC-PSI` (`>45°/s` abort) | **Primary:** PD (H&Y I–III). **Validated Extension:** Post-Stroke (`R² = 0.99` gait ML). **Seated/Guarded:** ET, Ataxia. **Contraindicated Standing:** H&Y IV–V, PSP/MSA. |
| **6. Cognitive, GI, Sleep & Contact PPG** | 2-up-1-down staircase (Working Memory, Speed, Executive); 1-tap Bristol/Rome IV GI tracker; `≥7-night` Health Connect sleep actigraphy; optional Rear-Cam `ID 0` Contact PPG (`0.5–4.0 Hz` Butterworth); optional NavIC L1/L5 calibration | **Primary / Adjunct:** All 5 cohorts (`SQLCipher` AES-256 + StrongBox KeyStore unlocked via 3D Ultrasonic Fingerprint). |

---

## 3. Hardware Stack (`iQOO 16` / `SM8975`) & 5 Critical-Flaw Guardrails

- **Silicon & OS Stack:** 2nm `SM8975` (Oryon up to `5.0 GHz`, Adreno 850 `ML Drift`, Hexagon NPU INT2/4/8/FP16, Sensing Hub, `84.8 GB/s` LPDDR5X), `6.85"` `165 Hz` touch display, Android 17 API 37 (`REASON_MEMORY_LIMITER = 17`, `Safer Native DCL—C`, `PowerManager.getThermalHeadroom(10)`, Background Audio Hardening), and OriginOS 7 foreground/camera HAL mitigations.
- **Explicit Hardware Awareness:** `iQOO 16` omits **Barometer (`TYPE_PRESSURE`)** (mitigated via IMU pitch + step cadence) and **UWB** (mitigated via optional BLE 6.0 `RangingManager` + IMU-PDR); **3D Ultrasonic Fingerprint** is TEE-sandboxed by `BiometricPrompt` (strictly for Vault unlock, never PPG).
- **Five Preserved Critical-Flaw Guardrails:**
  1. **No Passive Rigidity Claim:** Camera CV measures *active voluntary bradykinesia*, never passive-stretch MDS-UPDRS 3.3 rigidity.
  2. **No Dopaminergic Overclaim:** Rehab gains reflect CTC auditory-motor bypass and functional connectivity reorganization, never striatal dopamine synthesis.
  3. **No Unsupervised Standing/Balance:** Mandatory 3-stage photometric + `YOLO26n` + ordinal depth + wall/table support gate with Deterministic-Gate Dominance over `Gemma-4-E2B-it`.
  4. **No Generative Audio AI for RAS:** Deterministic WSOLA (`48 kHz`) + `X+Z` linear-motor haptics (`<10 ms` jitter).
  5. **No Ultrasonic Fingerprint HR:** Rear-Camera (`ID 0`) + LED flash Contact PPG (`r = 0.997` ref) + optional Health Connect sync; zero raw video/audio written to flash.

---

## 4. Verification Commands (Research Proofs & Figures)

From `research_proofs/`, regenerate all 16 figures and verify all 6 mathematical proof sets without creating `__pycache__`:

```powershell
uv run --with numpy --with matplotlib --with scipy python -B generate_core_figures.py
uv run --with numpy --with matplotlib --with scipy python -B generate_extended_figures.py
uv run --with numpy --with matplotlib --with scipy python -B generate_deep_research_figures.py
uv run --with numpy --with matplotlib --with scipy python -B generate_bibliography_figure.py
uv run --with numpy --with matplotlib --with scipy python -B verify_proofs.py
```
