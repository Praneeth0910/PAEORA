# PAEORA: Technical, Sensor & On-Device AI Architecture (iQOO 16)

**Owner:** `tech-architect` | **Target Device:** iQOO 16 (`SM8975`, Adreno 850 + Hexagon NPU, 12/16 GB LPDDR5X, Android 17 / API 37, OriginOS 7)  
**Baseline Provenance:** Hardware, sensor, and model/runtime figures reuse verified data from [01_hardware_sensors_stack.md](../hackathon_details/01_hardware_sensors_stack.md) and [02_models_and_runtimes.md](../hackathon_details/02_models_and_runtimes.md). All iQOO 16 latencies/power numbers are marked **Estimate** where retail benchmarks do not yet exist.

---

## 1. Complete iQOO 16 Sensor Maximization Map for Parkinson's Disease (PD)

> **Verified Hardware Guardrails:** iQOO 16 includes `SM8975` (Hexagon NPU + Adreno 850), 6.85" 165 Hz LTPO AMOLED, 50 MP OIS main (`OV50Q`) + UW + 3x periscope (`IMX882`) + 32 MP front, 200–500 Hz 6-axis IMU, X+Z dual-axis linear motor, multi-mic array, Ambient Light, Color Temp Sensor, NavIC L1/L5, BT 6.0, NFC, Proximity, Ultrasonic Fingerprint, and IR Blaster. **It explicitly OMITS Barometer (`TYPE_PRESSURE`) and UWB (`UwbManager`).**

| Sensor / Subsystem | Android 17 API & Permissions | PD Clinical / Rehab Role | iQOO 16 Constraints & Mitigation |
| :--- | :--- | :--- | :--- |
| **Rear & Front Cameras** | `CameraX` (`ImageAnalysis` + `AHardwareBuffer` zero-copy); `CAMERA`, `FOREGROUND_SERVICE_CAMERA` | **Mod 2:** Safe room hazard/depth scan.<br>**Mod 4:** Upper/lower-limb pose & hand kinematics.<br>**Mod 5:** Sit-to-stand / TUG posture check. | Vivo/OriginOS HAL often restricts third-party access to auxiliary lenses (UW/3x) & 8K/50 MP RAW. **Lock to main rear (`ID 0`) & front (`ID 1`) at 720p/1080p YUV/RGBA.** |
| **6-Axis IMU (200–500 Hz)** | `SensorManager` (`TYPE_ACCELEROMETER`, `TYPE_GYROSCOPE_UNCALIBRATED`, `TYPE_GAME_ROTATION_VECTOR`, `TYPE_STEP_COUNTER`); `HIGH_SAMPLING_RATE_SENSORS`, `ACTIVITY_RECOGNITION` | **Mod 1:** Step-cadence phase lock.<br>**Mod 5:** Tremor PSD (4–8 Hz), gait cadence/variability, FOG arrest, fall detection. | >200 Hz requires `HIGH_SAMPLING_RATE_SENSORS`; hardware mic privacy toggle rate-limits IMU. Use **FIFO batching (`maxReportLatencyUs`)** + Sensing Hub step counter. **No `TYPE_PRESSURE` barometer** -> use IMU pitch + cadence for stairs. |
| **165 Hz Touch Screen** | `MotionEvent` (`getHistorySize()`, `getHistoricalX/Y/EventTime()`, `AXIS_TOUCH_MAJOR`, `AXIS_PRESSURE`) | **Mod 3:** Archimedes spiral & handwriting micrographia (velocity, jerk, stroke pauses, progressive amplitude decrement). | Controller samples faster, but OS `Choreographer` batches to VSYNC (**up to 165 Hz / ~6.06 ms**) with sub-samples in `getHistorySize()`. `AXIS_PRESSURE` is contact-area proxy, not true force. |
| **X+Z Dual-Axis Linear Motor** | `VibratorManager` + `VibrationEffect.Composition` (`PRIMITIVE_TICK`, `PRIMITIVE_CLICK`, `PRIMITIVE_LOW_TICK`) | **Mod 1 & 5:** Tactile Rhythmic Auditory-Tactile Stimulation (RAS) & discrete FOG cueing in noisy environments or without earbuds. | Query `areAllPrimitivesSupported()` at runtime; use short low-latency primitives rather than legacy duration waveforms. |
| **Multi-Mic Array** | `AudioRecord` / `AAudio` (`VOICE_RECOGNITION` / `UNPROCESSED`, 16–48 kHz PCM); `RECORD_AUDIO`, `FOREGROUND_SERVICE_MICROPHONE` | **Mod 6 & Voice:** Hypophonia (RMS dB trend), dysarthria/intelligibility, vocal jitter/shimmer, Indic voice logging. | Android 17 enforces visible green mic dot + WIU foreground service; hardware mic switch mutes mic. Gate with `Silero VAD` and discard raw PCM in RAM. |
| **Ambient Light & Color Temp** | `Sensor.TYPE_LIGHT` (lux); Color Temp via vendor `>= TYPE_DEVICE_PRIVATE_BASE` or Camera2 AWB metadata | **Mod 2 & 4:** Pre-scan glare/low-light gate before CV inference.<br>**Mod 6:** Circadian lux & color-temp hygiene logging. | No universal standard Android `Sensor.TYPE_*` for CCT; probe dynamically and fall back to `TYPE_LIGHT` + camera AWB gains. |
| **BLE 6.0 & Health Connect** | `androidx.health.connect:connect-client` (`android.permission.health.READ_HEART_RATE`, `READ_SLEEP`, `READ_HEALTH_DATA_IN_BACKGROUND`); `RangingManager` (BT 6.0 CS) | **Mod 6:** Wearable sleep architecture, nocturnal HR/HRV, REM behavior proxy.<br>**Mod 2/5:** Optional BT 6.0 room-anchor proximity. | **No UWB on iQOO 16.** Verify `RangingManager` BLE Channel Sounding HAL capability at runtime before enabling indoor anchor mode. |
| **NavIC L1/L5 GNSS** | `LocationManager`, `GnssStatus.CONSTELLATION_IRNSS`, `GnssMeasurementsEvent`; `ACCESS_FINE_LOCATION`, `FOREGROUND_SERVICE_LOCATION` | **Mod 5:** Outdoor community gait speed, stride-distance calibration, outdoor FOG hotspot geo-tagging in Indian urban canyons. | High RF draw (~30–60 mA); enable only during active outdoor gait sessions. Raw ADR carrier-phase may be absent/duty-cycled on non-rooted Snapdragon ROMs. |
| **Proximity Sensor** | `Sensor.TYPE_PROXIMITY` (binary near/far, on-change) | **Mod 1/4/5:** Auto-pause camera pose/room scan when pocketed; prevent pocket false-touches during RAS/gait logging. | Binary `0 / maxRange` output on OLED under-display sensors; never use for metric distance. |
| **3D Ultrasonic Fingerprint** | `androidx.biometric.BiometricPrompt` (`BIOMETRIC_STRONG` + `CryptoObject`); `USE_BIOMETRIC` | **Privacy Vault:** Hardware Keystore AES-256 key unlock for patient/clinician records & local longitudinal dashboard. | Single-shot TEE gate; **zero raw ridge data** is accessible to apps. |
| **IR Blaster** | `android.hardware.ConsumerIrManager` (`transmit(freq, pattern)`) | **Mod 2/5 Smart-Home Assist:** Zero-Wi-Fi IR toggle for room lights/fan/AC during nocturnal FOG or bathroom trips to cut fall risk. | Unprivileged API; requires pre-cached IR codebooks per appliance model. |

---

## 2. Technical Feasibility & Flaw Audit of All 6 Modules on iQOO 16

### Module 1: Music-Based Rhythmic Auditory Stimulation (RAS)
- **Flaw in Heavy Generative Audio AI:** Running diffusion or autoregressive music generation models on-device consumes 2–4 GB RAM, adds multi-hundred-millisecond jitter, heats `SM8975`, and **cannot guarantee phase-locked millisecond beat alignment** required for clinical RAS.
- **Feasible iQOO 16 Architecture:** **Deterministic Beat-Synchronized DSP + Adaptive Stem/MIDI Synthesis** on `AAudio` / Oboe (Oryon CPU, <5 ms audio callback). Pre-analyzed local tracks (BPM + beat-grid metadata) are tempo-warped via **WSOLA / phase-vocoder time-stretching** ($\pm 15\%$ BPM without pitch shift) coupled in real time to IMU step cadence (`TYPE_STEP_DETECTOR` + gyro heel-strike), layered with a crisp click/percussion stem and `X+Z` linear-motor tactile beat (`PRIMITIVE_TICK`).
- **Android 17 Constraint:** Background Audio Hardening blocks background playback/focus without an active `FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK` with while-in-use (WIU) capabilities.

### Module 2: Environment-Aware Gamified Rehab (Safe Room Scanning)
- **Pipeline:** CameraX `640x640` / `518x518` YUV -> `TYPE_LIGHT` glare/darkness gate -> **Hexagon NPU** runs `YOLO26n` (`w8a8`, NMS-free, **~1.2–1.5 ms** est.) + `Depth-Anything-V2-Small` (`ViT-S` INT8, **~9–35 ms** est.) -> fuse bounding boxes with median inverse-depth percentiles -> **Constrained `Gemma-4-E2B-it`** (`LiteRT-LM` Int4 + JSON schema) generates safe, seated/standing room-anchored rehab micro-challenges.
- **Critical Depth Limitation (Relative vs. Metric):** `Depth-Anything-V2-Small` outputs **affine/relative inverse depth**, *not* true metric meters. Scale drifts across rooms and focal lengths.
  - **Mitigation:** Anchor ground-plane scale using `TYPE_GAME_ROTATION_VECTOR` camera tilt + user height prior (or a known reference object), and **never display or act on raw centimeter claims**. Gate rehab clearance strictly via **ordinal proximity tiers** (*"Clear Path"*, *"Obstacle Close — Step Back"*, *"Low Light — Turn On Lamp"*).

### Module 3: Digital Handwriting & Spiral Micrographia
- **Feasibility:** **High.** Capturing `MotionEvent` at 165 Hz VSYNC + `getHistorySize()` (`getHistoricalX/Y/EventTime()`) yields sub-6 ms trajectory resolution for Archimedes spirals and sentence copying.
- **Feature Extraction (Deterministic DSP, <1 ms):** Instantaneous velocity, normalized jerk, zero-crossing tremor power (4–8 Hz), in-air/on-glass pause ratio, and radial amplitude decrement across spiral loops.
- **Hardware Caveat:** Capacitive `AXIS_PRESSURE` measures fingertip/stylus contact area, not calibrated Newtons; normalize pressure delta per session rather than using absolute thresholds.

### Module 4: Camera Motor Assessment (Critique of "FPS Drop for Cogwheel Rigidity")
- **Critical Technical Flaw in User Hypothesis:** The user proposed *"recording the fall in FPS of the video whenever they feel sudden resistance for cogwheel rigidity, and duration for lead-pipe rigidity."* **This is technically invalid on Android CameraX/Camera2:**
  1. **Fixed-Frame-Rate Mechanics:** `CameraX` `ImageAnalysis` (configured via `CONTROL_AE_TARGET_FPS_RANGE`, e.g., `[30, 30]` or `[60, 60]` with `STRATEGY_KEEP_ONLY_LATEST`) delivers frames at a **sensor/ISP-governed cadence**. Frame rate drops occur only from **low-light exposure lengthening, ISP bandwidth contention, or CPU/NPU thermal backpressure**—never from a patient's muscle resistance.
  2. **Passive vs. Voluntary Sensing:** Monocular RGB cannot measure passive-stretch resistance torque; it observes **voluntary movement kinematics** (bradykinesia/hypokinesia).
- **Correct Replacement on iQOO 16:** Run **fixed 30/60 fps** CameraX `ImageAnalysis` (`AHardwareBuffer` zero-copy) into **MediaPipe Pose Landmarker** (`BlazePose Lite/Full`, **~10–18 ms** est. GPU/NPU) and **MediaPipe Hands** (`21 3D landmarks`, **~5–9 ms** est. GPU/NPU). Compute **kinematic biomarkers**: angular velocity zero-crossings, normalized jerk, sub-movement arrest/pause duration, finger-tapping amplitude decrement, and pronation-supination frequency decay.

### Module 5: Balance & Gait Monitoring
- **Feasibility:** **High.** `SensorManager` at 200–500 Hz (`HIGH_SAMPLING_RATE_SENSORS`) + Sensing Hub step detector captures stride-time variability, harmonic ratio, 3–8 Hz freeze-index (locomotor vs. trembling band), and sit-to-stand transitions. Outdoors, `NavIC L1/L5` calibrates true gait speed (m/s) and logs FOG hotspots.
- **Omitted Hardware Workaround:** Because iQOO 16 omits a Barometer, stair/incline transitions rely on IMU pitch + step-cadence signature rather than `TYPE_PRESSURE`.

### Module 6: Cognitive, Sleep & Constipation (Non-Motor Tracking)
- **Smartwatch Sleep/HR Ingestion:** Use **Health Connect** (`androidx.health.connect:connect-client`) with Android 16/17 granular permissions: `android.permission.health.READ_HEART_RATE`, `android.permission.health.READ_SLEEP`, and `android.permission.health.READ_HEALTH_DATA_IN_BACKGROUND` (replacing deprecated broad `BODY_SENSORS`).
- **Voice & Cognitive Pipeline:** `Silero VAD` -> `Moonshine-Base` (MIT, EN) or `IndicConformer` (MIT, 22 Indic languages) / `SenseVoiceSmall` (ASR + emotion/event) via `sherpa-onnx` on **Oryon CPU** (`RTF < 0.06` est., leaving NPU/GPU free) -> `Gemma-4-E2B-it` / `Qwen3-1.7B` parses structured JSON for sleep, Bristol stool/constipation logs, and verbal fluency/Stroop scores -> `Piper TTS` (`RTF ~0.05–0.12` est.) for accessible readback.

---

## 3. Layered Technical Architecture, Model Stack & Governance

### 3.1 Six-Layer System Architecture
1. **Layer 1 — Hardware & Sensor HAL:** `CameraX` (ID `0`/`1`), `SensorManager` (200–500 Hz IMU + Sensing Hub), `MotionEvent` (165 Hz + history), `AAudio`/`AudioRecord`, `VibratorManager`, `ConsumerIrManager`, `LocationManager` (NavIC), `Health Connect`.
2. **Layer 2 — Deterministic DSP & Kinematics:** IMU bandpass/FFT + freeze-index, WSOLA/Oboe RAS beat-sync engine, `MotionEvent` spiral jerk/decrement, MediaPipe landmark velocity/zero-crossings, audio RMS/jitter, NavIC EKF.
3. **Layer 3 — On-Device AI Inference & Runtime Orchestration:**
   - **Hexagon NPU (`QNN/HTP` / `LiteRT QNN`):** `YOLO26n` (`w8a8`), `Depth-Anything-V2-Small` (INT8), `EmbeddingGemma-300M` (on-demand RAG).
   - **Adreno 850 GPU (`LiteRT-LM` `ML Drift` OpenCL/Vulkan):** `Gemma-4-E2B-it` (Int4), `MediaPipe Pose/Hands`.
   - **Oryon CPU (`sherpa-onnx` / `ORT XNNPACK`):** `Silero VAD`, `Moonshine-Base` / `IndicConformer`, `Piper TTS`.
   - **Day-0 `SM8975` Fallback Rule:** Public LiteRT NPU docs cover up to Hexagon `v81` (`SM8850`); if iQOO 16 `SM8975` HTP rejects `v81` AOT binaries on Dec 26, `CompiledModel` automatically routes to **Adreno 850 `ML Drift` OpenCL/Vulkan GPU** (~52.1 tok/s verified on S26U for `Gemma-4-E2B-it`).
4. **Layer 4 — Clinical Safety & Domain Gateways:** Non-diagnostic framing (*"Kinematic & Behavioral Trend for Clinician Review"*), ordinal depth tiers, fall-risk abort gates, and glare/blur pre-filters.
5. **Layer 5 — Encrypted Local Vault (`Zero Cloud Video`):** **SQLCipher (`net.zetetic:sqlcipher-android:4.6.1@aar`)** AES-256 database keyed via **Android KeyStore / StrongBox** unlocked by `BiometricPrompt` (`CryptoObject`). Raw camera frames and `AudioRecord` PCM buffers stay strictly in volatile RAM and are **never written to disk or uploaded**.
6. **Layer 6 — UI, Manifest & Thermal/Memory Governance:** 165 Hz Jetpack Compose UI, `HackTracker`-safe packaging, and adaptive resource scheduling.

### 3.2 Selected On-Device Model Stack (from `02_models_and_runtimes.md`)

| Workload | Selected Model | License | Precision & Runtime | Footprint / Est. iQOO 16 Latency |
| :--- | :--- | :--- | :--- | :--- |
| **Room Hazard Det** | `YOLO26n` | AGPL-3.0 | `w8a8` (`QNN`/`LiteRT` NPU) | ~3 MB / **~1.2–1.5 ms** (Est.) |
| **Monocular Depth** | `Depth-Anything-V2-Small` | Apache 2.0 | INT8 (`QNN`/`LiteRT` NPU) | ~25–30 MB / **~9–35 ms** (Est.) |
| **Pose & Hand** | `MediaPipe Pose` + `Hands` | Apache 2.0 | FP16/INT8 (`MediaPipe` GPU/NPU) | ~18 MB / **~5–18 ms** (Est.) |
| **Multimodal Coach** | `Gemma-4-E2B-it` | Apache 2.0 | Int4 (`LiteRT-LM` GPU/NPU) | ~2.58 GB disk, 676 MB GPU peak / **~45–60 tok/s** (Est.) |
| **Structured JSON SLM** | `Qwen3-1.7B` *(alt)* | Apache 2.0 | `A16W4` / `Q4_K_M` + GBNF | ~1.2 GB / **~30–42 tok/s** (Est.) |
| **Offline ASR** | `Moonshine-Base` / `IndicConformer` | MIT | `INT8` (`sherpa-onnx` CPU) | ~75–190 MB / **RTF ~0.02–0.06** (Est.) |
| **Offline TTS** | `Piper TTS` | MIT | `INT8` (`sherpa-onnx` CPU) | ~40 MB / **RTF ~0.05–0.12** (Est.) |
| **Local RAG Embed** | `EmbeddingGemma-300M` | Gemma Terms | Q4/Q8 (`LiteRT` NPU, on-demand) | ~206 MB RSS / **~4–10 ms** (Est.) |

### 3.3 Android 17, `HackTracker` & Thermal Governance
- **Mandatory Manifest & Packaging:** Declare `<uses-feature android:name="android.hardware.npu" android:required="false" />`; set `useLegacyPackaging = true` so `libQnnHtp*.so` extracts read-only for Android 17 **Safer Native DCL—C**; include `FOREGROUND_SERVICE_CAMERA`, `FOREGROUND_SERVICE_MICROPHONE`, `FOREGROUND_SERVICE_LOCATION`, `FOREGROUND_SERVICE_MEDIA_PLAYBACK`.
- **`REASON_MEMORY_LIMITER` Budget (12 GB SKU):** Never pin `Gemma-4-E2B-it` + `EmbeddingGemma-300M` + continuous `YOLO26n`/`Depth-Anything-V2` simultaneously. Unload `Gemma-4-E2B-it` during active 20 FPS room/pose sessions and load on-demand for coaching/JSON synthesis (keeping peak RSS < 3.5 GB).
- **3-Tier Thermal Governance (`PowerManager.getThermalHeadroom(10)` polled every 5–10s + `PerformanceHintManager`):**
  1. `headroom < 0.85`: Full 30 FPS pose / 15 FPS room scan + normal `Gemma-4-E2B-it` decode.
  2. `0.85 <= headroom < 0.95`: Drop CV polling to 5–8 FPS, insert 20 ms inter-token yield, prioritize NPU/GPU over Oryon prime cores.
  3. `headroom >= 0.95`: Pause VLM/depth loops, retain ultra-low-power IMU/RAS/audio DSP only, and surface cooldown prompt.
