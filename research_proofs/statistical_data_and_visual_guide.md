# Research Proofs, Statistical Data & Visual Guide (`fig1`–`fig16`)

Every chart, heatmap, pipeline diagram, and analytical proof figure in `research_proofs/` is generated deterministically from **directly observed, peer-reviewed published statistics**, verified hardware/model benchmarks, or closed-form mathematical derivations documented in [`06 — Technical DSP & Algorithm Specifications`](../docs/06_technical_dsp_and_algorithm_specifications.md), [`07 — Comprehensive Reconciled Literature Bibliography`](../docs/07_comprehensive_literature_bibliography.md), and [`10 — Formal Mathematical, Signal-Processing & Statistical Proofs`](../docs/10_mathematical_and_statistical_proofs.md).

---

## Reproducible Generation & Proof Verification Commands

All Python scripts in this folder are strictly plotting and numerical-verification utilities (**zero Android or application code**). Run with `-B` (preventing `__pycache__` generation) from `research_proofs/` using `uv`:

```powershell
uv run --with numpy --with matplotlib --with scipy python -B generate_core_figures.py
uv run --with numpy --with matplotlib --with scipy python -B generate_extended_figures.py
uv run --with numpy --with matplotlib --with scipy python -B generate_deep_research_figures.py
uv run --with numpy --with matplotlib --with scipy python -B generate_bibliography_figure.py
uv run --with numpy --with matplotlib --with scipy python -B verify_proofs.py
```

### Verified Numerical Proof Summary (`verify_proofs.py`)
- **Proof Set 1 (WSOLA / RAS):** Hann 50% COLA max error `4.44e-16`; 2-stage stereo WSOLA `24.0M MAC/s` (`0.80%` on a single 3.0 GHz Oryon core `< 2%`); worst-case audio-haptic jitter `4.75 ms < 10 ms`.
- **Proof Set 2 (Monocular Depth & Sequential Gate):** Ordinal rank strictly preserved across arbitrary affine $(s > 0, t)$ transforms; 3-gate sequential `AND` false-unlock upper bound `<= 2.00e-04` (`250×` reduction vs. `0.05` single gate).
- **Proof Set 3 (165 Hz Nyquist, Spline & Welch PSD):** `34 Hz` component aliases to `26.0 Hz` at `60 Hz` (`44 Hz` aliases into `16.0 Hz` noise band) while `165 Hz` captures cleanly; $O(\Delta t^2)$ cubic-spline jerk truncation error reduction `7.5625×` theoretical (`7.53×` empirical interior stencil); $J_{\text{norm}}$ scale/time invariance error `3.62e-12`; Welch $\Delta f = 0.50\text{ Hz}$.
- **Proof Set 4 (Tap Kinematics, YIN & Acoustic SPL):** Out-of-plane hand-tilt `<5%` error bound $|\Delta\phi| \le 18.19^\circ$; finger-tap slope $\text{SE}(\hat{\beta}) = 0.00478\text{/tap}$; YIN recovers synthetic `185.00 Hz` pitch cleanly; inverse-square linear RMS `CV < 8%` tolerance at $d_0 = 30\text{ cm}$ yields `[27.78, 32.61] cm` (`±2.22 cm`, `±0.67 dB`).
- **Proof Set 5 (Moore FI & Inverted-Pendulum Abort):** `FI(Normal) = 0.03`, `FI(Ataxia Irregular) = 0.61` (`P_walk = 0.054 > 0.02` locomotor gate prevents false FOG), `FI(PD FOG) = 17.78` (`P_walk = 0.0033 < 0.02`); XCoM capture-point angular-velocity abort $\dot{\theta}_{\text{crit}} = 44.86^\circ/\text{s}$ (`~45°/s`).
- **Proof Set 6 (Sleep, Contact PPG, Roofline & RAM):** `N = 7` nights shrinks SE to `0.378` (`-62.2%`); zero-phase 4th-order Butterworth (`0.5–4.0 Hz`) keeps passband droop `< 0.05 dB` across `0.80–2.60 Hz` (`48–156 BPM`) (`< 1.9 dB` across `0.70–3.50 Hz`) while achieving `71.4 dB` attenuation at `0.2 Hz` and `58.5 dB` at `8.0 Hz`; `SM8975` `84.8 GB/s` LPDDR5X implies $\eta = 0.793$ for S26U `52.1 tok/s`; per-app `REASON_MEMORY_LIMITER` working sets are `847 MB` (Mode A), `1,497 MB` (Mode B conservative transition envelope), and `3,050 MB` (worst-case Mode C), with `Sys (3.10 GB) + App (3.05 GB) + file mmap (2.58 GB) = 8.73 GB < 12.0 GB`.

---

## Core Figures (`fig1`–`fig4` via `generate_core_figures.py`)

### 1. Clinical & Digital Effect Sizes ([`fig1_clinical_effect_sizes_forest.png`](./fig1_clinical_effect_sizes_forest.png))

![Published Clinical Effect Sizes Across NEUROSYNC Modules](./fig1_clinical_effect_sizes_forest.png)

- **Source Data Plotted:**
  - **Module 1 (Music RAS):** `Porciuncula et al. (2025, PMID: 40301366, N=41 RCT)` — autonomous digital music-RAS improved moderate-intensity walking (`+23.38 ± 8.84` vs. `+6.91 ± 18 min`, `p = 0.001, Cohen's d = 1.20`).
  - **Cross-Cutting Digital Rehab:** `Catalogna et al. (2026, PMID: 42169775, DOI: 10.1093/braincomms/fcag148, n=42 RCT)` — `DopApp™` + L-DOPA improved MDS-UPDRS Total (`d = 1.22`), Part III (`d = 1.16`), Part II (`d = 0.68`), and BDI-II (`d = 0.76`).
  - **Module 6 (Cognitive Training):** `Leung et al. (2015, PMID: 26519540, Neurology meta-analysis)` — Working Memory (`g = 0.74`), Processing Speed (`g = 0.31`), Executive Function (`g = 0.30`).
  - **Module 6 (Nocturnal Sleep Actigraphy):** `Mijnsbergen et al. (2026, PMID: 42425997, 70 studies)` — Activity counts (`SMD = +1.08`), WASO (`+0.91`), Sleep Efficiency (`-0.76`), Turn Velocity (`-1.19`).
- **Defect Fixes Applied:** Resolved right-edge title clipping, repositioned the legend cleanly into the lower-right positive quadrant clear of `-0.76`/`-1.19` negative bars, and added full primary PMID/DOI source footer.

### 2. Digital Biomarker Accuracy & Validation Benchmarks ([`fig2_diagnostic_accuracy_comparison.png`](./fig2_diagnostic_accuracy_comparison.png))

![Published Smartphone & Digital Motor/Biosensing Validation Benchmarks](./fig2_diagnostic_accuracy_comparison.png)

- **Source Data Plotted:**
  - **Module 3 (Touchscreen & Handwriting):** `Asci et al. (2025, PMID: 40622366, N=82)` CNN (`91.0%` PD vs. HC, `77.0%` Early vs. Mid-Adv); `Zhu et al. (2025, PMID: 40658696, n=58)` 60 Hz smartphone bare-finger spiral+wave `1D-CNN+BiGRU` (`91.2%` accuracy).
  - **Module 5 (FOG IMU):** `Capecci et al. (2016, PMID: 27567449)` Enhanced Cadence (`87.6%` sensitivity, `95.0%` specificity).
  - **Module 4 Rigidity Critique:** `Zhu et al. (2023, PMID: 37341660, n=135)` contactless ML rigidity achieved only moderate indirect correlation (`ICC = 0.70` Neck, `0.66` UE), motivating NEUROSYNC's pivot to active bradykinesia.
  - **Optional Rear-Cam Contact PPG:** `Yan et al. (2017, PMID: 28288955, n=40)` resting HR correlation `r = 0.997` (`99.7` scaled `×100`) vs. 12-lead ECG.
  - **Cross-Condition Cohorts:** `Sun et al. (2024, PMID: 40039724, n=19)` stroke gait vs. Vicon (`R² = 0.99`); `Calvo & Ferrara (2021, PMID: 34809610, n=59)` orthostatic tremor specificity (`100.0%`).
- **Defect Fixes Applied:** Moved legend cleanly below the plot axes so it never overlaps the `100.0` (`Calvo 2021`) bar label, and added primary PMID/DOI source footer.

### 3. `iQOO 16` Sensor × Module Utilization Heatmap ([`fig3_iqoo16_sensor_module_heatmap.png`](./fig3_iqoo16_sensor_module_heatmap.png))

![iQOO 16 Hardware & Sensor Utilization Matrix](./fig3_iqoo16_sensor_module_heatmap.png)

- Maps all **11 accessible `iQOO 16` hardware subsystems** across Modules 1–6 and Optional Features (`Core`, `Gate/Supp`, `Optional`, `-`), reflecting that **3D Ultrasonic Fingerprint** is TEE-locked to `BiometricPrompt` vault security while **Rear Camera `ID 0`** handles optional Contact PPG, and **Barometer/UWB** are omitted per `iqoo.com/my`.
- **Defect Fixes Applied:** Added hardware/API provenance footer (`iqoo.com/my` and Android 17 API 37).

### 4. On-Device AI Model Footprint vs. Latency ([`fig4_on_device_model_footprint_latency.png`](./fig4_on_device_model_footprint_latency.png))

![NEUROSYNC On-Device AI Stack: Footprint vs Latency](./fig4_on_device_model_footprint_latency.png)

- Log-log chart contrasting **Measured Reference Benchmarks** (`EmbeddingGemma-300M` Android NPU `7.8 ms`; `Gemma-4-E2B-it` Galaxy S26 Ultra GPU `0.3s` TTFT / `52.1 tok/s`) against **`iQOO 16` (`SM8975`) `[Engineering Estimate]`** (`YOLO26n`, `MediaPipe Hands/Pose`, `Depth-Anything-V2-Small`, `Moonshine-Base`, `IndicConformer`, `Piper VITS`), explaining 1-active-language RAM paging.
- **Defect Fixes Applied:** Separated `Moonshine-Base (CPU ONNX)` and `IndicConformer/lang (CPU, 1s)` annotation boxes, replaced stale external legend text with `iQOO 16 (SM8975) [Engineering Estimate]`, and added model-card source footer.

---

## Extended Figures (`fig5`–`fig10` via `generate_extended_figures.py`)

### 5. RAS Gait & LSVT Voice Clinical Evidence ([`fig5_gait_ras_meta_analysis.png`](./fig5_gait_ras_meta_analysis.png))

![NEUROSYNC Module 1 & 4: Published RAS Gait & LSVT Voice Clinical Evidence](./fig5_gait_ras_meta_analysis.png)

- **Panel A:** `Ghai et al. (2018, PMID: 29323122)` gait velocity (`g = 0.43`), cadence (`g = 0.46`), stride length (`g = 0.60`); `Porciuncula et al. (2025, PMID: 40301366)` 6-wk RAS (`d = 1.20`) & follow-on (`d = 0.82`); `Ramig et al. (2018, PMID: 30264896)` LSVT LOUD (`d ≈ 1.00`).
- **Panel B:** `BeatWalk (Cochen De Cock et al., 2021, PMID: 33981279)` 6MWT (`+3.9%`), velocity (`+3.1%`), cadence (`+2.6%`), and falls (`-19.8%` relative reduction `11.1% → 8.9%`); `Listenmee (López et al., 2014, PMID: 25215623)` stride (`+44.5%`), speed (`+38.1%`), cadence (`+28.1%`).
- **Defect Fixes Applied:** Fixed Panel B title clipping (`"(BeatWalk & Listenmee)"`) and corrected `BeatWalk: Falls Rate` bar direction/label from `+19.8%` to `-19.8%` relative drop.

### 6. PD Epidemiology, Fall/Fracture Risk & Indian Cohort Profile ([`fig6_epidemiology_and_burden_india.png`](./fig6_epidemiology_and_burden_india.png))

![Parkinson's Disease: Fall/Fracture Epidemiology, Non-Motor Burden & Indian Cohort Profile](./fig6_epidemiology_and_burden_india.png)

- **Panel A:** `~60%` annual fallers (`35–90%`), `~39%` recurrent fallers (`18–65%`), `28–50%` hip share of fall fractures (`27%` 10-yr cumulative), `20–80%` constipation burden.
- **Panel B:** India `~10%` global PD share (`15–43/100k`), `40–45%` Early-Onset PD (`22–49 yrs`, mean `~51 yrs`), `2.70–3.13×` hip fracture HR (`10.4%` at 8 yrs, `PMID: 22297125`, `29767373`), and `2.0–2.4×` prodromal constipation OR (`PMID: 26345189`, `36470230`). *(Note: In `docs/07`, Allen et al. 2013 is reconciled to verified `PMID: 23533953`.)*

### 7. Deterministic DSP & Kinematic Pipelines ([`fig7_dsp_signal_processing_pipelines.png`](./fig7_dsp_signal_processing_pipelines.png))

![NEUROSYNC Deterministic DSP & Kinematic Pipelines](./fig7_dsp_signal_processing_pipelines.png)

- End-to-end deterministic signal-processing block diagram across Modules 1, 3, 4, 5 (Mode 5A vs. Mode 5B), and Optional Rear-Camera Contact PPG ([`docs/06`](../docs/06_technical_dsp_and_algorithm_specifications.md)).
- **Defect Fixes Applied:** Added complete primary DSP/biomechanics source footer (`Verhelst 1993`, `Teulings 1997`, `de Cheveigné 2002`, `Moore 2008`, `Yan 2017`).

### 8. Support-Gated Safety & Android 17 Thermal Governance ([`fig8_safety_support_gate_decision_tree.png`](./fig8_safety_support_gate_decision_tree.png))

![NEUROSYNC Safety Architecture: Support-Gated Rehab & Android 17 Thermal Governance](./fig8_safety_support_gate_decision_tree.png)

- **Panel A:** Sequential `TYPE_LIGHT ≥ 50 lux` + blur gate $\rightarrow$ `YOLO26n` floor-hazard scan $\rightarrow$ `Depth-Anything-V2-Small` ordinal clearance + wall/table support gate $\rightarrow$ Mode 5A/5B auto-abort (`>12°` / `>45°/s` / wall-reach) with automatic seated fallback.
- **Panel B:** `ThermalMemoryGovernor` 3-tier throttling on `PowerManager.getThermalHeadroom(10)` (`<0.85`, `0.85–0.95`, `≥0.95`).
- **Defect Fixes Applied:** Widened column spacing and boxed `PASS`, `HAZARD / DIM`, `NO SUPPORT`, and `WOBBLE` edge labels to eliminate arrow-text collisions, and added source footer.

### 9. Edge ASR, Vision Model & Finger-Tapping Benchmarks ([`fig9_asr_multilingual_and_cv_benchmarks.png`](./fig9_asr_multilingual_and_cv_benchmarks.png))

![Published Edge ASR, Vision Model & Finger-Tapping Accuracy Benchmarks](./fig9_asr_multilingual_and_cv_benchmarks.png)

- **Panel A:** Canonical `Moonshine-Base (61.5M)` **`3.23%`** LibriSpeech Clean / **`8.18%`** Other WER (`arXiv:2410.15608`) vs. `Whisper-Base.en` (`4.25%` / `10.35%`).
- **Panel B:** Module 2 vision footprints: `YOLO26n` (`2.4M`), `YOLO26n-depth` (`6.3M`), `Depth-Anything-V2-Small` (`24.8M`).
- **Panel C:** `Islam et al. (2023, PMID: 37608206, N=250)` `MediaPipe + LightGBM` finger-tapping `MAE = 0.58` vs. Expert (`0.53`) and Non-Expert (`0.83`).
- **Defect Fixes Applied:** Aligned `Moonshine-Base` WER to canonical `3.23%` Clean / `8.18%` Other (`arXiv:2410.15608`).

### 10. Six-Layer End-to-End On-Device System Architecture ([`fig10_six_module_system_architecture.png`](./fig10_six_module_system_architecture.png))

![NEUROSYNC 6-Layer On-Device Architecture](./fig10_six_module_system_architecture.png)

- Full 6-layer vertical stack on `iQOO 16` (`SM8975` / Android 17 API 37) from Hardware HAL through `SQLCipher` StrongBox Vault and PD-Accessible UX.
- **Defect Fixes Applied:** Added complete platform provenance footer (`qualcomm.com`, `developer.android.com`, `iqoo.com/my`, `LiteRT`, `QNN`, `sherpa-onnx`, `SQLCipher 4.6.1`).

---

## Deep-Research & Proof Figures (`fig11`–`fig15` via `generate_deep_research_figures.py`)

### 11. Cross-Condition Applicability & Safety Matrix ([`fig11_cross_condition_biomarker_heatmap.png`](./fig11_cross_condition_biomarker_heatmap.png))

![Cross-Condition Clinical Applicability & Biomarker Heatmap](./fig11_cross_condition_biomarker_heatmap.png)

- Synchronized 1:1 with [`08 — Cross-Condition Clinical Compendium`](../docs/08_cross_condition_clinical_compendium.md): **5 Neurological Conditions × 6 NEUROSYNC Modules** across 5 ordinal tiers (`Primary / Established`, `Validated Extension`, `Seated-Only / Guarded`, `Adjunct / Non-Motor`, and `Not Indicated / Contraindicated Standing`).

### 12. Proof Set 3: 165 Hz vs. 60 Hz Nyquist Aliasing & Welch Tremor PSD ([`fig12_nyquist_sampling_and_tremor_psd_proof.png`](./fig12_nyquist_sampling_and_tremor_psd_proof.png))

![Proof Set 3: 165 Hz vs 60 Hz Nyquist Aliasing & Welch Tremor PSD](./fig12_nyquist_sampling_and_tremor_psd_proof.png)

- **Panel A:** Demonstrates `34 Hz` finger micro-jerk aliasing cleanly back to `26 Hz` under `60 Hz` sampling ($f_N = 30.0\text{ Hz}$), whereas `iQOO 16`'s `165 Hz` digitizer ($f_N = 82.5\text{ Hz}$) captures it unaliased.
- **Panel B:** Contrasts `2.0 s` Hann Welch PSD ($\Delta f = 0.5\text{ Hz}$) separating PD (`5.2 Hz`) vs. ET (`8.0 Hz`) against spectral smearing in a `0.5 s` window ($\Delta f = 2.0\text{ Hz}$).

### 13. Proof Sets 1 & 5: WSOLA Hann COLA, Cross-Correlation & Moore Freeze Index ([`fig13_wsola_and_freeze_index_dsp_proof.png`](./fig13_wsola_and_freeze_index_dsp_proof.png))

![Proof Sets 1 & 5: WSOLA COLA, Lag Search & Moore Freeze Index](./fig13_wsola_and_freeze_index_dsp_proof.png)

- **Panel A:** Verifies 50%-overlap periodic Hann COLA identity (`1.000` across interior overlap at `48 kHz`, $L = 1{,}920$).
- **Panel B:** Illustrates WSOLA normalized cross-correlation search over $\Delta \in [-10, +10]\text{ ms}$ locating $\Delta^*$.
- **Panel C:** Proves Mode 5B's dual-gate Moore Freeze Index (`FI = P(3–8)/P(0.5–3)` + `P_walk < tau_walk`) separates `Normal Walk` (`FI = 0.03`), `Ataxia Irregular` (`FI = 0.61`, `P_walk = 0.054` preserved), and `PD FOG` (`FI = 17.78`, `P_walk = 0.0033` collapsed).

### 14. Proof Set 6: `SM8975` LPDDR5X Roofline & 12/16 GB Android 17 RAM Budget ([`fig14_memory_bandwidth_roofline_and_ram_budget.png`](./fig14_memory_bandwidth_roofline_and_ram_budget.png))

![LPDDR5X Memory-Bandwidth Roofline and 12/16 GB RAM Budget](./fig14_memory_bandwidth_roofline_and_ram_budget.png)

- **Panel A:** Analytical `84.8 GB/s` LPDDR5X decode roofline ($\text{tok/s}_{\max} = \text{BW}\cdot\eta / B_{\text{active}}$) anchored to `Gemma-4-E2B-it` (`52.1 tok/s` S26U GPU ref, implied $\eta = 79.3\%$).
- **Panel B:** Explicit separation of **system-wide OS/OriginOS 7/HAL RAM** (`~3.10 GB`) from **per-app Android 17 `REASON_MEMORY_LIMITER` (`Anon + Swap + VRAM`) working sets** (`0.85 GB` Mod 4/5A, `1.50 GB` Mod 2 conservative transition envelope [`1,497 MB` GPU VLM + NPU vision + warm `EmbeddingGemma-300M` RAG], `3.05 GB` worst-case CPU fallback + `640 MB` Depth peak + `1024`-tok `EmbeddingGemma-300M`), explicitly **excluding double-counting** of `Gemma-4-E2B-it`'s `~2.58 GB` reclaimable `.litertlm` file-backed `mmap` and accounting for concurrent `MediaPipe` + `CameraX` `AHardwareBuffer` rings.

### 15. Proof Sets 4 & 6: Acoustic SPL Distance Sensitivity & Contact PPG Filter ([`fig15_acoustic_spl_distance_and_ppg_filter_proof.png`](./fig15_acoustic_spl_distance_and_ppg_filter_proof.png))

![Proof Sets 4 & 6: Acoustic SPL Distance Sensitivity & Contact PPG Butterworth Filter](./fig15_acoustic_spl_distance_and_ppg_filter_proof.png)

- **Panels A & B:** Inverse-square spherical spreading at $d_0 = 30.0\text{ cm}$ (`Ramig et al., 2018, PMID: 30264896`), distinguishing linear RMS pressure (`CV < 8%` $\implies d \in [27.78, 32.61]\text{ cm}$, `±2.22 cm`) from logarithmic dBFS shifts (`±0.67 dB`).
- **Panel C:** Frequency response of single-pass 4th-order vs. zero-phase `sosfiltfilt` (effective 8th-order) `0.5–4.0 Hz` Butterworth Contact PPG bandpass (`< 0.05 dB` passband droop across `0.80–2.60 Hz` (`48–156 BPM`), `< 1.9 dB` across `0.70–3.50 Hz`, `71.4 dB` rejection at `0.2 Hz`, `58.5 dB` at `8.0 Hz`; `Yan et al., 2017, PMID: 28288955`; `Comfort et al., 2026, DOI: 10.1007/s00406-026-02239-5`).

---

## Reconciled Bibliography Figure (`fig16` via `generate_bibliography_figure.py`)

### 16. Evidence Pyramid & Reconciled Literature Coverage ([`fig16_evidence_pyramid_and_literature_coverage.png`](./fig16_evidence_pyramid_and_literature_coverage.png))

![NEUROSYNC Evidence Pyramid & Reconciled Literature Coverage](./fig16_evidence_pyramid_and_literature_coverage.png)

- **Programmatically Parsed Source Data (Zero Hardcoded Counts):** Generated at runtime by parsing all unique entries (`N = 105`) from [`07 — Comprehensive Reconciled Literature Bibliography`](../docs/07_comprehensive_literature_bibliography.md):
  - **Panel A (Epistemic Evidence Pyramid):** `Established Clinical Evidence` (`n = 44, 41.9%`), `Preliminary Research` (`n = 33, 31.4%`), `Technical Benchmark` (`n = 25, 23.8%`), `Regulatory Framework` (`n = 3, 2.9%`).
  - **Panel B (Domain / Module Breakdown, Sections 1–10):** Sec 1 (`7`), Sec 2 (`7`), Sec 3 (`5`), Sec 4 (`13`), Sec 5 (`13`), Sec 6 (`12`), Sec 7 Cross-Condition (`27`), Sec 8 Indian Epidemiology (`5`), Sec 9 Hardware/OS/AI (`13`), Sec 10 Regulatory/Ethics (`3`).
  - **Panel C (5 Neurological Conditions vs. `>=4` Non-PD Floor):** `PD` (`53`), `Atypical (PSP/MSA/CBS)` (`11`), `Cerebellar Ataxia` (`8`), `Essential Tremor` (`6`), `Post-Stroke Rehab` (`5`), plus `30` platform/DSP/regulatory entries.
