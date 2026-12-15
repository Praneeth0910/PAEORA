<div align="center">

<img src="artifacts/paeora-hero.svg" alt="PAEORA animated telemetry and rhythmic waveform banner" width="100%" />

<h1><img src="artifacts/brand/paeora-app-icon.png" alt="PAEORA Logo" width="46" align="absmiddle" />&nbsp;&nbsp;PAEORA</h1>

### Smarter Care. Brighter Tomorrow. · built for the **iQOO 16**

**Turn a single offline smartphone into a safe, 90-second-a-day Parkinson's rehab coach and symptom diary—built for patients and caregivers between 15-minute doctor visits.**

<sub>**iQOO Builders Cup 2026** (`HealthTech` Track) · Round 1 Concept &amp; Interactive Prototype · Team **HUSS HUSS**</sub>

<table>
  <tr>
    <td align="center" width="25%">
      <a href="https://paeora-architecture-ui-ux-blueprint.ai.studio" target="_blank"><img src="https://img.shields.io/badge/Live_App-Try_Prototype-10B981?style=for-the-badge&labelColor=0B2545" alt="Live App" /></a><br/>
      <sub><a href="https://paeora-architecture-ui-ux-blueprint.ai.studio" target="_blank"><b>Open Interactive Web App</b></a></sub>
    </td>
    <td align="center" width="25%">
      <a href="https://drive.google.com/file/d/1SUDW8LQmefOWaWtFBYjZ3yPGIHVFQBaF/view?usp=sharing" target="_blank"><img src="https://img.shields.io/badge/Demo_Video-Watch_Now-FFC328?style=for-the-badge&labelColor=0B2545" alt="Demo Video" /></a><br/>
      <sub><a href="https://drive.google.com/file/d/1SUDW8LQmefOWaWtFBYjZ3yPGIHVFQBaF/view?usp=sharing" target="_blank"><b>Watch 2-Min Walkthrough</b></a></sub>
    </td>
    <td align="center" width="25%">
      <a href="https://docs.google.com/presentation/d/18WNfAp8OKfYKyXHjtdKpT25YMjbGk2x4/edit?usp=sharing&ouid=101609009754627300511&rtpof=true&sd=true" target="_blank"><img src="https://img.shields.io/badge/Pitch_Deck-View_PPT-00B4D8?style=for-the-badge&labelColor=0B2545" alt="Pitch Deck (PPT)" /></a><br/>
      <sub><a href="https://docs.google.com/presentation/d/18WNfAp8OKfYKyXHjtdKpT25YMjbGk2x4/edit?usp=sharing&ouid=101609009754627300511&rtpof=true&sd=true" target="_blank"><b>View Slide Deck (PPT)</b></a></sub>
    </td>
    <td align="center" width="25%">
      <a href="https://docs.google.com/document/d/1xnYYaIlCEE5h8-L0Yfrvn29vsvmI5NlW/edit?usp=sharing&ouid=101609009754627300511&rtpof=true&sd=true" target="_blank"><img src="https://img.shields.io/badge/Idea_Doc-Read_Doc-7C3AED?style=for-the-badge&labelColor=0B2545" alt="Idea Doc" /></a><br/>
      <sub><a href="https://docs.google.com/document/d/1xnYYaIlCEE5h8-L0Yfrvn29vsvmI5NlW/edit?usp=sharing&ouid=101609009754627300511&rtpof=true&sd=true" target="_blank"><b>Read Full Proposal</b></a></sub>
    </td>
  </tr>
</table>
<img src="artifacts/brand/paeora-banner-header.png" alt="PAEORA — Smarter Care. Brighter Tomorrow. Header Banner" width="100%" />

[The Gap](#the-gap-between-15-minute-clinic-visits) · [6 Modules](#90-seconds-a-day-the-6-care-modules) · [Status](#project-status-read-this-first) · [iQOO 16 Hardware](#inside-the-iqoo-16) · [App Screens](#inside-the-app-workflow) · [Architecture & Safety](#target-architecture--safety) · [Statistical Proofs](#statistical-proofs--research-figures) · [Tech Stack](#tech-stack) · [Business Model](#business-model--commercial-strategy) · [Roadmap](#condition-expansion--product-roadmap) · [Sources](#sources--references)

</div>

---

## The Gap Between 15-Minute Clinic Visits

Meet **Ramesh** and his daughter **Priya** (the demo persona inside [`app/`](app/)). Ramesh lives with **Parkinson's disease (PD)** and sees his neurologist for **15 minutes once every 3 to 6 months**.

At **10:00 AM**, after his Levodopa/Carbidopa dose kicks in, Ramesh moves well and can button his shirt. By **2:00 PM**, the dose wears off—his handwriting shrinks, his voice softens, and his feet suddenly feel glued to the hallway floor. When the doctor asks *"How have the last three months been?"*, Priya and Ramesh have to guess from memory.

| What happens at home | Why existing tools fail | How PAEORA fixes it (100% offline) |
| --- | --- | --- |
| **Missed `ON` / `OFF` swings** | Brief quarterly visits miss hour-by-hour motor & non-motor changes around L-DOPA doses. | Giant 1-tap `ON`/`OFF`/`DYSKINESIA` check-in + `<90s` objective trends for the doctor. |
| **₹25,000–₹2,50,000+ wearables** | Dedicated gait-cueing hardware & motion-capture rigs are unaffordable for most Indian families. | Turns a single **iQOO 16** into an adaptive music + haptic cueing & biomarker tool. |
| **Unsafe unsupervised rehab** | Standing exercises in dim, cluttered rooms risk falls and hip fractures. | **3-Gate Room Check** (`≥50 lux`, floor clutter, wall/table support) fails closed to **Seated-Only Mode**. |
| **Tremor, language & privacy barriers** | Tiny buttons, English-only menus, and cloud video uploads fail under 4–6 Hz tremor and patchy 4G. | Tremor-tolerant `56–64 dp` UI, **5 Indian offline languages** (`EN/HI/KN/TE/TA`), zero cloud video. |

<div align="center">
<img src="research_proofs/fig6_epidemiology_and_burden_india.png" alt="Epidemiology and Neurological Burden in India" width="95%" />
<br/>
<sub><b>Figure 6 · Epidemiology &amp; India Burden:</b> Global &amp; Indian Parkinson's prevalence, caregiver burden, and the specialist-to-patient gap driving offline home-rehab demand.</sub>
</div>

---

## 90 Seconds a Day: The 6 Care Modules

Ramesh taps one giant button—**Moving Well (`ON`)**, **Stiff / Slow (`OFF`)**, or **Involuntary Movements (`DYSKINESIA`)**—and runs any quick guided check:

| Module | What the patient does | How PAEORA helps (100% offline) |
| --- | --- | --- |
| **1 · Walk to the Beat** | Walks while listening to favorite music or feeling gentle phone vibrations | Locks tempo (`±15%` WSOLA + `X+Z` haptics) to real stride cadence to unstick frozen steps |
| **2 · Safe Room Check** | Points the phone camera at the exercise space before standing | Verifies lighting, floor clearance & sturdy wall/table support—**switches to seated mode if unsafe** |
| **3 · 20-Second Finger Spiral** | Draws a spiral on the screen with a bare finger | Uses the `165 Hz` touch digitizer to track shrinking handwriting (micrographia) & `4–8 Hz` tremor |
| **4 · Seated Tap & Voice** | Taps thumb and finger on camera and says *"Aaaah"* for 5 seconds | Tracks finger-tap slowness (bradykinesia) and voice softness (hypophonia) safely from a chair |
| **5 · Pocket Walk & Wall Balance** | Walks with the phone in a pocket, or stands beside a wall | Detects Freezing of Gait (`3–8 Hz / 0.5–3 Hz`) and **auto-aborts** balance checks on trunk wobble |
| **6 · Memory, Sleep & Comfort** | 1-tap mood, Rome IV digestion, sleep, and quick memory check-ins | Captures invisible non-motor symptoms + optional rear-camera fingertip heart rate (`Contact PPG`) |

> **Why Patients & Caregivers Trust PAEORA**
> - **100% Offline & Zero Cloud Video:** Camera frames and voice PCM stay strictly in volatile RAM; structured trends live in a biometric-locked `SQLCipher` vault.
> - **Fail-Closed Safety First:** No AI/LLM can override deterministic light, clutter, support, or wobble gates—uncertain environments lock to **Seated-Only Safe Mode**.
> - **Built for Shaky Hands & Regional Languages:** `56–64 dp` targets, `350 ms` debounce, 5-second Undo, and offline `EN / HI / KN / TE / TA` voice control.
> - **Honest Clinical Guardrails:** Strictly a **non-diagnostic physiotherapy adjunct**—never modifies medication dosages, never claims passive rigidity from camera FPS, and never claims dopamine regeneration.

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

## Inside the iQOO 16

> **Every accessible iQOO 16 subsystem maps to a specific rehabilitation or safety role—with zero reliance on omitted hardware (`Barometer`, `UWB`) or restricted HALs.**

<div align="center">
<img src="research_proofs/fig3_iqoo16_sensor_module_heatmap.png" alt="iQOO 16 Sensor x PAEORA Module Utilization Matrix" width="95%" />
</div>

| iQOO 16 subsystem | Spec (verified / regional) | Proposed role in PAEORA |
| --- | --- | --- |
| **Main & Front Cameras** | 50 MP OIS (`ID 0`) + 32 MP (`ID 1`) | Fixed-FPS (`30/60 fps`) seated finger-tap bradykinesia (`MediaPipe Hands`), room support/clutter scan, wall-adjacent sway check, and optional fingertip **Contact PPG** (w/ LED flash). |
| **165 Hz Touch Digitizer** | 6.85″ AMOLED (`MotionEvent` + history) | Sub-6 ms (`~6.06 ms`) bare-finger spiral & sentence kinematics (velocity, normalized jerk, area decrement, `4–8 Hz` tremor). |
| **6-Axis IMU** | 200–500 Hz Accel + Gyro + Sensing Hub | Stride-cadence phase lock for RAS, `3–8 Hz` Freezing-of-Gait (FOG) index, tremor PSD, and stair pitch (since **Barometer is omitted**). |
| **X+Z Dual-Axis Linear Motor** | `VibrationEffect.Composition` | Sub-10 ms tactile beat pulses (`PRIMITIVE_TICK`) for discreet RAS & FOG cueing without headphones. |
| **Multi-Mic Array** | 16–48 kHz `AudioRecord` / `AAudio` | Sustained vowel `/a/` hypophonia SPL & jitter/shimmer (`Silero VAD`), plus offline 5-language voice commands (`sherpa-onnx`). |
| **Ambient Light & Color Temp** | `TYPE_LIGHT` + AWB metadata | Pre-scan glare/low-light rejection (`≥50 lux`) before CV inference; circadian light hygiene & high-contrast outdoor UI trigger. |
| **3D Ultrasonic Fingerprint** | `BiometricPrompt` (`BIOMETRIC_STRONG`) | Hardware KeyStore AES-256 unlock for `SQLCipher` vault. *(Android TEE blocks raw fingerprint HR, so rear-cam Contact PPG handles optional HR/HRV.)* |
| **Hexagon NPU & Adreno 850** | `SM8975` (`LiteRT-LM` / `QNN`) | `YOLO26n` (`w8a8`) + `Depth-Anything-V2-S` on NPU; `Gemma-4-E2B-it` (`Int4`) & `MediaPipe` on Adreno `ML Drift` GPU / NPU. |
| **Oryon CPU & UFS 4.1** | `2×5.01 + 6` cores · `12/16 GB` LPDDR5X | Deterministic WSOLA audio DSP (`AAudio`), Welch FFT, dynamic 1-language `sherpa-onnx` loading, and encrypted local storage. |
| **NavIC L1/L5, BLE 6 & IR** | `CONSTELLATION_IRNSS` · `Health Connect` | Optional outdoor community gait speed (`NavIC`), `≥7`-night smartwatch sleep (`Health Connect`), and zero-Wi-Fi IR light toggle. |

---

## Inside the app workflow

Every screen below is captured directly from the [`app/`](app/) mobile preview (with AI Studio chrome cropped cleanly). **All data shown is simulated for Round 1 demonstration.**

<table>
<tr>
<td width="50%" valign="top">

### 1 · Daily Home & Next Dose
**`Good evening, Ramesh` · `1 / 6` Care Progress**

Shows today's completion progress (`1 / 6`), a giant `Start Daily Check-In` button, and the next pending medication card (`Levodopa / Carbidopa`) at a glance.

</td>
<td width="50%" align="center"><img src="artifacts/01-home.png" width="230" alt="PAEORA Daily Home and Next Dose screen" /></td>
</tr>
<tr>
<td width="50%" align="center"><img src="artifacts/02-activities.png" width="230" alt="PAEORA ON/OFF/DYSKINESIA State and 6-Module Activities Hub" /></td>
<td width="50%" valign="top">

### 2 · `ON / OFF / DYSKINESIA` State & 6-Module Hub
**Tremor-tolerant `56–64 dp` targets · Voice or touch**

Ramesh logs his current medication state (`ON`, `OFF`, or `DYSKINESIA`) with a 5-second Undo bar, then picks any of the 6 guided modules via touch or offline voice (`EN/HI/KN/TE/TA`).

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 3 · Versioned Medication Schedule
**`Levodopa / Carbidopa` · `"PAEORA never modifies dosages"`**

Tracks scheduled doses (`Taken` / `Pending` / `Missed`) with clear timestamps and an explicit clinical boundary: PAEORA only tracks adherence and **never adjusts prescriptions**.

</td>
<td width="50%" align="center"><img src="artifacts/03-care.png" width="230" alt="PAEORA Versioned Medication Schedule screen" /></td>
</tr>
<tr>
<td width="50%" align="center"><img src="artifacts/04-reports.png" width="230" alt="PAEORA Clinician Summary and Trend Separation screen" /></td>
<td width="50%" valign="top">

### 4 · Clinician Summary & Trend Separation
**Personal baseline deltas · Non-diagnostic**

Separates medication adherence, `ON`/`OFF` motor trends (spiral area, `4–8 Hz` tremor, tap decrement, gait cadence), and non-motor logs for 15-minute neurologist reviews.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 5 · Patient Profile, Language & Emergency Contact
**1 active language in RAM · Local vault controls**

Switch between `English`, `Hindi`, `Kannada`, `Telugu`, and `Tamil` offline voice packs, configure Priya's emergency contact, and manage `SQLCipher` consent/export/erasure.

</td>
<td width="50%" align="center"><img src="artifacts/05-profile.png" width="230" alt="PAEORA Patient Profile, Language and Emergency Contact screen" /></td>
</tr>
</table>

### All 6 Interactive Module Screens (from `app/` mobile preview)

<table>
  <tr>
    <td align="center" width="33%"><b>Mod 1 · Adaptive Music RAS</b><br/><img src="artifacts/07-module-1.png" width="220" alt="Module 1 Adaptive RAS"/><br/><sub>WSOLA `±15%` BPM + `X+Z` Haptics</sub></td>
    <td align="center" width="33%"><b>Mod 2 · Safe Rehab (3-Gate Check)</b><br/><img src="artifacts/08-module-2.png" width="220" alt="Module 2 3-Gate Environment Readiness Check"/><br/><sub>3-Gate Readiness → `SEATED-ONLY SAFE MODE`</sub></td>
    <td align="center" width="33%"><b>Mod 3 · 165 Hz Micrographia</b><br/><img src="artifacts/06-module-3.png" width="220" alt="Module 3 Micrographia"/><br/><sub>Spiral Decrement &amp; `4–8 Hz` FFT</sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><b>Mod 4 · Seated Motor &amp; Voice</b><br/><img src="artifacts/09-module-4.png" width="220" alt="Module 4 Seated Motor and Voice"/><br/><sub>Finger-Tap Bradykinesia + Voice SPL</sub></td>
    <td align="center" width="33%"><b>Mod 5 · Gait, FOG &amp; Balance</b><br/><img src="artifacts/10-module-5.png" width="220" alt="Module 5 Gait and Balance"/><br/><sub>200 Hz IMU + Wall-Wobble Abort</sub></td>
    <td align="center" width="33%"><b>Mod 6 · Cognitive &amp; Non-Motor</b><br/><img src="artifacts/11-module-6.png" width="220" alt="Module 6 Cognitive and Non-Motor"/><br/><sub>Memory, Rome IV, Optional PPG/Sleep</sub></td>
  </tr>
</table>

---

## Target architecture & safety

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
        GATE{"Light ≥50 lux + Support +<br/>Wobble Gate Pass?"}
    end
    subgraph AI["On-Device AI (Hexagon NPU / Adreno 850 GPU)"]
        CV["YOLO26n + DepthAnything-V2<br/>+ MediaPipe Hands/Pose"]
        SLM["Gemma-4-E2B-it (LiteRT-LM Int4)<br/>Constrained Adaptation"]
    end
    subgraph OUT["Closed-Loop Feedback & Vault"]
        RAS["AAudio + X+Z Haptics"]
        SEAT["Auto-Fallback:<br/>Seated-Only Safe Mode"]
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

### Deterministic Physical Safety Gate (Dominates All AI)

No generative model (`Gemma-4-E2B-it`) may alter safety posture. Standing tasks unlock **only** if all deterministic checks pass:
- **Environment Gate:** `TYPE_LIGHT ≥ 50 lux`, Laplacian sharpness pass, `YOLO26n` floor-hazard clear, `Depth-Anything-V2-Small` ordinal clearance, and verified sturdy wall/table support.
- **Active Wobble Auto-Abort:** Mode 5A trunk tilt `>12°` / wall-reach reflex or Mode 5B `CC-PSI` sway `>45°/s` sustained `>250 ms` immediately aborts the standing task and logs the event.
- **Fail-Closed Fallback:** Any uncertainty, clutter, Stage IV–V cohort, or JSON-parse failure locks to **Seated-Only Safe Mode** (`165 Hz` spiral, seated finger-tap, voice, cognitive suite).

### 3-Tier `ThermalMemoryGovernor` (`PowerManager.getThermalHeadroom(10)`)

| Tier | Headroom Condition | System & Compute Policy | Audio / IMU Guarantee |
| --- | --- | --- | --- |
| **Tier 1 · Nominal** | `< 0.85` | **Full `60 fps` CV + VLM (`Gemma-4-E2B-it`) + RAS** | Full deterministic DSP + NPU/GPU inference |
| **Tier 2 · Elevated** | `0.85 – 0.95` | **`30 fps` CV, inter-token yield, pause VLM** | Preserves `AAudio` WSOLA RAS + `200 Hz` IMU cadence |
| **Tier 3 · Critical** | `>= 0.95` | **Pause CV / VLM / RAG; DSP-only IMU + Audio cooldown** | Zero thermal risk; deterministic DSP only |

---

## Statistical proofs & research figures

Every chart in [`research_proofs/`](research_proofs/) is generated from **directly observed peer-reviewed data** and **executable numerical derivations** ([`verify_proofs.py`](research_proofs/verify_proofs.py))—never invented PAEORA clinical outcomes. *(Note: `fig3` is in [Inside the iQOO 16](#inside-the-iqoo-16), `fig6` in [The Gap](#the-gap-between-15-minute-clinic-visits), `fig10` in [Architecture](#target-architecture--safety), and `fig11` in [Condition Expansion](#condition-expansion--product-roadmap)—all 16 figures are visible inline.)*

### 1 · Clinical Outcomes, Meta-Analyses & Digital Biomarker Validation

<table>
  <tr>
    <td width="50%" align="center">
      <b>Fig 1 · Published Clinical &amp; Digital Effect Sizes</b><br/>
      <img src="research_proofs/fig1_clinical_effect_sizes_forest.png" width="100%" alt="Published Clinical Effect Sizes"/>
      <sub>RCT &amp; meta-analysis benchmarks: <code>Porciuncula 2025 d=1.20</code> (N=41), <code>Catalogna 2026 d=1.22</code> (n=42), <code>Leung 2015 g=0.74</code>, <code>Mijnsbergen 2026</code>.</sub>
    </td>
    <td width="50%" align="center">
      <b>Fig 5 · Gait &amp; RAS Meta-Analysis (18 RCTs, n = 774)</b><br/>
      <img src="research_proofs/fig5_gait_ras_meta_analysis.png" width="100%" alt="Gait and RAS Meta-Analysis"/>
      <sub>Rhythmic Auditory Stimulation improves gait speed, stride length &amp; UPDRS-III (<code>Ye 2022</code>, <code>BeatWalk 2021 p=0.01</code>).</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <b>Fig 2 · Digital Biomarker &amp; Contact-PPG Validation</b><br/>
      <img src="research_proofs/fig2_diagnostic_accuracy_comparison.png" width="100%" alt="Digital Biomarker Validation"/>
      <sub>Handwriting CNN <code>91%</code> (<code>Asci 2025</code>), 60 Hz finger-drawing <code>91.2%</code> (<code>Zhu 2025</code>), FOG <code>95% spec</code> (<code>Capecci 2016</code>), Rear-Cam PPG <code>r=0.997</code> (<code>Yan 2017</code>).</sub>
    </td>
    <td width="50%" align="center">
      <b>Fig 16 · Evidence Pyramid &amp; Literature Coverage</b><br/>
      <img src="research_proofs/fig16_evidence_pyramid_and_literature_coverage.png" width="100%" alt="Evidence Pyramid and Literature Coverage"/>
      <sub>Distribution of peer-reviewed RCTs, meta-analyses, and validation cohorts backing each PAEORA module.</sub>
    </td>
  </tr>
</table>

### 2 · DSP Signal-Processing, Nyquist & Acoustic/PPG Proofs

<table>
  <tr>
    <td width="50%" align="center">
      <b>Fig 7 · DSP Signal-Processing Pipelines</b><br/>
      <img src="research_proofs/fig7_dsp_signal_processing_pipelines.png" width="100%" alt="DSP Signal Processing Pipelines"/>
      <sub>End-to-end deterministic pipelines for WSOLA audio, 165 Hz spiral kinematics, 200 Hz IMU FOG, and voice/PPG.</sub>
    </td>
    <td width="50%" align="center">
      <b>Fig 12 · Nyquist Sampling &amp; Tremor PSD Proof</b><br/>
      <img src="research_proofs/fig12_nyquist_sampling_and_tremor_psd_proof.png" width="100%" alt="Nyquist Sampling and Tremor PSD Proof"/>
      <sub>Proves <code>165 Hz</code> touch (&gt;20× Nyquist for 4–8 Hz tremor) &amp; Welch PSD separation without aliasing.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <b>Fig 13 · WSOLA &amp; Freeze-Index DSP Proof</b><br/>
      <img src="research_proofs/fig13_wsola_and_freeze_index_dsp_proof.png" width="100%" alt="WSOLA and Freeze-Index DSP Proof"/>
      <sub>Pitch-preserving <code>±15%</code> tempo scaling + <code>3–8 Hz / 0.5–3 Hz</code> Freeze Index power ratio separation.</sub>
    </td>
    <td width="50%" align="center">
      <b>Fig 15 · Acoustic SPL Distance &amp; Contact-PPG Filter</b><br/>
      <img src="research_proofs/fig15_acoustic_spl_distance_and_ppg_filter_proof.png" width="100%" alt="Acoustic SPL and Contact PPG Filter Proof"/>
      <sub>Inverse-square SPL distance calibration for hypophonia + <code>0.5–4.0 Hz</code> bandpass filtering for rear-cam PPG.</sub>
    </td>
  </tr>
</table>

### 3 · On-Device AI, Memory Roofline, Safety Gate & Multilingual Benchmarks

<table>
  <tr>
    <td width="50%" align="center">
      <b>Fig 8 · Safety Support-Gate &amp; Thermal Tiers</b><br/>
      <img src="research_proofs/fig8_safety_support_gate_decision_tree.png" width="100%" alt="Safety Support Gate Decision Tree"/>
      <sub>Fail-closed support gating + Android 17 <code>getThermalHeadroom(10)</code> governance.</sub>
    </td>
    <td width="50%" align="center">
      <b>Fig 14 · LPDDR5X Memory Roofline &amp; RAM Budget</b><br/>
      <img src="research_proofs/fig14_memory_bandwidth_roofline_and_ram_budget.png" width="100%" alt="Memory Roofline and RAM Budget"/>
      <sub>Analytical bandwidth bounds (<code>~84.8 GB/s</code> peak) &amp; dynamic 1-language RAM budget within 12–16 GB.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <b>Fig 4 · On-Device Model Footprint vs. Latency</b><br/>
      <img src="research_proofs/fig4_on_device_model_footprint_latency.png" width="100%" alt="On-Device Model Footprint vs Latency"/>
      <sub><code>YOLO26n (w8a8)</code>, <code>Depth-Anything-V2-S</code>, <code>MediaPipe</code> &amp; <code>Gemma-4-E2B-it (Int4)</code> latency &amp; footprint targets.</sub>
    </td>
    <td width="50%" align="center">
      <b>Fig 9 · Multilingual ASR &amp; CV Benchmarks</b><br/>
      <img src="research_proofs/fig9_asr_multilingual_and_cv_benchmarks.png" width="100%" alt="Multilingual ASR and CV Benchmarks"/>
      <sub>Offline <code>sherpa-onnx</code> (<code>EN/HI/KN/TE/TA</code>) WER &amp; on-device CV accuracy benchmarks.</sub>
    </td>
  </tr>
</table>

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
<img src="research_proofs/fig11_cross_condition_biomarker_heatmap.png" alt="Cross-Condition Biomarker Evidence Heatmap" width="95%" />
<br/>
<sub><b>Figure 11 · Cross-Condition Biomarker Matrix:</b> Published validation coverage across Parkinson's, Essential Tremor, Atypical Parkinsonism, Post-Stroke, and Cerebellar Ataxia.</sub>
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

<details>
<summary><b>🎨 Brand identity &amp; visual assets (Deep Navy <code>#0B2545</code> · Cyan <code>#00B4D8</code> · Emerald <code>#10B981</code> · Violet <code>#7C3AED</code>)</b></summary>
<br/>

<div align="center">
<img src="artifacts/brand/paeora-app-icon.png" alt="PAEORA App Icon" width="84" />
<br/><br/>
<img src="artifacts/brand/paeora-banner-header.png" alt="PAEORA — Smarter Care. Brighter Tomorrow. Header Banner" width="100%" />
<br/><br/>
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
