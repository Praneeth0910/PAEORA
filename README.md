<div align="center">

<img src="artifacts/paeora-hero.svg" alt="PAEORA animated telemetry and rhythmic waveform banner" width="100%" />

<img src="artifacts/brand/paeora-app-icon.png" alt="PAEORA App Icon" width="96" />

# PAEORA

### Smarter Care. Brighter Tomorrow. · built for the **iQOO 16**

**A Round 1 offline-first rehabilitation and motor self-tracking concept showing how a single smartphone delivers closed-loop rhythmic cueing, 165 Hz tremor/micrographia biomarkers, and support-gated safety without cloud dependency.**

<br/>

![iQOO 16](https://img.shields.io/badge/iQOO-16-FFC328?style=for-the-badge&labelColor=0B2545)
![Snapdragon 8 Elite Extreme Gen 6](https://img.shields.io/badge/Snapdragon-8%20Elite%20Extreme%20Gen%206-00B4D8?style=for-the-badge&labelColor=0B2545)
![Track](https://img.shields.io/badge/track-HealthTech-10B981?style=for-the-badge&labelColor=0B2545)
![Status](https://img.shields.io/badge/status-Round%201%20concept%20%2B%20interactive%20UI%20demo-7C3AED?style=for-the-badge&labelColor=0B2545)
![Languages](https://img.shields.io/badge/offline%20voice-EN%20%C2%B7%20HI%20%C2%B7%20KN%20%C2%B7%20TE%20%C2%B7%20TA-E2E8F0?style=for-the-badge&labelColor=0B2545)

<a href="#inside-the-app-workflow"><img src="https://img.shields.io/badge/interactive%20demo-app%2F%20(11%20screens)-FFC328?style=for-the-badge&labelColor=0B2545" alt="Interactive Demo" height="40" /></a>
<a href="#statistical-proofs--research-figures"><img src="https://img.shields.io/badge/research%20proofs-16%20figures%20%2B%20verify__proofs.py-00B4D8?style=for-the-badge&labelColor=0B2545" alt="Research Proofs" height="40" /></a>

**iQOO Builders Cup 2026** · Round 1 Concept · Team **HUSS HUSS** (**Baratam Praneeth Gupta**, **Meghana**, **Sri Vastava Sri Harsha Gampa**)

[Status](#project-status-read-this-first) · [The problem](#the-problem) · [Daily workflow](#inside-the-app-workflow) · [Hardware roles](#inside-the-iqoo-16) · [Target architecture](#target-architecture) · [Statistical proofs](#statistical-proofs--research-figures) · [Business model](#business-model--commercial-strategy) · [Roadmap](#condition-expansion--product-roadmap) · [Sources](#sources--references)

<br/>

<img src="artifacts/brand/paeora-banner-header.png" alt="PAEORA — Smarter Care. Brighter Tomorrow. (AI-Assisted Monitoring · Medication Management · Personalized Rehabilitation)" width="100%" />

</div>

---

## Contents

- [Project status (read this first)](#project-status-read-this-first)
- [The problem](#the-problem)
- [The solution](#the-solution)
- [Inside the app workflow](#inside-the-app-workflow)
- [Inside the iQOO 16](#inside-the-iqoo-16)
- [Target architecture](#target-architecture)
- [Statistical proofs & research figures](#statistical-proofs--research-figures)
- [Tech stack](#tech-stack)
- [Business model & commercial strategy](#business-model--commercial-strategy)
- [Condition expansion & product roadmap](#condition-expansion--product-roadmap)
- [Brand identity & visual assets](#brand-identity--visual-assets)
- [Sources & references](#sources--references)
- [Team](#team)

---

## Project status (read this first)

This repository is an **independent Round 1 concept proposal, research archive, and illustrative interactive UI demo** for the **iQOO Builders Cup 2026** (`HealthTech` track). PAEORA is intended as a **non-diagnostic physiotherapy adjunct and longitudinal self-tracking companion**—it is not a validated medical device, diagnostic tool, or substitute for clinical care or medication advice.

| Layer | State | Evidence |
| --- | --- | --- |
| **Illustrative mobile UI demo**: React/Vite 6-module interactive prototype & 11 mobile-preview screenshots | **Implemented, simulated** | [`app/`](app/) · [`artifacts/01-home.png`](artifacts/01-home.png)–[`11-module-6.png`](artifacts/11-module-6.png) |
| **Clinical, hardware & mathematical proofs**: 11 research docs, 16 statistical/DSP figures, numerical proof verifier | **Implemented, verified** | [`docs/`](docs/) · [`research_proofs/`](research_proofs/) · [`verify_proofs.py`](research_proofs/verify_proofs.py) |
| **Native Android app**: Kotlin/Compose, `AAudio` WSOLA RAS, 165 Hz `MotionEvent`, `MediaPipe`/`LiteRT-LM`, `sherpa-onnx`, `SQLCipher` | **Planned**: proposed, not yet built | [`docs/03_hardware_sensors_and_ai_architecture.md`](docs/03_hardware_sensors_and_ai_architecture.md) · [`docs/05_phased_implementation_plan.md`](docs/05_phased_implementation_plan.md) |

Every interactive state in [`app/`](app/) uses **simulated in-memory data** (synthetic tremor/cadence curves, mock `ON`/`OFF` logs, and simulated safety-gate readouts). No real patient data, live sensor streams, or production data stores are used, and all iQOO 16 (`SM8975`) performance numbers are engineering estimates anchored to published reference benchmarks.

---

## The problem

People living with **Parkinson's disease (PD)**—and related cohorts including **Essential Tremor (ET)**, **Atypical Parkinsonism (MSA/PSP/CBD)**, **Post-Stroke motor/gait recovery**, and **Cerebellar Ataxia**—experience hour-by-hour motor and non-motor fluctuations that brief quarterly clinic visits cannot capture.

| Challenge | What happens at home | Impact on care & adherence |
| --- | --- | --- |
| **Missed `ON`/`OFF` dynamics** | Tremor, bradykinesia, and micrographia shift every few hours around L-DOPA doses. | Neurologists rely on noisy patient recall every 3–6 months. |
| **Costly cueing hardware** | Dedicated rhythmic cueing wearables and motion-capture rigs cost ₹25,000–₹2,50,000+. | Most Indian patients lack home gait cueing and feedback. |
| **Unsafe unsupervised rehab** | Standing or reaching tasks in cluttered, dim rooms risk falls and hip fractures. | Home exercises must fail closed when support or lighting is missing. |
| **Tremor & language barriers** | Tiny buttons, English-only menus, and cloud-only AI fail under 4–6 Hz tremor and patchy 4G. | Patients abandon logging; sensitive home video cannot be uploaded to cloud APIs. |

## The solution

**PAEORA** turns a standalone smartphone into a **100% offline, 6-module rehabilitation and self-tracking companion**: (1) adaptive music + haptic Rhythmic Auditory Stimulation (RAS), (2) support-gated room rehabilitation, (3) 165 Hz bare-finger micrographia & tremor analysis, (4) seated camera bradykinesia + voice hypophonia checks, (5) 200 Hz IMU gait/FOG + wall-adjacent balance auto-abort, and (6) cognitive, sleep, and 1-tap Rome IV non-motor tracking—all designed around tremor-tolerant `56–64 dp` controls and 5 Indian offline languages (`EN`, `HI`, `KN`, `TE`, `TA`).

---

## Inside the app workflow

The illustrative prototype ([`app/`](app/)) walks through a `<90s` daily loop and all 6 modules. Every screen below is captured directly from the [`app/`](app/) mobile preview.

<table>
<tr>
<td width="50%" valign="top">

### 1 · Check-in & medication context
**Large `56–64 dp` targets · `350 ms` debounce**

Patients tap one giant pill—`ON` (Moving Well), `OFF` (Stiff/Slow), or `DYSKINESIA`—with a 5-second Undo bar and zero tiny sliders, before starting a `<90s` guided check.

</td>
<td width="50%" align="center"><img src="artifacts/01-home.png" width="240" alt="PAEORA Home Check-In screen" /></td>
</tr>
<tr>
<td width="50%" align="center"><img src="artifacts/02-activities.png" width="240" alt="PAEORA 6-Module Activities Hub" /></td>
<td width="50%" valign="top">

### 2 · Six-module activity hub
**One task at a time · Voice or touch**

Select between **Adaptive RAS**, **Support-Gated Rehab**, **165 Hz Micrographia**, **Seated Motor & Voice**, **Gait/FOG & Balance**, or **Cognitive & Non-Motor** checks—controllable via touch or offline voice (`EN`/`HI`/`KN`/`TE`/`TA`).

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 3 · Support-gated care & safety
**Clear path + wall/table check -> Seated fallback**

Before any standing activity unlocks, PAEORA checks lighting (`TYPE_LIGHT`), floor clutter (`YOLO26n`), ordinal clearance (`Depth-Anything-V2-S`), and sturdy wall/table support. If uncertain, it **fails closed to seated mode**.

</td>
<td width="50%" align="center"><img src="artifacts/03-care.png" width="240" alt="PAEORA Care & Support Safety Gate screen" /></td>
</tr>
<tr>
<td width="50%" align="center"><img src="artifacts/04-reports.png" width="240" alt="PAEORA Longitudinal Progress Reports screen" /></td>
<td width="50%" valign="top">

### 4 · Non-diagnostic longitudinal trends
**Personal baseline deltas · Clinician discussion**

Visualizes spiral area change, 4–8 Hz tremor power, finger-tap decrement, and gait cadence across `ON`/`OFF` states—explicitly labeled as non-diagnostic self-tracking trends for clinician review.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 5 · Profile, languages & vault controls
**1 active language in RAM · Hardware-locked vault**

Switch between English, Hindi, Kannada, Telugu, and Tamil offline voice packs, toggle optional **Health Connect** or **Rear-Cam Contact PPG**, and manage consent/export/erasure (`SQLCipher` + `BiometricPrompt`).

</td>
<td width="50%" align="center"><img src="artifacts/05-profile.png" width="240" alt="PAEORA Profile & Privacy Controls screen" /></td>
</tr>
</table>

<details>
<summary><b>📱 Expand all 6 module interactive screens (<code>artifacts/06-module-3.png</code> – <code>11-module-6.png</code>)</b></summary>
<br/>
<table>
  <tr>
    <td align="center" width="33%"><b>Mod 1 · Adaptive Music RAS</b><br/><img src="artifacts/07-module-1.png" width="210" alt="Module 1 Adaptive RAS"/><br/><sub>WSOLA `±15%` BPM + `X+Z` Haptics</sub></td>
    <td align="center" width="33%"><b>Mod 2 · Support-Gated Rehab</b><br/><img src="artifacts/08-module-2.png" width="210" alt="Module 2 Support-Gated Rehab"/><br/><sub>Clear Path + Wall/Table Fallback</sub></td>
    <td align="center" width="33%"><b>Mod 3 · 165 Hz Micrographia</b><br/><img src="artifacts/06-module-3.png" width="210" alt="Module 3 Micrographia"/><br/><sub>Spiral Decrement & 4–8 Hz FFT</sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><b>Mod 4 · Seated Motor & Voice</b><br/><img src="artifacts/09-module-4.png" width="210" alt="Module 4 Seated Motor & Voice"/><br/><sub>Finger-Tap Bradykinesia + Voice SPL</sub></td>
    <td align="center" width="33%"><b>Mod 5 · Gait, FOG & Balance</b><br/><img src="artifacts/10-module-5.png" width="210" alt="Module 5 Gait & Balance"/><br/><sub>200 Hz IMU + Wall-Wobble Abort</sub></td>
    <td align="center" width="33%"><b>Mod 6 · Cognitive & Non-Motor</b><br/><img src="artifacts/11-module-6.png" width="210" alt="Module 6 Cognitive & Non-Motor"/><br/><sub>Memory, Rome IV, Optional PPG/Sleep</sub></td>
  </tr>
</table>
</details>

---

## Inside the iQOO 16

> **Every accessible iQOO 16 subsystem maps to a specific rehabilitation or safety role—with zero reliance on omitted hardware (`Barometer`, `UWB`) or restricted HALs.**

<div align="center">
<img src="research_proofs/fig3_iqoo16_sensor_module_heatmap.png" alt="iQOO 16 Sensor x PAEORA Module Utilization Matrix" width="95%" />
</div>

| iQOO 16 subsystem | Spec (verified / regional) | Proposed role in PAEORA |
| --- | --- | --- |
| **Main & Front Cameras** | 50 MP OIS (`ID 0`) + 32 MP (`ID 1`) | Fixed-FPS seated finger-tap bradykinesia (`MediaPipe Hands`), room support/clutter scan, wall-adjacent sway check, and optional fingertip **Contact PPG** (w/ LED flash). |
| **165 Hz Touch Digitizer** | 6.85″ AMOLED (`MotionEvent` + history) | Sub-6 ms bare-finger spiral & sentence kinematics (velocity, normalized jerk, area decrement, 4–8 Hz tremor). |
| **6-Axis IMU** | 200–500 Hz Accel + Gyro + Sensing Hub | Stride-cadence phase lock for RAS, 3–8 Hz Freezing-of-Gait (FOG) index, tremor PSD, and stair pitch (since **Barometer is omitted**). |
| **X+Z Dual-Axis Linear Motor** | `VibrationEffect.Composition` | Sub-10 ms tactile beat pulses (`PRIMITIVE_TICK`) for discreet RAS & FOG cueing without headphones. |
| **Multi-Mic Array** | 16–48 kHz `AudioRecord` / `AAudio` | Sustained vowel `/a/` hypophonia SPL & jitter/shimmer (`Silero VAD`), plus offline 5-language voice commands (`sherpa-onnx`). |
| **Ambient Light & Color Temp** | `TYPE_LIGHT` + AWB metadata | Pre-scan glare/low-light rejection before CV inference; circadian light hygiene & high-contrast outdoor UI trigger. |
| **3D Ultrasonic Fingerprint** | `BiometricPrompt` (`BIOMETRIC_STRONG`) | Hardware KeyStore AES-256 unlock for `SQLCipher` vault. *(Android TEE blocks raw fingerprint HR, so rear-cam Contact PPG handles optional HR/HRV.)* |
| **Hexagon NPU & Adreno 850** | `SM8975` (`LiteRT-LM` / `QNN`) | `YOLO26n` (`w8a8`) + `Depth-Anything-V2-S` on NPU; `Gemma-4-E2B-it` (`Int4`) & `MediaPipe` on Adreno `ML Drift` GPU / NPU. |
| **Oryon CPU & UFS 4.1** | `2×5.01 + 6` cores · `12/16 GB` LPDDR5X | Deterministic WSOLA audio DSP (`AAudio`), Welch FFT, dynamic 1-language `sherpa-onnx` loading, and encrypted local storage. |
| **NavIC L1/L5, BLE 6 & IR** | `CONSTELLATION_IRNSS` · `Health Connect` | Optional outdoor community gait speed (`NavIC`), ≥7-night smartwatch sleep (`Health Connect`), and zero-Wi-Fi IR light toggle. |

---

## Target architecture

> **Planned production architecture (not yet built).** Only the React/Vite illustrative demo (`app/`) and research/proof scripts (`docs/`, `research_proofs/`) exist today.

```mermaid
flowchart LR
    subgraph SENS["iQOO 16 Sensors (Android 17 API 37)"]
        TOUCH["165 Hz Touch<br/>+ getHistorySize()"]
        IMU["200–500 Hz IMU<br/>+ Sensing Hub"]
        CAM["CameraX ID 0/1<br/>Fixed 30/60 FPS"]
        MIC["Multi-Mic<br/>EN/HI/KN/TE/TA"]
    end
    subgraph DSP["Deterministic DSP & Safety Gate (Oryon CPU)"]
        KIN["Welch 4–8 Hz FFT<br/>Jerk · Freeze Index · WSOLA"]
        GATE{"Light + Support +<br/>Wobble Gate Pass?"}
    end
    subgraph AI["On-Device AI (Hexagon NPU / Adreno 850 GPU)"]
        CV["YOLO26n + DepthAnything-V2<br/>+ MediaPipe Hands/Pose"]
        SLM["Gemma-4-E2B-it (LiteRT-LM Int4)<br/>Constrained Adaptation"]
    end
    subgraph OUT["Closed-Loop Feedback & Vault"]
        RAS["AAudio + X+Z Haptics"]
        SEAT["Auto-Fallback:<br/>Seated-Only Mode"]
        DB[("SQLCipher + KeyStore<br/>Zero Cloud Video")]
    end

    TOUCH & IMU --> KIN
    CAM --> CV --> GATE
    MIC --> SLM
    KIN --> RAS
    GATE -->|No / Wobble| SEAT --> DB
    GATE -->|Yes| SLM --> DB
    KIN --> DB
```

<div align="center">
<img src="research_proofs/fig10_six_module_system_architecture.png" alt="Six-Layer PAEORA System Architecture" width="95%" />
</div>

### Safety-gating & thermal fallback hierarchy

| Tier | Trigger condition | System behavior | Compute & thermal policy |
| --- | --- | --- | --- |
| **1. Supported Standing** | `TYPE_LIGHT` pass + clear floor (`YOLO26n` / `DepthAnything`) + verified wall/table support | Unlocks wall-adjacent balance or supported standing reach; `MediaPipe Pose` monitors trunk wobble/wall-reach | `getThermalHeadroom(10) < 0.85`: full 30 FPS pose + NPU/GPU inference |
| **2. Wobble / Thermal Throttle** | Trunk wobble / wall-support contact OR `0.85 <= headroom < 0.95` | **Immediate auto-abort** of standing test (logs event) OR drops CV to 5–8 FPS with 20 ms token yield | Preserves `AAudio` WSOLA RAS + IMU cadence tracking |
| **3. Seated-Only Fallback** | Clutter, low light, missing support, Stage IV–V cohort, OR `headroom >= 0.95` | Locks standing tasks; routes strictly to **165 Hz spiral, seated finger-tap, voice, or cognitive suite** | Pauses VLM/depth loops; deterministic DSP only (`<1.5 W`) |

---

## Statistical proofs & research figures

Every chart in [`research_proofs/`](research_proofs/) is generated from **directly observed peer-reviewed data** and **executable numerical derivations** ([`verify_proofs.py`](research_proofs/verify_proofs.py))—never invented PAEORA clinical outcomes.

<table>
  <tr>
    <td width="50%" align="center">
      <b>Published Clinical & Digital Effect Sizes</b><br/>
      <img src="research_proofs/fig1_clinical_effect_sizes_forest.png" width="100%" alt="Published Clinical Effect Sizes"/>
      <sub>External RCT & meta-analysis benchmarks: <code>Porciuncula 2025 d=1.20</code>, <code>Catalogna 2026 d=1.22</code>, <code>Leung 2015 g=0.74</code>, <code>Mijnsbergen 2026</code>.</sub>
    </td>
    <td width="50%" align="center">
      <b>Digital Biomarker & Contact-PPG Validation</b><br/>
      <img src="research_proofs/fig2_diagnostic_accuracy_comparison.png" width="100%" alt="Digital Biomarker Validation"/>
      <sub>Handwriting CNN <code>91%</code> (<code>Asci 2025</code>), 60 Hz finger-drawing <code>91.2%</code> (<code>Zhu 2025</code>), FOG <code>95% spec</code> (<code>Capecci 2016</code>), Rear-Cam PPG <code>r=0.997</code> (<code>Yan 2017</code>).</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <b>Safety Support-Gate & Thermal Tiers</b><br/>
      <img src="research_proofs/fig8_safety_support_gate_decision_tree.png" width="100%" alt="Safety Support Gate Decision Tree"/>
      <sub>Fail-closed support gating + Android 17 <code>getThermalHeadroom(10)</code> governance.</sub>
    </td>
    <td width="50%" align="center">
      <b>LPDDR5X Memory Roofline & RAM Budget</b><br/>
      <img src="research_proofs/fig14_memory_bandwidth_roofline_and_ram_budget.png" width="100%" alt="Memory Roofline and RAM Budget"/>
      <sub>Analytical bandwidth bounds (~84.8 GB/s peak) & dynamic 1-language RAM budget.</sub>
    </td>
  </tr>
</table>

<details>
<summary><b>📊 Expand all remaining 11 statistical, DSP, epidemiology & cross-disorder figures (<code>fig4</code>–<code>fig7</code>, <code>fig9</code>, <code>fig11</code>–<code>fig13</code>, <code>fig15</code>–<code>fig16</code>)</b></summary>
<br/>
<table>
  <tr>
    <td width="50%" align="center"><b>Fig 4 · Model Footprint vs. Latency</b><br/><img src="research_proofs/fig4_on_device_model_footprint_latency.png" width="100%"/></td>
    <td width="50%" align="center"><b>Fig 5 · Gait & RAS Meta-Analysis</b><br/><img src="research_proofs/fig5_gait_ras_meta_analysis.png" width="100%"/></td>
  </tr>
  <tr>
    <td width="50%" align="center"><b>Fig 6 · Epidemiology & India Burden</b><br/><img src="research_proofs/fig6_epidemiology_and_burden_india.png" width="100%"/></td>
    <td width="50%" align="center"><b>Fig 7 · DSP Signal-Processing Pipelines</b><br/><img src="research_proofs/fig7_dsp_signal_processing_pipelines.png" width="100%"/></td>
  </tr>
  <tr>
    <td width="50%" align="center"><b>Fig 9 · Multilingual ASR & CV Benchmarks</b><br/><img src="research_proofs/fig9_asr_multilingual_and_cv_benchmarks.png" width="100%"/></td>
    <td width="50%" align="center"><b>Fig 11 · Cross-Condition Biomarker Heatmap</b><br/><img src="research_proofs/fig11_cross_condition_biomarker_heatmap.png" width="100%"/></td>
  </tr>
  <tr>
    <td width="50%" align="center"><b>Fig 12 · Nyquist & Tremor PSD Proof</b><br/><img src="research_proofs/fig12_nyquist_sampling_and_tremor_psd_proof.png" width="100%"/></td>
    <td width="50%" align="center"><b>Fig 13 · WSOLA & Freeze-Index DSP Proof</b><br/><img src="research_proofs/fig13_wsola_and_freeze_index_dsp_proof.png" width="100%"/></td>
  </tr>
  <tr>
    <td width="50%" align="center"><b>Fig 15 · Acoustic SPL & Contact-PPG Filter</b><br/><img src="research_proofs/fig15_acoustic_spl_distance_and_ppg_filter_proof.png" width="100%"/></td>
    <td width="50%" align="center"><b>Fig 16 · Evidence Pyramid & Coverage</b><br/><img src="research_proofs/fig16_evidence_pyramid_and_literature_coverage.png" width="100%"/></td>
  </tr>
</table>
</details>

To reproduce all numerical proofs locally:

```powershell
Push-Location .\research_proofs
uv run --with numpy --with matplotlib --with scipy python -B verify_proofs.py
Pop-Location
```

---

## Tech stack

### Implemented in this repository

| Component | Details | Source |
| --- | --- | --- |
| **Illustrative mobile demo** | React + Vite interactive UI prototype simulating all 6 modules, `ON`/`OFF` check-ins, and safety gates in-memory. | [`app/`](app/) · [`artifacts/`](artifacts/) |
| **Research & mathematical proofs** | 11 core research docs + 4 Python figure generators + 1 numerical proof suite (`numpy`, `scipy`, `matplotlib`). | [`docs/`](docs/) · [`research_proofs/`](research_proofs/) |

### Planned for the native Android build (concept only)

- **App & NDK:** Native Kotlin + Jetpack Compose + C++20 JNI (`compileSdk = 37` / Android 17, `minSdk = 31`, `useLegacyPackaging = true`, `<uses-feature android:name="android.hardware.npu" android:required="false" />`)
- **On-device AI & CV:** `LiteRT-LM` (`Gemma-4-E2B-it` Int4 on Adreno `ML Drift` GPU / Hexagon NPU), `YOLO26n` (`w8a8`), `Depth-Anything-V2-Small`, `MediaPipe Hands/Pose`, `sherpa-onnx` (`Moonshine-Base` + `IndicConformer` + `Piper VITS`)
- **Audio, persistence & privacy:** `Google Oboe` (`AAudio` WSOLA), `SQLCipher` + Android KeyStore (`BiometricPrompt`), zero cloud video upload

---

## Sources & references

| Reference | Scope in PAEORA |
| --- | --- |
| [Catalogna et al. (2026), *Brain Commun.* `fcag148`](https://academic.oup.com/braincomms/article/8/3/fcag148/8684910) | Multimodal digital rehab + L-DOPA RCT (`n = 42`, `d = 1.22`, thalamocortical connectivity) |
| [Porciuncula et al. (2025), `PMID: 40301366`](https://pubmed.ncbi.nlm.nih.gov/40301366/) · [Ye et al. (2022), `PMID: 35968291`](https://pubmed.ncbi.nlm.nih.gov/35968291/) | Autonomous music RAS RCT (`N = 41`, `d = 1.20`) & 18-RCT meta-analysis (`n = 774`) |
| [Cochen De Cock et al. (2021), `PMID: 33981279`](https://pubmed.ncbi.nlm.nih.gov/33981279/) | *BeatWalk* smartphone phase-vocoder RAS (`n = 45`, `p = 0.01` 6MWT & falls) |
| [Nuic et al. (2024), `PMID: 37691341`](https://pubmed.ncbi.nlm.nih.gov/37691341/) | Phase II exergaming RCT (`N = 50`, SWST NS `p = 0.61`—guards against overclaiming) |
| [Asci et al. (2025), `PMID: 40622366`](https://pubmed.ncbi.nlm.nih.gov/40622366/) · [Zhu et al. (2025), `PMID: 40658696`](https://pubmed.ncbi.nlm.nih.gov/40658696/) | Micrographia CNN (`N = 82`, `91%`) & 60 Hz bare-finger smartphone `1D-CNN+BiGRU` (`91.2%`) |
| [Perera et al. (2019), `PMID: 30776378`](https://pubmed.ncbi.nlm.nih.gov/30776378/) · [Zhu et al. (2023), `PMID: 37341660`](https://pubmed.ncbi.nlm.nih.gov/37341660/) | Proves direct passive rigidity needs force transducer; CV active proxy reaches `ICC 0.60–0.70` |
| [Pecoraro et al. (2026), `PMID: 41420441`](https://pubmed.ncbi.nlm.nih.gov/41420441/) · [Ozinga et al. (2017), `PMID: 28527232`](https://pubmed.ncbi.nlm.nih.gov/28527232/) | MediaPipe finger-tapping (`AUC 0.93`) & 100 Hz mobile sway (`N = 54`, `p < 0.01`) |
| [Mijnsbergen et al. (2026), `PMID: 42425997`](https://pubmed.ncbi.nlm.nih.gov/42425997/) · [Yan et al. (2017), `PMID: 28288955`](https://pubmed.ncbi.nlm.nih.gov/28288955/) | 70-study sleep actigraphy meta-analysis (`≥7 nights`) & rear-cam Contact PPG (`r = 0.997`) |
| [Goldman et al. (2024), `PMC10836578`](https://pmc.ncbi.nlm.nih.gov/articles/PMC10836578/) · [Sun et al. (2024), `PMID: 40039724`](https://pubmed.ncbi.nlm.nih.gov/40039724/) | International PD rehab consensus & cross-disorder stroke/ET/ataxia validation (`PMID: 29481820`, `34809610`) |

---

## Business model & commercial strategy

> **Strategic hypothesis (not yet market-validated):** The commercial value is not six isolated app features, but a unified, consent-governed **longitudinal patient record and clinician workflow** ([`docs/product/01_business_model.md`](docs/product/01_business_model.md)).

<div align="center">
<img src="artifacts/product/business-model-pillars.svg" alt="PAEORA B2B2C + SaaS + Research Business Model Architecture" width="100%" />
</div>

### Revenue model: B2B2C + Clinic SaaS + Research

| Pillar | Tier | Illustrative Price | Target & Scope |
| --- | --- | --- | --- |
| **PAEORA Clinical** *(Primary revenue)* | **Starter / Growth / Enterprise** | `₹2,999–₹4,999` · `₹7,999–₹12,999/mo` · `Custom` | Solo neurology practices, rehab clinics, and multi-site hospitals: patient roster, longitudinal timelines, assigned home tasks, and exportable visit summaries. |
| **PAEORA Patient** *(Free-to-start B2C)* | **Basic / Plus / Family** | `Free` · `₹199–₹299/mo` · `₹399–₹599/mo` | Essential medication reminders, safety checks, and care records **remain free forever**; paid tiers cover advanced longitudinal trends and multi-caregiver coordination. |
| **PAEORA Research** *(Governed)* | **Institutional Contracts** | Study-specific | Universities & clinical trials: ethics-approved, consent-governed longitudinal exports with audit trails and quality flags. **Zero sale of identifiable data or health ads.** |

---

## Condition expansion & product roadmap

Parkinson's disease is the **primary validated target**. Rather than hard-coding all six modules for every condition, PAEORA uses a **Condition-Configuration Layer** ([`docs/product/02_expanded_neurological_conditions.md`](docs/product/02_expanded_neurological_conditions.md)) so clinicians enable only safe, protocol-reviewed modules per cohort.

<div align="center">
<img src="artifacts/product/condition-expansion-map.svg" alt="PAEORA Condition-Configuration Layer and Expansion Tiers" width="100%" />
</div>

<br/>

<div align="center">
<img src="artifacts/product/phased-delivery-roadmap.svg" alt="PAEORA Phased Product Delivery Roadmap Phase 0 to Phase 6" width="100%" />
</div>

<details>
<summary><b>Explore the full Product &amp; Governance Documentation Pack (docs/product/)</b></summary>

| Document | Scope |
| --- | --- |
| [`01_business_model.md`](docs/product/01_business_model.md) | B2B2C + SaaS + Research strategy, pricing hypotheses, stakeholder map, GTM phases |
| [`02_expanded_neurological_conditions.md`](docs/product/02_expanded_neurological_conditions.md) | Tier 1–3 neurological expansion candidates (MS, HD, CP, TBI, DCD, ALS) & condition-config layer |
| [`03_presentation_deck_guidelines.md`](docs/product/03_presentation_deck_guidelines.md) | Pitch-deck narrative, slide-by-slide structure, and clinical claims guardrails |
| [`04_demo_video_plan_and_script.md`](docs/product/04_demo_video_plan_and_script.md) | Scripted walkthrough, shot list, pacing, and production checklist |
| [`05_clinical_safety_privacy_and_validation.md`](docs/product/05_clinical_safety_privacy_and_validation.md) | Safety boundaries, data governance, IRB/pilot validation plan, and claims policy |
| [`06_product_roadmap_and_acceptance_criteria.md`](docs/product/06_product_roadmap_and_acceptance_criteria.md) | Phase 0–6 delivery plan, feature status rubric, and demo acceptance checklist |

</details>

---

## Brand identity & visual assets

PAEORA's medical-tech visual system combines **Deep Navy (`#0B2545`)**, **Cyan-Teal (`#00B4D8`)**, **Emerald (`#10B981`)**, and **Neural Violet (`#7C3AED`)** across light, dark, and monochrome lockups.

<div align="center">
<img src="artifacts/brand/paeora-banner-wave.png" alt="PAEORA Wave Banner — Smarter Care. Brighter Tomorrow." width="100%" />
</div>

<br/>

<table>
<tr>
<td width="50%" align="center" valign="middle">
<img src="artifacts/brand/paeora-logo-light.png" alt="PAEORA Primary Logo (Light)" width="85%" /><br/>
<sub><b>Primary Light Lockup</b> · Branding Sheet 2</sub>
</td>
<td width="50%" align="center" valign="middle">
<img src="artifacts/brand/paeora-logo-dark.png" alt="PAEORA Dark Mode Logo" width="85%" /><br/>
<sub><b>Dark Mode Lockup</b> · Branding Sheet 2</sub>
</td>
</tr>
</table>

<details>
<summary><b>View complete Branding Asset Sheets 1 & 2 + animated telemetry banner</b></summary>

<br/>

| Asset | Source |
| --- | --- |
| **Brand Asset Sheet 1** (App Icon `1024×1024`, README Header `2304×768`, Light/Dark Logos, Favicon) | [`artifacts/PAEORA Medical-Tech Brand Asset Sheet-1.png`](artifacts/PAEORA%20Medical-Tech%20Brand%20Asset%20Sheet-1.png) |
| **Brand Asset Sheet 2** (App Icon, Wave Banner `1920×640`, Horizontal Tagline, Monochrome Light/Dark) | [`artifacts/PAEORA Branding Asset Sheet-2.png`](artifacts/PAEORA%20Branding%20Asset%20Sheet-2.png) |
| **Animated RAS Waveform Banner** (Self-contained pulsing SVG) | [`artifacts/paeora-hero.svg`](artifacts/paeora-hero.svg) |

<img src="artifacts/PAEORA%20Medical-Tech%20Brand%20Asset%20Sheet-1.png" alt="PAEORA Medical-Tech Brand Asset Sheet 1" width="100%" />
<br/><br/>
<img src="artifacts/PAEORA%20Branding%20Asset%20Sheet-2.png" alt="PAEORA Branding Asset Sheet 2" width="100%" />

</details>

---

## Team

<div align="center">

**Team HUSS HUSS**  
**Baratam Praneeth Gupta** · **Meghana** · **Sri Vastava Sri Harsha Gampa**

Round 1 Concept & Research Submission for **iQOO Builders Cup 2026** (`HealthTech` Track).

</div>
