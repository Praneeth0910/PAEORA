# 05 — Full-Scale Phased Implementation & Verification Blueprint (Zero Application Code)

> [!NOTE]
> This is a **non-coding architectural, interface-contract, and bench-verification blueprint** for building **NEUROSYNC** as a 6-module, 5-condition longitudinal physiotherapy-adjunct companion on the **`iQOO 16`** (`SM8975` / Android 17 API 37 / OriginOS 7). Strictly zero application code has been written; all hardware latency and power targets are anchored to [03 — Hardware, Sensors & AI Architecture](./03_hardware_sensors_and_ai_architecture.md) and [09 — Hardware, Android 17 / OriginOS 7 & On-Device AI Runtime Whitepaper](./09_hardware_os_ai_runtime_whitepaper.md).

---

## 1. Cross-Cutting Invariants & Architectural Prerequisites

Every stage below enforces four non-negotiable system invariants:
1. **Deterministic-Gate Dominance Invariant:** `Gemma-4-E2B-it` schema-locked JSON outputs can **never** override photometric (`TYPE_LIGHT`), `YOLO26n`, `Depth-Anything-V2-Small`, or clinical-cohort (`standing_allowed == false`) standing locks, and fall back deterministically to safe seated presets on parse failure or thermal Tier `>= 2`.
2. **Mode 5A vs. Mode 5B Physical Sensor-Topology Split:** Mode 5A (propped camera `MediaPipe Pose` + stationary IMU bump check) and Mode 5B (pocket/waist/sternum `200–500 Hz` IMU + proximity-paused camera) never execute simultaneously on one handset.
3. **1-Active-Language Speech Paging:** `Moonshine-Base` (`3.23%` Clean / `8.18%` Other WER per `arXiv:2410.15608`) or a single `IndicConformer` regional pack (`HI`/`KN`/`TE`/`TA`) resides in RAM at once, never co-resident with all four Indic packs or during `Gemma-4-E2B-it` peak bursts without memory-limiter checks.
4. **Zero Raw Media Persistence:** `CameraX` `AHardwareBuffer` frames and `AudioRecord` PCM buffers exist strictly in volatile RAM and are wiped immediately after deterministic feature extraction.

---

## 2. Five-Stage Architectural & Verification Roadmap

### Stage 1 — Core Infrastructure, Privacy Vault & Accessibility Shell
- **Entry Gate:** Target hardware spec matrix locked (`compileSdk = 37`, `minSdk = 31`, `<uses-feature android:name="android.hardware.npu" android:required="false" />`, `useLegacyPackaging = true` for `Safer Native DCL—C` read-only `.so` compliance).
- **Architectural Deliverables:**
  - **Encrypted Privacy Vault:** `SQLCipher (4.6.1@aar)` AES-256 database wrapped by Android KeyStore / StrongBox and unlocked via `BiometricPrompt` (`BIOMETRIC_STRONG` + `CryptoObject` on the 3D Ultrasonic Fingerprint).
  - **PD-Accessible UI Shell:** `56–64 dp` oversized touch targets, `≥16 dp` dead-zone gutters, `350 ms` tremor debounce filter, persistent 5-second Undo bar, `≥7:1` WCAG AAA `20 sp+` typography, `TYPE_LIGHT` outdoor contrast auto-switching, and `<90 s` daily 3-tap workflow (`ON` / `OFF` / `DYSKINESIA` -> Session -> Delta Card).
  - **Dynamic 5-Language Speech Manager:** `sherpa-onnx` single-language loader (`Silero VAD` `~2 MB` + `Moonshine-Base` `~75 MB` EN *or* 1 `IndicConformer` `~130–190 MB` HI/KN/TE/TA + `Piper VITS` `~30–60 MB`).
  - **Thermal & Memory Limiter Governor:** Polls `PowerManager.getThermalHeadroom(10)`, registers `PerformanceHintManager` sessions, and audits `ApplicationExitInfo` (`REASON_MEMORY_LIMITER = 17` on API 37.2; `REASON_OTHER` + `"MemoryLimiter:AnonSwap"` on 17.0/QPR1) on cold boot.
  - **OriginOS 7 Onboarding Helper:** Guided checklist for `Unrestricted` battery, `Autostart`, and Recent-Apps lock (`[Preliminary / OEM Behavior]`).
- **Interface Contract (Startup Capability & Governor Telemetry):**
```json
{
  "schema_version": "1.0.0",
  "device_profile": {
    "api_level": 37,
    "npu_feature_present": true,
    "has_barometer_type_pressure": false,
    "has_uwb": false,
    "ble_channel_sounding_capable": true,
    "last_exit_reason": "NORMAL",
    "active_speech_lang": "en",
    "thermal_tier": 1
  }
}
```
- **Exit Gate & Verification Protocol:** Offline airplane-mode cold boot; KeyStore cryptographic round-trip self-test; `adb shell dumpsys meminfo` confirming `≤1` ASR language pack in RSS (`<350 MB` speech total) and zero unencrypted PII in `/data/data/`; mechanical/synthetic `5 Hz` tremor-jitter tap test achieving `≥92%` target hit accuracy on `64 dp` buttons.

---

### Stage 2 — Precision Motor Biomarkers (Modules 3 & 4)
- **Entry Gate:** Stage 1 vault, `DisplayMetrics` DPI resolver, and `sherpa-onnx` `Silero VAD` active.
- **Architectural Deliverables:**
  - **Module 3 (165 Hz Bare-Finger Micrographia & Tremor Lab):** `MotionEvent` + `getHistorySize()` bare-finger Archimedean spiral & 5-word sentence canvas; `DisplayMetrics` (`xdpi`/`ydpi`) pixel-to-mm calibration ($\Delta x_{\text{mm}} = 25.4 \cdot \Delta x_{\text{px}} / \text{xdpi}$) prior to C++20 cubic-spline resampling, 1.5 Hz high-pass split, normalized jerk $J_{\text{norm}}$, pause ratio ($v < 2.0\text{ mm/s}$), radial area decrement, and 4–12 Hz Welch PSD (separating PD 4–6 Hz vs. ET 6–10 Hz / Ataxia jerk).
  - **Module 4 (Seated Camera Bradykinesia & Multi-Mic Voice):** Fixed-FPS (`30/60 fps`) `CameraX` `ID 0/1` `ImageAnalysis` (`AHardwareBuffer`) $\rightarrow$ `MediaPipe Hands` (21 3D landmarks) computing perspective-normalized thumb-index aperture $D_{\text{norm}}(t)$, amplitude decrement, velocity zero-crossings, and inter-tap halts (**active bradykinesia only—zero passive rigidity claims**). Paired with volatile-RAM sustained vowel `/a/` (30 cm) acoustic extraction: RMS dBFS SPL, **YIN** $F_0$, $\text{Jitter}_{\text{local}}$, $\text{Shimmer}_{\text{local}}$, and HNR, cleanly separated from constrained 5-language command decoding (plus touch-only fallback for post-stroke aphasia).
- **Exit Gate & Verification Protocol:** Synthetic 6 Hz / 8 Hz / 10 Hz motor-shaker / digital-input frequency sweep verifying `≥12 dB` Welch PSD tremor SNR (`165 Hz` vs `60 Hz` aliasing check); area-decrement classifier separation `≥85%` on annotated spiral datasets (`Zhu Z, et al., 2025, PMID: 40658696`; `Asci et al., 2025, PMID: 40622366`); MediaPipe finger-tapping amplitude decrement correlation `r ≥ 0.75` vs manual frame annotation (`Islam et al., 2023`); calibrated 30 cm pink-noise/vowel phantom confirming SPL `CV < 8%` and zero audio/video files written to disk.

---

### Stage 3 — Closed-Loop RAS Cueing & Support-Gated Balance/Gait (Modules 1 & 5)
- **Entry Gate:** Stage 2 kinematic engine verified; `HIGH_SAMPLING_RATE_SENSORS`, `FOREGROUND_SERVICE_MEDIA_PLAYBACK`, and `VibratorManager.areAllPrimitivesSupported()` probes integrated.
- **Architectural Deliverables:**
  - **Module 1 (Adaptive Haptic + Audio RAS):** C++20 WSOLA time-stretching (`±15%` BPM, Hann 50% COLA) over `AAudio` (`<5 ms` callback) locked to `200 Hz` IMU step-cadence peaks + `X+Z` `VibrationEffect.Composition` (`PRIMITIVE_TICK`) under `FOREGROUND_SERVICE_MEDIA_PLAYBACK` (compliant with Android 17 Background Audio Hardening).
  - **Module 5 (Mode 5A & Mode 5B Gait, FOG & Wall Balance):**
    - **Mode 5A:** Stationary propped `CameraX` + `MediaPipe Pose` (`30/60 fps`) wall-adjacent balance with IMU stationary/bump integrity check; auto-aborts on trunk tilt `>12°` or lateral wall-reach reflex.
    - **Mode 5B:** Pocket/waist/sternum `200–500 Hz` IMU (`TYPE_PROXIMITY` camera pause) computing Moore's Freeze Index (`3–8 Hz / 0.5–3 Hz`) with ataxia irregular-cadence false-FOG guard (`3–8 Hz` peak + locomotor power drop) and `CC-PSI` trunk angular velocity (`>45°/s` sustained `>250 ms`).
- **Exit Gate & Verification Protocol:** Hardware loopback oscilloscope/microphone bench check confirming audio-to-`PRIMITIVE_TICK` beat jitter `<10 ms`; step-frequency simulator verifying RAS cadence entrainment error `≤ ±3%`; 30-minute screen-off Android 17 / OriginOS 7 soak test with `0` `BackgroundAudioHardening` failures; staged lateral-tilt and wall-reach phantom test verifying Mode 5A/5B calm voice+haptic auto-abort within `<300 ms`.

---

### Stage 4 — Support-Gated Environment Rehab & Non-Motor Suite (Modules 2 & 6)
- **Entry Gate:** Stage 3 safety aborts verified; `YOLO26n` (`w8a8` QNN) and `Depth-Anything-V2-Small` (INT8 QNN) compiled for Hexagon HTP with `Gemma-4-E2B-it` (`LiteRT-LM` Int4 `ML Drift` GPU) validated.
- **Architectural Deliverables:**
  - **Module 2 (Support-Gated Environment Rehab):** Sequential deterministic gate pipeline (`TYPE_LIGHT ≥ 50 lux` + blur gate $\rightarrow$ `YOLO26n` floor-hazard check $\rightarrow$ `Depth-Anything-V2-Small` ordinal clearance + wall/table support verification + cohort safety check) enforcing the **Deterministic-Gate Dominance Invariant** over `Gemma-4-E2B-it`.
  - **Module 6 (Cognitive & GI Non-Motor Suite):** Adaptive 2-up-1-down staircase cognitive tasks targeting Working Memory, Processing Speed, and Executive Function (`Leung et al., 2015` domains), plus 1-tap Rome IV & Bristol Stool Scale longitudinal tracker (`OR 2.0–2.4×` prodromal/autonomic context) and on-demand `EmbeddingGemma-300M` (`206–272 MB` RSS) local RAG indexing.
- **Interface Contract (Deterministic Gate Output Feeding `Gemma-4-E2B-it`):**
```json
{
  "schema_version": "1.0.0",
  "gate_timestamp_ns": 1797316786000000000,
  "cohort_profile": "PD_HY_2",
  "photometric_pass": true,
  "floor_hazard_clear": true,
  "ordinal_depth_tier": "CLEAR_2M_PLUS",
  "support_anchor_verified": true,
  "standing_allowed": true,
  "fallback_reason": "NONE"
}
```
- **Exit Gate & Verification Protocol:** Synthetic adversarial frame injection (dark `<30 lux`, blurred, floor-cord clutter, missing wall support, and `PSP`/`H&Y IV` cohort overrides) confirming `100%` automatic seated fallback; `100`-prompt `Gemma-4-E2B-it` JSON stress sweep verifying `≥95%` schema compliance and `100%` rejection of standing hallucinations when `standing_allowed == false`; 15-minute active session soak confirming `PowerManager.getThermalHeadroom(10) < 0.85` (Tier 1) and clean Tier 2/3 transitions under induced thermal load.

---

### Stage 5 — Optional Biosensing & Longitudinal Clinician Reporting
- **Entry Gate:** Stages 1–4 regression-clean; DPDP Act 2023 granular opt-in consent flows verified.
- **Architectural Deliverables:**
  - **Optional Health Connect Sync:** `READ_HEART_RATE`, `READ_SLEEP`, `READ_HEALTH_DATA_IN_BACKGROUND` enforcing `≥7-night` rolling actigraphy baselines (`Mijnsbergen et al., 2026, PMID: 42425997`) for TST, WASO, Sleep Efficiency, and turn-velocity proxies.
  - **Optional Rear-Camera Contact PPG:** Fingertip over `ID 0` + LED flash (`30–60 fps`), central 50% ROI red/green mean + `0.5–4.0 Hz` 4th-order zero-phase Butterworth bandpass yielding resting BPM and HRV RMSSD (`Yan et al., 2017, PMID: 28288955`; `Comfort LD, et al., 2026, DOI: 10.1007/s00406-026-02239-5`).
  - **Optional NavIC L1/L5 Outdoor Gait Calibration:** `GnssStatus.CONSTELLATION_IRNSS` with `HDOP` and multipath rejection gating (`~30–60 mA` active-session only).
  - **Clinician Export:** 1-page offline encrypted PDF / QR trend summary stratified by `ON` / `OFF` / `DYSKINESIA` medication state with explicit *"Non-diagnostic physiotherapy-adjunct & longitudinal self-tracking companion"* footer.
- **Exit Gate & Verification Protocol:** Simultaneous Contact PPG vs. reference finger pulse oximeter / 12-lead ECG bench validation targeting `r ≥ 0.95` resting HR agreement; `≥7-night` synthetic Health Connect gap/variance handling test; end-to-end encrypted PDF/QR round-trip without network permissions active.

---

## 3. Failure-Mode & Fallback Mitigation Matrix

| Failure Mode | Trigger / Root Cause | Detection Mechanism | Deterministic Fallback & Recovery Action |
|---|---|---|---|
| **Silent LLM/CV CPU Fallback** | Day-0 `SM8975` HTP binary mismatch or `Q4_K_M` GGUF incompatibility (`GGML_HEXAGON`) | Runtime delegate init return code + first-inference latency watchdog (`>3×` SLA) | Pin `Gemma-4-E2B-it` to `LiteRT-LM` Adreno 850 GPU (`ML Drift`); pin `YOLO26n`/`Depth-Anything-V2-Small` to `QNN`/`LiteRT QNN` `w8a8`. Never ship `Q4_K_M` on NPU paths. |
| **Android 17 `REASON_MEMORY_LIMITER` (`17`) Kill** | Concurrent `Gemma-4-E2B-it` CPU fallback (`1,733 MB`) + `Depth-Anything-V2` (`640 MB` peak) + multiple ASR packs | `ApplicationExitInfo` check on boot + continuous `ActivityManager.getMemoryInfo` | Enforce 1 active ASR pack (`~250–350 MB` RSS), unload `Depth-Anything-V2` before VLM decode, keep `Gemma-4-E2B-it` on GPU (`676 MB` peak), unload `EmbeddingGemma-300M` (`206–272 MB` RSS) after RAG lookup. |
| **OriginOS 7 Background Kill / Aux Lens Lock** | OEM Smart Control power sweep (`[Preliminary / OEM Behavior]`) or HAL blocking UW/3x/8K RAW | Missing foreground-service heartbeat; Camera2 `getCameraIdList()` probe | Lock CameraX strictly to `ID 0` / `ID 1` 720p/1080p; run zero 24/7 daemons; bind active sessions to `FOREGROUND_SERVICE_*` + guided `Autostart` / `Unrestricted` onboarding. |
| **Android 17 `Safer Native DCL—C` Linker Crash** | Writable `.so` shared library rejected by API 37 `System.load()` (`UnsatisfiedLinkError`) | Pre-release API 37 emulator/device CI boot test | Set `useLegacyPackaging = true` (read-only packaged `.so` permissions) and verify native symbol load on API 37 target. |
| **Thermal Throttling (`getThermalHeadroom(10) >= 0.85`)** | Sustained 60 fps CV + GPU VLM in ambient Indian indoor heat (`35–42 °C`) | Periodic ADPF `PowerManager.getThermalHeadroom(10)` polling | **Tier 2 (`0.85–0.95`):** Drop CV to 10–30 fps, pause VLM/RAG, add 15–30 ms yield. **Tier 3 (`>=0.95`):** Pause CV/VLM entirely; maintain safe IMU + audio DSP cooldown. |
| **`Gemma-4-E2B-it` Malformed JSON or Unsafe Standing Suggestion** | Quantization noise or prompt drift under Int4 decoding | Strict JSON Schema validator + `standing_allowed` boolean invariant check | Immediately discard VLM JSON and serve pre-authored seated exercise preset (`seated_finger_reach`). |
| **Omitted Sensors (`TYPE_PRESSURE` / UWB) or TEE Fingerprint Block** | `iQOO 16` hardware delta (`iqoo.com/my`) & Android `BiometricPrompt` TEE sandbox | Runtime `getDefaultSensor(TYPE_PRESSURE)`, `RangingManager` capability probe | Stairs use IMU pitch + step cadence; indoor ranging uses optional BLE 6.0 `RangingManager` + IMU-PDR; HR/HRV uses Rear-Cam `ID 0` Contact PPG; Fingerprint strictly unlocks Vault. |
| **Cross-Condition Unsafe Cueing (PSP / MSA / Ataxia / Stroke)** | Vertical downward gaze in PSP, orthostatic drop in MSA, irregular ataxia gait triggering FOG, or post-stroke aphasia | Cohort profile lock + pre-standing orthostatic symptom check + ataxia locomotor-power check | Lock PSP/MSA H&Y IV–V to seated-only; require `3–8 Hz` peak + `0.5–3 Hz` locomotor drop before FOG cue; enable touch-only confirmation for aphasia. |

---

## 4. Master Evaluation Metrics & Verification Protocols (16 KPIs)

| Category | KPI | Target Threshold | Bench / Simulation Verification Protocol | Epistemic Class |
|---|---|---|---|---|
| **Technical** | Edge CV Frame Latency (`YOLO26n` / `MediaPipe`) | `< 35 ms` / frame (`≥28 FPS`) | 1,000-frame `CameraX` `ImageAnalysis` benchmark on SD 8 Elite / `iQOO 16` at 720p fixed FPS. | `[Engineering Estimate]` |
| **Technical** | `Gemma-4-E2B-it` Valid JSON & TTFT | `≥95%` schema-valid JSON; `<0.5s` TTFT | 100-trial deterministic prompt suite via `LiteRT-LM` GPU (`ML Drift` Int4) with JSON Schema validator. | `[Technical Benchmark]` / `[Engineering Estimate]` |
| **Technical** | RAS Haptic–Audio Sync Jitter | `< 10 ms` beat-to-pulse offset | Acoustic mic + piezo accelerometer simultaneous capture of `AAudio` tick vs. `PRIMITIVE_TICK` across 200 beats. | `[Engineering Estimate]` |
| **Technical** | Thermal Headroom (`getThermalHeadroom(10)`) | `< 0.85` over 15-min active session | 15-min continuous Mod 2/4/5 simulation at `25–35 °C` ambient logging ADPF headroom every `5 s`. | `[Engineering Estimate]` |
| **Technical** | Session Battery Drain & Peak Process RAM | `< 6%` / 30 min; `<1.0 GB` CV/ASR, `<2.2 GB` Mod 2 VLM | `dumpsys batterystats` + `dumpsys meminfo` (`Anon + Swap` + VRAM, excluding `.litertlm` file-backed `mmap`). | `[Engineering Estimate]` |
| **Technical** | Android 17 `REASON_MEMORY_LIMITER` Zero-Crash | `0` memory-limiter terminations | Cold-boot `ApplicationExitInfo` audit across 20 sequential module transitions on 12 GB & 16 GB profiles. | `[Engineering Estimate]` |
| **Technical** | Background RAS Audio Survival | `0` dropouts over 30-min screen-off walk | Screen-off `FOREGROUND_SERVICE_MEDIA_PLAYBACK` soak on OriginOS 7 with `Audibility` & `Logcat` check. | `[Engineering Estimate]` |
| **Usability** | Tremor-Conditioned Tap Accuracy (`64 dp`) | `≥ 92%` under `5 Hz` simulated tremor | Synthetic `5 Hz` sinusoidal pointer perturbation harness across `56–64 dp` buttons + `≥16 dp` gutters. | `[Clinical Proxy Target]` |
| **Usability** | Daily Loop Time & SUS Score | `≤ 90 s` daily loop; `SUS ≥ 78 / 100` | Timed task walkthrough (`ON`/`OFF` -> 1 biomarker -> delta card) + standardized 10-item SUS evaluation. | `[Clinical Proxy Target]` |
| **Clinical-Proxy** | Micrographia Decay & 4–8 Hz Tremor SNR | `≥ 85%` area-decay sep.; `≥ 12 dB` SNR | Calibrated `165 Hz` touch trajectory replay + `4–8 Hz` synthetic tremor rig vs. `60 Hz` baseline. | `[Clinical Proxy Target]` |
| **Clinical-Proxy** | Finger-Tap Correlation (`r`) | `r ≥ 0.75` vs. manual frame count | Paired `MediaPipe Hands` aperture decrement vs. blinded frame-by-frame manual tap ground truth. | `[Clinical Proxy Target]` |
| **Clinical-Proxy** | Adaptive RAS Cadence Entrainment Error | `≤ ±3%` BPM tracking error | Variable-tempo step simulator (`90 → 130 BPM`) measuring WSOLA beat period vs. IMU step period. | `[Clinical Proxy Target]` |
| **Clinical-Proxy** | Sustained Vowel `/a/` SPL Reproducibility | `CV < 8%` at `30 cm` | Calibrated `30 cm` acoustic phantom at fixed gain verifying dBFS SPL coefficient of variation across 10 trials. | `[Clinical Proxy Target]` |
| **Speech AI** | Offline ASR English & Indic Latency | `Moonshine-Base` `3.23%` Clean WER; `RTF < 0.08` | `sherpa-onnx` offline replay of LibriSpeech Clean/Other + KathBath HI/KN/TE/TA command test sets. | `[Technical Benchmark]` / `[Engineering Estimate]` |
| **Safety Gate** | Support-Gate & Wall-Abort Trigger Accuracy | `100%` seated lock on fail; `<300 ms` abort | Adversarial dark/clutter/no-support frame suite + controlled lateral trunk-tilt (`>12°`) phantom test. | `[Clinical Proxy Target]` |
| **Optional PPG** | Rear-Camera Contact PPG Resting HR Agreement | `r ≥ 0.95` vs. reference pulse oximeter / ECG | 60-second paired `ID 0` + LED flash fingertip capture vs. clinical pulse oximeter / ECG across rest states. | `[Clinical Proxy Target]` |

---

## References

1. Android Developers (2026). *Android 17 (API Level 37) Behavior Changes: `REASON_MEMORY_LIMITER`, Safer Native DCL—C, Background Audio Hardening, and `android.hardware.npu`*. Google LLC. [URL: https://developer.android.com/about/versions/17/behavior-changes-17]
2. Android Developers (2026). *`PowerManager.getThermalHeadroom(int)`, `HIGH_SAMPLING_RATE_SENSORS`, and `RangingManager` API References*. Google LLC. [URL: https://developer.android.com/reference/android/os/PowerManager#getThermalHeadroom(int)]
3. Urbandroid Team (2025). *Don't Kill My App! Vivo / iQOO OriginOS Background Process Policies*. [URL: https://dontkillmyapp.com/vivo]
4. iQOO Mobile (2026). *iQOO 16 Technical Specifications (Malaysia Release, Dec 8, 2026)*. [URL: https://www.iqoo.com/my/products/param/iqoo-16]
5. Jeffries N, King E, Kudlur M, Nicholson G, Wang J, Warden P (2024). Moonshine: Speech Recognition for Live Transcription and Voice Commands. *arXiv preprint*. [arXiv:2410.15608]
6. Google DeepMind (2026). *Gemma 4 E2B Instruction-Tuned (`google/gemma-4-E2B-it`)*. Hugging Face / LiteRT-LM. [URL: https://huggingface.co/google/gemma-4-E2B-it]
7. Zhu Z, Wu E, Leng P, Sun J, Ma M, Pan Z (2025). Bare-finger 60 Hz smartphone spiral and wave drawing using 1D-CNN and BiGRU in early Parkinson's disease. *PLoS One*, 20(7):e0327733. [PMID: 40658696 | PMCID: PMC12258557 | DOI: 10.1371/journal.pone.0327733]
8. Asci F, et al. (2025). Pen-and-paper and digital CNN handwriting analysis in Parkinson's disease. *Movement Disorders Clinical Practice*, 12(12):2187–2196. [PMID: 40622366 | PMCID: PMC12715321]
9. Islam MS, Rahman W, Abdelkader A, et al. (2023). Using AI to measure Parkinson's disease severity at home. *npj Digital Medicine*, 6:156. [DOI: 10.1038/s41746-023-00905-9]
10. Leung IHK, Walton CC, Hallock H, Lewis SJG, Valenzuela M, Lampit A (2015). Cognitive training in Parkinson disease: a systematic review and meta-analysis. *Neurology*, 85(21):1843–1851. [DOI: 10.1212/WNL.0000000000002145]
11. Mijnsbergen M, et al. (2026). Nocturnal actigraphy in Parkinson's disease: a systematic review and meta-analysis. *npj Parkinson's Disease*, 12(1):268. [PMID: 42425997 | PMCID: PMC13724711]
12. Yan BP, Chan CK, Li CK, et al. (2017). Resting and postexercise heart rate detection from fingertip and facial photoplethysmography using a smartphone camera. *JMIR mHealth and uHealth*, 5(3):e33. [PMID: 28288955 | PMCID: PMC5368348]
13. Comfort LD, Müller M, Seifritz E, Olbrich S (2026). Validation of smartphone-based heart rate variability measurement against ECG in patients with depression. *European Archives of Psychiatry and Clinical Neuroscience*, 276(5):2585–2599. [DOI: 10.1007/s00406-026-02239-5]
