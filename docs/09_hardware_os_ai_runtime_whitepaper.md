# 09 — Hardware, Android 17 / OriginOS 7 & On-Device AI Runtime Whitepaper

**Scope:** Systems, Silicon, OS Governance, Quantization & Memory-Roofline Whitepaper for **NEUROSYNC** on `iQOO 16` (`SM8975` / Android 17 API 37 / OriginOS 7).  
**Document Policy:** Zero application source code. All architectural specifications are expressed via mathematical equations, runtime/delegate contracts, state diagrams, and `json` interface schemas. For the module-level sensor table, see [03 — Hardware, Sensors & AI Architecture](./03_hardware_sensors_and_ai_architecture.md); for full mathematical proofs, see [10 — Mathematical & Statistical Proofs](./10_mathematical_and_statistical_proofs.md).

---

## 1. Silicon Architecture (`SM8975`) & LPDDR5X Memory-Bandwidth Roofline

### 1.1 Snapdragon 8 Elite Extreme Gen 6 (`SM8975`) Compute Domains

NEUROSYNC's six clinical modules intentionally partition deterministic signal processing, dense neural vision, autoregressive multimodal reasoning, and non-autoregressive Indic/English speech across four distinct silicon domains on the 2nm Qualcomm Snapdragon 8 Elite Extreme Gen 6 (`SM8975`, announced September 22, 2026) (`[Technical Benchmark]`):

1. **Oryon Prime & Performance CPU Cluster (up to 5.0 GHz):** Executes low-latency deterministic C++20 DSP pipelines (`WSOLA` audio time-stretching, `165 Hz` cubic-spline micrographia resampling, Welch FFTs, `YIN` periodicity, `0.5–4.0 Hz` Butterworth PPG filtering) and `sherpa-onnx` ARM64 XNNPACK INT8 non-autoregressive speech models (`Silero VAD`, `Moonshine-Base`, `IndicConformer`, `Piper VITS`), keeping the NPU and GPU completely uncontended during audio turns.
2. **Hexagon NPU (HVX / HMX + Element Accelerator + Micro Tile Inferencing):** Supports native **INT2 / INT4 / INT8 / FP16** execution, **64-bit memory virtualization**, **Hexagon Direct Link**, and dedicated **VTCM** (Vector Tightly Coupled Memory) scratchpads (`+35%` neural speed and `+14–33%` perf/watt over prior generation). Hosts Module 2 real-time vision (`YOLO26n` `w8a8`, `Depth-Anything-V2-Small` INT8) and on-demand RAG indexing (`EmbeddingGemma-300M`).
3. **Adreno 850 GPU (Adreno Neural Fusion + Dedicated GPU Matrix Cores):** Hosts **`Gemma-4-E2B-it`** via Google `LiteRT-LM` (`ML Drift` OpenCL/Vulkan) and `MediaPipe Hands/Pose` GPU delegates, providing both high-throughput prefill and a deterministic Day-0 fallback path if `SM8975` retail Hexagon HTP binaries diverge from pre-release context binaries.
4. **Qualcomm Sensing Hub (Always-On Micro-NPU / DSP):** Batches `200–500 Hz` 6-axis IMU samples via hardware FIFO (`maxReportLatencyUs`) and step-detector interrupts at single-digit milliwatt power draw without waking 5.0 GHz Oryon prime cores.

### 1.2 Provenance Discipline: Why `iQOO 16` Metrics Are `[Engineering Estimate]`

Although China (`Sep 29, 2026`) and Malaysia (`Dec 8, 2026`, [iQOO Malaysia Spec](https://www.iqoo.com/my/products/param/iqoo-16)) specifications are published, **retail Indian `iQOO 16` units launch January 7, 2027**, and zero independent retail `iQOO 16` Qualcomm AI Hub or `LiteRT-LM` latency sweeps exist as of December 2026. Every `iQOO 16` runtime number is therefore tagged **`[Engineering Estimate]`**, anchored strictly to:
- Verified reference **`[Technical Benchmark]`** runs on **Samsung Galaxy S26 Ultra** (`LiteRT-LM` `Gemma-4-E2B-it`), **Snapdragon 8 Elite** (`Qualcomm AI Hub`), **Samsung Galaxy S24** (`MobileQuant` `arXiv:2408.13933`), and **Google Pixel** (`MediaPipe` / `YAMNet`).
- Official `iQOO 16` hardware deltas: `12/16 GB LPDDR5X Ultra Pro` (`5,300 MHz` / `10,667 Mbps` on a 64-bit bus), `UFS 4.1`, regional silicon-carbon battery variance (`8,400 mAh` China, `8,300 mAh` typical / `30.96 Wh` Malaysia, `8,100 mAh` India teaser), and **omission of Barometer (`TYPE_PRESSURE`) and UWB**.

### 1.3 LPDDR5X Prefill vs. Decode Roofline Physics

Autoregressive SLM inference splits into a **compute-bound prefill phase** and a **memory-bandwidth-bound decode phase**:

$$\text{tok/s}_{\max} = \frac{\text{BW}_{\text{peak}} \cdot \eta}{B_{\text{active}} + B_{\text{KV}}}$$

where $\text{BW}_{\text{peak}} = 84.8\text{ GB/s}$ (`LPDDR5X` 64-bit @ `10,667 MT/s`), $\eta \in [0.70, 0.85]$ is sustained mobile DRAM controller efficiency ($\text{BW}_{\text{eff}} \approx 59.4\text{–}72.1\text{ GB/s}$), $B_{\text{active}}$ is active per-token weight bytes streamed from DRAM, and $B_{\text{KV}}$ is KV-cache read traffic per decode step.

- **Compute-Bound Prefill:** On Galaxy S26 Ultra (`LiteRT-LM` Int4), `Gemma-4-E2B-it` achieves **`3,808 tok/s` prefill (`0.3s` TTFT)** on Adreno GPU versus **`557 tok/s` (`1.8s` TTFT)** on CPU (`6.8×` GPU advantage). On Hexagon HTP, `MobileQuant` `W8A8` cuts 256-token prompt energy by `51%` (`1,000 mJ → 490 mJ`) and latency by `46%` (`510 ms → 276 ms`) versus `W8A16` (`arXiv:2408.13933`).
- **Bandwidth-Bound Decode:** A dense 4B model in FP16 ($B_{\text{active}} \approx 8.0\text{ GB}$) hits a physical DRAM ceiling of `~7.4–9.0 tok/s` at $\eta \in [0.70, 0.85]$ (`~5.8–6.9 tok/s` at lower $\eta$). Quantizing a 4B model (`Qwen3-4B`, $B_{\text{active}} \approx 2.40\text{ GB}$) to INT4 lifts the bound to `17.7–26.5 tok/s` at $\eta = 0.50\text{–}0.75$ (and up to `~24.8–30.0 tok/s` across $\eta \in [0.70, 0.85]$). Crucially, **`Gemma-4-E2B-it`** employs Per-Layer Embeddings (PLE) so its `5.1B` total footprint activates only **`2.3B` effective parameters** ($\sim 1.15\text{ GB}$ Int4 weights + `~0.14 GB` PLE/KV/activation traffic $\approx 1.29\text{ GB}$ active bytes/token). Anchoring to Galaxy S26 Ultra's measured **`52.1 tok/s` GPU decode** (`[Technical Benchmark]`) implies an empirical sustained bus efficiency of **$\eta = \frac{52.1 \times 1.29}{84.8} = 0.793$ (`79.3%`)**, squarely within $\eta \in [0.70, 0.85]$ and projecting **`~45–60 tok/s`** on `iQOO 16` (`[Engineering Estimate]`).

---

## 2. Android 17 (API 37) Verified Contracts vs. OriginOS 7 OEM Policies

To prevent brittle engineering assumptions, NEUROSYNC strictly separates verified AOSP API 37 platform rules from `[Preliminary / OEM Behavior]` policies observed on OriginOS / vivo / iQOO ROMs.

| Policy / API Surface | Provenance Class | Concrete Platform Behavior | NEUROSYNC Architectural Mitigation |
|---|---|---|---|
| **`<uses-feature android:name="android.hardware.npu" android:required="false" />`** | **Verified Android 17 (API 37)** (`developer.android.com`) | Mandatory manifest declaration on API 37 for direct NPU driver access. Setting `required="false"` permits installation and execution across test devices. | Pair NPU delegate initialization with runtime `SM8975` HTP driver probe + automatic **Adreno 850 GPU (`LiteRT ML Drift`)** fallback if Day-0 HTP context binaries fail validation. |
| **`Safer Native DCL—C` (`useLegacyPackaging = true`)** | **Verified Android 17 (API 37)** (`developer.android.com`) | Apps targeting API 37 must mark native `.so` libraries loaded via `System.load()` as read-only, or the linker throws `UnsatisfiedLinkError`. | Enforce `useLegacyPackaging = true` (or verified read-only APK/JNI extraction) for `SQLCipher`, `sherpa-onnx`, `LiteRT QNN`, and C++20 WSOLA/DSP shared libraries with SHA-256 startup self-check. |
| **`ApplicationExitInfo` (`REASON_MEMORY_LIMITER = 17`)** | **Verified Android 17 (API 37 / 37.2)** (`developer.android.com`) | Enforces deterministic per-app cgroup v2 `Anon + Swap` ceilings. API 37.2 reports `REASON_MEMORY_LIMITER` (`17`); Android 17.0/QPR1 reports `REASON_OTHER` with `"MemoryLimiter:AnonSwap"` in `getDescription()`. | Query historical exit reasons on cold boot; if a prior session hit memory limiter pressure, immediately lock `Gemma-4-E2B-it` to GPU Int4 (never CPU `1,733 MB`), purge cached RAG embeddings, and drop camera buffers to 720p. |
| **`PowerManager.getThermalHeadroom(10)` & `PerformanceHintManager`** | **Verified Android 17 (API 37)** (`developer.android.com`) | ADPF predictive 10-second thermal headroom index (`<1.0` nominal, `≥1.0` throttling imminent) + CPU/GPU performance-hint sessions. | Implement 3-tier `ThermalMemoryGovernor`: **Tier 1 (`<0.85`)** full 60 fps CV + VLM + RAS; **Tier 2 (`0.85–0.95`)** cap CV to 30/10 fps, insert 15–30 ms VLM yield, pause background RAG; **Tier 3 (`≥0.95`)** pause CV & VLM, run IMU + audio DSP cooldown only. |
| **Background Audio Hardening & Foreground Types** | **Verified Android 17 (API 37)** (`developer.android.com`) | Silently blocks audio playback, focus requests, or volume shifts from non-visible apps lacking valid active while-in-use foreground service types. | Bind Module 1 RAS (`AAudio` + `X+Z` haptic) strictly to `FOREGROUND_SERVICE_MEDIA_PLAYBACK` with persistent notification; bind Mod 2/4/Mode 5A camera to `FOREGROUND_SERVICE_CAMERA` and Mod 4/6 mic to `FOREGROUND_SERVICE_MICROPHONE`. |
| **`HIGH_SAMPLING_RATE_SENSORS` & `RangingManager`** | **Verified Android 12–17** (`developer.android.com`) | Polling IMU `>200 Hz` (`<5,000 μs` period) throws `SecurityException` without `HIGH_SAMPLING_RATE_SENSORS`. `RangingManager` (`API 36+`) wraps BLE Channel Sounding (`BleCsRangingCapabilities`) & Wi-Fi RTT. | Declare `HIGH_SAMPLING_RATE_SENSORS` strictly for active Mod 1/3/5 bursts; dynamically probe `RangingManager` capabilities at runtime because `iQOO 16` omits UWB. |
| **Auxiliary Camera Lens & 8K RAW HAL Lockout** | **`[Preliminary / OEM Behavior]` (OriginOS 7)** | vivo/iQOO HAL frequently blocks third-party CameraX/Camera2 apps from accessing auxiliary ultrawide/3x lenses or 8K RAW streams. | Never depend on aux lenses; lock CameraX `ImageAnalysis` strictly to primary rear **`ID 0`** (50 MP) and front **`ID 1`** (32 MP) at 720p/1080p YUV with fixed `CONTROL_AE_TARGET_FPS_RANGE`. |
| **Aggressive Background Killing & `Autostart` Policies** | **`[Preliminary / OEM Behavior]` (OriginOS 7)** ([dontkillmyapp.com/vivo](https://dontkillmyapp.com/vivo)) | OriginOS "Smart Control" battery profiler, relocated `Autostart` toggles (under Privacy/Permissions), and Recent Apps sweep aggressively kill background wake-locks and services. | Eliminate all 24/7 background daemons; run sensors strictly in user-initiated `<90s` or explicit foreground sessions, batch passive IMU via Sensing Hub FIFO (`maxReportLatencyUs`), and provide a 1-tap guided onboarding checklist for `Unrestricted` battery + `Autostart` + Recent-Apps lock. |

---

## 3. Module 5 Physical Sensor-Topology Split (`Mode 5A` vs. `Mode 5B`)

A single phone cannot simultaneously sit propped 1.5–2 m away filming full-body posture *and* stay strapped to the patient's trunk/pocket measuring linear acceleration. NEUROSYNC therefore enforces an explicit, mutually exclusive physical sensor-topology contract:

| Topology Parameter | **Mode 5A: Stationary Propped-Camera Wall-Adjacent Balance** | **Mode 5B: Body-Worn Pocket / Waist / Sternum IMU Gait & FOG** |
|---|---|---|
| **Physical Placement** | Smartphone propped stationary `1.5–2.0 m` away at torso height; patient stands within arm's reach of a wall or sturdy table. | Smartphone secured in front trouser pocket, waist belt, or sternum pouch; `TYPE_PROXIMITY` occluded (`near` for `>500 ms`). |
| **Primary Sensing Pipeline** | `CameraX` (`ID 0/1`, `30/60 fps`, `AHardwareBuffer` ring) $\rightarrow$ `MediaPipe Pose` (33 landmarks). | `SensorManager` (`200–500 Hz` accelerometer + uncalibrated gyroscope via `HIGH_SAMPLING_RATE_SENSORS`). |
| **Role of Internal Phone IMU** | **Strictly stationary/bump integrity check:** Flags stand vibrations (`>0.15g` RMS) so camera wobble is never misclassified as patient sway. *(Optional BLE/wearable IMU fusion only if paired.)* | **Primary kinematic engine:** Computes Moore's Freeze Index $\text{FI}(t) = P_{3\text{–}8\text{ Hz}} / P_{0.5\text{–}3\text{ Hz}}$ (`Moore et al., 2008, PMID: 17928063`) + ataxia irregular-cadence guard + `CC-PSI` trunk angular velocity (`Ozinga et al., 2017, PMID: 28527232`). |
| **Safety Auto-Abort Trigger** | Trunk tilt `>12°`, lateral sway velocity excursion, or wrist/hand landmark reaching laterally toward wall support $\rightarrow$ immediate voice/haptic stop + seated switch. | Trunk angular velocity $\|\boldsymbol{\omega}\|_2 > 45^\circ/\text{s}$ sustained `>250 ms` $\rightarrow$ immediate voice/haptic stop + seated switch (camera paused to save power & prevent pocket false positives). |

---

## 4. Deterministic-Gate Dominance Invariant Over `Gemma-4-E2B-it`

In safety-critical physiotherapy adjuncts, probabilistic language models must **never** arbitrate physical fall risk or clinical status. NEUROSYNC enforces the **Deterministic-Gate Dominance Invariant**:

1. **Upstream Physical Locking:** Before `Gemma-4-E2B-it` is ever invoked in Module 2, deterministic gates evaluate sequentially:
   - **Photometric Gate:** `Sensor.TYPE_LIGHT >= 50 lux` and Laplacian variance $\text{Var}(\nabla^2 I) \ge \tau_{\text{blur}}$ with specular glare ratio below threshold.
   - **Hazard Gate:** `YOLO26n` (`w8a8`, Hexagon NPU) verifies zero floor hazards (cords, rugs, pets, clutter) inside the standing corridor.
   - **Ordinal Depth & Support Gate:** `Depth-Anything-V2-Small` (INT8, Hexagon NPU) verifies ordinal floor clearance (`d_rel` monotonic tier, never claiming uncalibrated metric meters) paired with `YOLO26n` detection + user/caregiver confirmation of a sturdy wall, table, or chair back within arm's reach.
   - **Cohort Safety Profile:** Patients classified as Hoehn & Yahr IV–V, PSP/MSA with orthostatic/backward-fall red flags, or recurrent unexplained fallers carry a hard `standing_allowed = false` lock regardless of room scan results (`[Established Clinical Evidence]`).
2. **Downstream Constrained Synthesis:** `Gemma-4-E2B-it` receives *only* deterministic gate booleans, ordinal tiers, and de-identified numeric deltas—never raw frames for safety override—and must emit JSON conforming strictly to the contract below.
3. **Immutable Rejection & Fallback:** If `Gemma-4-E2B-it` fails JSON schema validation, exceeds thermal Tier 2 latency budget, emits any diagnostic/medication-adjustment phrase, or outputs `"posture_mode": "standing"` when `standing_allowed == false`, the deterministic safety controller discards the LLM output and loads a pre-authored safe seated exercise preset.

```mermaid
flowchart LR
    A["1. Photometric Gate<br/>TYPE_LIGHT >= 50 lux & Blur Check"] -->|PASS| B["2. Floor Hazard Gate<br/>YOLO26n NPU (w8a8)"]
    A -->|FAIL| S["HARD LOCK: Seated-Only Preset<br/>(standing_allowed = false)"]
    B -->|CLEAR| C["3. Ordinal Depth + Support Gate<br/>Depth-Anything-V2 + Wall/Table + Cohort Profile"]
    B -->|CLUTTER| S
    C -->|VERIFIED| D["Deterministic Context Token<br/>(standing_allowed = true)"]
    C -->|NO SUPPORT / H&Y IV-V / PSP| S
    D --> E["Gemma-4-E2B-it (LiteRT-LM GPU Int4)<br/>Schema-Locked JSON Adaptation"]
    S --> E
    E --> F{"Deterministic Post-Validator<br/>Schema OK? standing_allowed respected?<br/>Zero diagnostic/dose claims?"}
    F -->|VALID| G["Render Adaptive Exercise Card"]
    F -->|REJECT / TIMEOUT / TIER >= 2| H["Deterministic Pre-Authored Seated Fallback"]
```

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "Module2SessionAdaptation",
  "type": "object",
  "required": ["schema_version", "posture_mode", "exercise_id", "target_reps", "cue_language", "patient_summary", "disclaimer_flag"],
  "additionalProperties": false,
  "properties": {
    "schema_version": { "const": "1.0.0" },
    "posture_mode": { "type": "string", "enum": ["seated", "supported_standing"] },
    "exercise_id": { "type": "string", "enum": ["seated_finger_reach", "seated_trunk_rotation", "supported_weight_shift", "supported_heel_raise"] },
    "target_reps": { "type": "integer", "minimum": 4, "maximum": 12 },
    "cue_language": { "type": "string", "enum": ["en", "hi", "kn", "te", "ta"] },
    "patient_summary": { "type": "string", "maxLength": 180 },
    "disclaimer_flag": { "const": "non_diagnostic_physiotherapy_adjunct" }
  }
}
```

---

## 5. Model Runtime, Delegate Selection & Peer-Reviewed NPU Systems Grounding

### 5.1 Runtime Selection & Avoiding Silent CPU Fallback Traps

Selecting a quantization format incompatible with the target Snapdragon runtime causes silent CPU execution that multiplies energy draw (`6–9 W`) and triggers thermal throttling within `60–120 seconds`:

- **`QNN` / `LiteRT QNN Delegate` (`Hexagon NPU`):** Mandatory path for `YOLO26n` (`w8a8`), `Depth-Anything-V2-Small` (`INT8`), and `EmbeddingGemma-300M` (`Q4/Q8`). Note that `YOLO26n` removes the Distribution Focal Loss (DFL) box regression head and NMS post-processing, reducing static `w8a8` quantization loss to near-zero (**`47.8 → 47.7` COCO mAP**, vs `-7.1` on `YOLOv8n` and `-9.1` on `YOLO11n` on SD 8 Elite AI Hub).
- **`LiteRT-LM` (`Adreno 850 GPU ML Drift` OpenCL/Vulkan):** Optimal path for **`Gemma-4-E2B-it`** (`.litertlm` Int4, `676 MB` GPU peak working set vs `1,733 MB` CPU peak on Galaxy S26 Ultra). Keeps `Gemma-4-E2B-it` decoupled from Day-0 `SM8975` HTP context-binary version drift while preserving `0.3s` TTFT and `52.1 tok/s`.
- **`llama.cpp` `GGML_HEXAGON` Warning:** `GGML_HEXAGON` HVX/HMX kernels accept uniform blocks (`Q4_0`, `IQ4_NL`, `MXFP4`, `Q8_0`) ONLY; heterogeneous **`Q4_K_M` GGUFs silently fall back to ARM64 CPU**. NEUROSYNC avoids `Q4_K_M` on NPU paths entirely by standardizing on `LiteRT-LM` Int4 and `QNN`/`sherpa-onnx`.
- **`sherpa-onnx` (`ONNX Runtime ARM64 XNNPACK`):** Optimal path for `Silero VAD`, `Moonshine-Base` (canonical **`3.23%` LibriSpeech Clean / `8.18%` Other WER** per `arXiv:2410.15608`, outperforming `Whisper-Base.en` at `4.25%` / `10.35%`; HuggingFace also notes a `3.27%` greedy-decoding Clean split), `IndicConformer` (HI/KN/TE/TA; [ai4bharat/indic-conformer-600m-multilingual](https://huggingface.co/ai4bharat/indic-conformer-600m-multilingual), `arXiv:2305.15386` / `arXiv:2208.11761`), and `Piper VITS`. Non-autoregressive CTC/VITS execution sustains `RTF ~0.03–0.12` on Oryon CPU without contending with NPU/GPU CV workloads.

### 5.2 Peer-Reviewed Mobile NPU Systems Justification (2024–2026)

1. **`llm.npu` (`arXiv:2407.05858`, ASPLOS 2025):** Demonstrates `22.4×` faster average prefill (`>1,000 tok/s`) and `30.7×` average energy savings on Snapdragon NPUs by routing chunked prefill graphs onto Hexagon HTP and offloading outlier activations ("shadow outlier execution").
2. **`MobileQuant` (`arXiv:2408.13933`):** Quantifies why `W8A8` with activation-outlier smoothing cuts Galaxy S24 HTP 256-token prompt encode latency from `510 ms` (`W8A16`) to `276 ms` and energy from `1,000 mJ` to `490 mJ` (`51%` reduction) while sustaining 30-minute thermal stability.
3. **`AutoNeural` (`arXiv:2512.02924`):** Demonstrates that convolutional/hybrid vision backbones (`YOLO26n`, MobileNet-style towers) compile cleanly onto Qualcomm Hexagon NPUs (`101.7 ms` vs `1,415.0 ms` ViT, `14×` faster E2E), whereas dynamic-shape ViTs stall on CPU/GPU—justifying keeping `Depth-Anything-V2-Small` at fixed `518×518` static input shapes and `YOLO26n` on HTP.
4. **`ExecuTorch` (`arXiv:2605.08195`) & Test-Time Compute (`arXiv:2509.23324`, EuroSys 2026):** Confirm `~2,800 tok/s` QNN NPU prefill and `19.0×` mixed-precision GEMM speedups on Snapdragon NPUs via hardware-aware tile quantization.
5. **`NANOMIND` (`arXiv:2510.05109`, ICLR 2026):** Proves modular brick decomposition + token-aware buffer management (`TABM`) reduces multimodal energy by `42.3%` and GPU memory by `11.2%`—directly informing NEUROSYNC's strict separation of active CV/ASR windows from `Gemma-4-E2B-it` and `EmbeddingGemma-300M`.

![NEUROSYNC On-Device AI Stack: Footprint vs Latency](../research_proofs/fig4_on_device_model_footprint_latency.png)

![Published Edge ASR, Vision Model & Finger-Tapping Accuracy Benchmarks](../research_proofs/fig9_asr_multilingual_and_cv_benchmarks.png)

---

## 6. Concurrent Memory Residency Budgets & `fig14` Roofline Contract (`12 GB` vs. `16 GB` SKUs)

To prevent Android 17 **`REASON_MEMORY_LIMITER` (`17`)** terminations, NEUROSYNC's memory accounting (`fig14`) strictly enforces three rules:

1. **System-Wide Physical RAM vs. Per-App Process Ceiling:** Total physical device DRAM (`12 GB` or `16 GB`) houses **System-Wide OS & Service Occupancy** (`Android 17 OS + OriginOS 7 UI + Camera HAL + Audio/DSP services ≈ 2.8–3.5 GB`), leaving `~8.5–9.2 GB` free physical RAM on 12 GB SKUs (`~12.5–13.2 GB` on 16 GB SKUs). Within that space, Android 17's cgroup v2 **`REASON_MEMORY_LIMITER`** enforces a **per-app process ceiling** on **`Anon + Swap` RSS + GPU/NPU VRAM allocations** (conservatively budgeted at **`~4.0–4.5 GB` safe working ceiling on 12 GB SKUs** and **`~6.0–6.5 GB` on 16 GB SKUs** before aggressive zRAM swap/kill risk).
2. **Zero Double-Counting of File-Backed `mmap` Weights:** `Gemma-4-E2B-it`'s `.litertlm` Int4 weight file (`~2.58 GB` on UFS 4.1 flash) is `mmap`-backed as **reclaimable file-backed page cache**, NOT anonymous heap. Under Android 17's `MemoryLimiter:AnonSwap` accounting, NEUROSYNC counts **only the measured active working set** (**`676 MB` GPU peak** or **`1,733 MB` CPU peak** on Galaxy S26 Ultra `[Technical Benchmark]`) toward the per-app `Anon + VRAM` budget, while tracking the `~2.58 GB` mapped file footprint separately against system-wide page-cache pressure.
3. **Mutual-Exclusion Residency Rules:**
   - **Never load `Gemma-4-E2B-it` simultaneously with 4 regional `IndicConformer` packs.** Only **1 active speech language** (`Moonshine-Base` `<200 MB` RSS *or* 1 `IndicConformer` language `~250–350 MB` RSS) resides in RAM at once.
   - **`EmbeddingGemma-300M`** (`206–272 MB` RSS for 256–1024 tokens) runs strictly **on-demand** during post-session RAG indexing/clinical summary retrieval, never concurrently with live `CameraX` CV pipelines.

### Canonical 3-Mode Active Residency Envelope (Process `Anon + VRAM` Working Set)

To align 1:1 with `fig14` Panel B and [10 — Mathematical & Statistical Proofs](./10_mathematical_and_statistical_proofs.md) (Theorem 6.4), NEUROSYNC evaluates per-app `REASON_MEMORY_LIMITER` (`Anon + Swap` + VRAM) budgets against `M_sys = 3.10 GB` nominal OS/OriginOS 7 occupancy (`2.8–3.5 GB` range) across three canonical concurrency envelopes:

| Component | Disk / File Footprint | Mode A: Mod 4/5A Seated CV + 1-Lang ASR | Mode B: Mod 2 Typical Upper-Bound Envelope (NPU Scan -> GPU VLM + On-Demand RAG) | Mode C: Mod 2 Worst-Case Fallback (CPU VLM + 640 MB Depth + 1024-tok RAG) |
|---|---|---|---|---|
| **Base App + Compose UI + `SQLCipher` + DSP** | `~45 MB` | `220 MB` | `220 MB` | `220 MB` |
| **`CameraX` `AHardwareBuffer` Ring (720p/1080p)** | `—` | `140 MB` | `140 MB` | `140 MB` |
| **`MediaPipe Hands / Pose` (GPU/NPU)** | `5.8–9.4 MB` | `75 MB` | `0 MB` | `0 MB` |
| **1 Active ASR (`IndicConformer` 1-lang OR `Moonshine-Base`)** | `~130–190 MB` / `~75 MB` | `300 MB` *(max 1 lang)* | `0 MB` | `0 MB` |
| **`Piper VITS` (`~30–60 MB`) + `Silero VAD` (`~2 MB`)** | `~32–62 MB` | `110 MB` + `2 MB` | `0 MB` | `0 MB` |
| **`YOLO26n` (`w8a8` NPU)** | `~3 MB` | `0 MB` | `40 MB` | `45 MB` |
| **`Depth-Anything-V2-Small` (INT8 NPU)** | `~28 MB` | `0 MB` | `180 MB` *(typ.)* | `640 MB` *(graph max)* |
| **`Gemma-4-E2B-it` (`LiteRT-LM` Int4)** | `~2.58 GB` (`mmap`, non-anon) | `0 MB` | **`676 MB`** *(GPU peak)* | **`1,733 MB`** *(CPU peak)* |
| **`EmbeddingGemma-300M` (NPU On-Demand RAG)** | `<200 MB` | `0 MB` | `241 MB` *(512-tok RSS)* | `272 MB` *(1024-tok RSS)* |
| **Total Per-App `Anon + VRAM` Working Set ($M_{\text{app}}$)** | `—` | **`847 MB` (`0.85 GB`)** | **`1,497 MB` (`1.50 GB`)** | **`3,050 MB` (`3.05 GB`)** |
| **Total Physical Occupancy ($M_{\text{sys}} = 3.10\text{ GB} + M_{\text{app}}$)** | `—` | **`3.95 GB`** | **`4.60 GB`** | **`6.15 GB`** *(`8.73 GB` even if full `2.58 GB` `.litertlm` `mmap` stays warm)* |
| **12 GB SKU Headroom vs. `4.0–4.5 GB` App Cap / `12.0 GB` DRAM** | `—` | **`>3.15 GB` app / `8.05 GB` DRAM** | **`>2.50 GB` app / `7.40 GB` DRAM** | **`>0.95 GB` app / `5.85 GB` DRAM** *(`3.27 GB` w/ warm `mmap`)* |
| **16 GB SKU Headroom vs. `6.0–6.5 GB` App Cap / `16.0 GB` DRAM** | `—` | **`>5.15 GB` app / `12.05 GB` DRAM** | **`>4.50 GB` app / `11.40 GB` DRAM** | **`>2.95 GB` app / `9.85 GB` DRAM** *(`7.27 GB` w/ warm `mmap`)* |

> **Sequential Lifecycle Optimization Note:** Mode B (`1,497 MB`) is deliberately modeled as a **conservative upper-bound envelope** assuming `EmbeddingGemma-300M` (`241 MB` RSS) and `Depth-Anything-V2-Small` (`180 MB` typ.) remain warm during the scan $\rightarrow$ coach transition. In steady-state runtime execution, releasing `Depth-Anything-V2-Small` immediately after the deterministic ordinal gate completes and loading `EmbeddingGemma-300M` strictly post-session drops live `Gemma-4-E2B-it` coaching residency even lower (`~1.04–1.08 GB` per-app). Even under Mode C worst-case CPU fallback (`3,050 MB`), per-app residency remains safely below the `4.0–4.5 GB` 12 GB SKU `REASON_MEMORY_LIMITER` boundary (`8.73 GB < 12.0 GB` physical DRAM even with the entire `2.58 GB` `.litertlm` file cache resident).

![LPDDR5X Memory-Bandwidth Roofline and 12/16 GB RAM Budget](../research_proofs/fig14_memory_bandwidth_roofline_and_ram_budget.png)

*(Figure `fig14` above renders the analytical `84.8 GB/s` LPDDR5X decode roofline alongside the explicit separation of system-wide OS/OriginOS 7 RAM, Android 17 `REASON_MEMORY_LIMITER` per-app working sets, and non-double-counted `.litertlm` file-backed `mmap` page cache.)*

---

## References

1. Qualcomm Technologies, Inc. (2026). *Snapdragon Leads the Agentic AI Age with Two of the World's Fastest Mobile SoCs (Snapdragon 8 Elite Extreme Gen 6 / SM8975)*. Official News Release (Sep 22, 2026). [URL: https://www.qualcomm.com/news/releases/2026/09/snapdragon-leads-the-agentic-ai-age-with-two-of-the-worlds-fastest-mobile-socs]
2. iQOO Mobile (2026). *iQOO 16 Official Technical Specifications (Malaysia Release, Dec 8, 2026)*. vivo/iQOO Product Parameters. [URL: https://www.iqoo.com/my/products/param/iqoo-16]
3. Android Developers (2026). *Android 17 (API Level 37) Summary & Behavior Changes: Memory Limiter (`REASON_MEMORY_LIMITER`), Safer Native DCL—C, Background Audio Hardening, and `android.hardware.npu`*. Google LLC. [URL: https://developer.android.com/about/versions/17/summary | https://developer.android.com/about/versions/17/behavior-changes-17]
4. Android Developers (2026). *`PowerManager.getThermalHeadroom(int)`, `HIGH_SAMPLING_RATE_SENSORS`, and `RangingManager` (`BleCsRangingCapabilities`) API Documentation*. Google LLC. [URL: https://developer.android.com/reference/android/os/PowerManager#getThermalHeadroom(int)]
5. Urbandroid Team (2025). *Don't Kill My App! Vivo / iQOO OriginOS Background Process & Battery Management Documentation*. [URL: https://dontkillmyapp.com/vivo]
6. Xu D, Zhang H, Yang L, et al. (2025). Fast On-device LLM Inference with NPUs (`llm.npu`). *Proceedings of the 30th ACM International Conference on Architectural Support for Programming Languages and Operating Systems (ASPLOS 2025)*. [arXiv:2407.05858]
7. Tan F, Lee R, et al. (2024). MobileQuant: Mobile-friendly Quantization for On-device Language Models. *arXiv preprint*. [arXiv:2408.13933]
8. AutoNeural Authors (2025). AutoNeural: Co-Designing Vision-Language Models for NPU Inference. *arXiv preprint*. [arXiv:2512.02924]
9. Li Y, et al. (2025). NANOMIND ("Tiny but Mighty"): Modular Brick Decomposition and Token-Aware Buffer Management for Multimodal Edge Inference. *ICLR 2026 / arXiv preprint*. [arXiv:2510.05109]
10. EuroSys 2026 Authors (2025). Scaling LLM Test-Time Compute with Mobile NPU on Smartphones. *European Conference on Computer Systems (EuroSys 2026)*. [arXiv:2509.23324]
11. PyTorch / Meta Edge Team (2026). ExecuTorch: A Unified PyTorch Solution to Run AI Models On-Device. *arXiv preprint*. [arXiv:2605.08195]
12. Google DeepMind (2026). *Gemma 4 E2B Instruction-Tuned (`google/gemma-4-E2B-it`) Model Card & LiteRT-LM Benchmarks*. Hugging Face. [URL: https://huggingface.co/google/gemma-4-E2B-it]
13. Schechter H, et al. / Google DeepMind (2025). EmbeddingGemma: Powerful and Lightweight Text Representations. *arXiv preprint*. [arXiv:2509.20354 | URL: https://huggingface.co/google/embeddinggemma-300m]
14. Qualcomm AI Hub & Ultralytics (2026). *YOLO26-Detection (`yolo26_det`) Qualcomm AI Hub Profile*. [URL: https://aihub.qualcomm.com/models/yolo26_det]
15. Yang L, Kang B, Huang Z, Zhao Z, Xu X, Feng J, Zhao H (2024). Depth Anything V2. *Advances in Neural Information Processing Systems (NeurIPS 2024)*. [arXiv:2406.09414 | URL: https://aihub.qualcomm.com/models/depth_anything_v2]
16. Bazarevsky V, Grishchenko I, Raveendran K, Zhu T, Zhang F, Grundmann M (2020). BlazePose: On-device Real-time Body Pose Tracking. *arXiv preprint*. [arXiv:2006.10204]
17. Zhang F, Bazarevsky V, Vakunov A, Tkachenka A, Sung G, Chang CL, Grundmann M (2020). MediaPipe Hands: On-device Real-time Hand Tracking. *arXiv preprint*. [arXiv:2006.10214]
18. Jeffries N, King E, Kudlur M, Nicholson G, Wang J, Warden P (2024). Moonshine: Speech Recognition for Live Transcription and Voice Commands. *arXiv preprint*. [arXiv:2410.15608]
19. Javed T, Gala J, P S, et al. (2023). Vistaar: Diverse Benchmarks and Training Sets for Indian Language ASR (AI4Bharat IndicConformer). *arXiv preprint*. [arXiv:2305.15386 | arXiv:2208.11761 | URL: https://huggingface.co/ai4bharat/indic-conformer-600m-multilingual]
20. Silero Team (2021–2025). *Silero VAD* & *Piper VITS / `sherpa-onnx`*. GitHub / Hugging Face. [URL: https://github.com/snakers4/silero-vad | https://huggingface.co/rhasspy/piper-voices | https://github.com/k2-fsa/sherpa-onnx]
21. Moore ST, MacDougall HG, Ondo WG (2008). Ambulatory monitoring of freezing of gait in Parkinson's disease. *Journal of Neuroscience Methods*, 167(2):340–348. [PMID: 17928063]
22. Ozinga SJ, Koop MM, Linder SM, Machado AG, Dey T, Alberts JL (2017). Three-dimensional evaluation of postural stability in Parkinson's disease with mobile technology. *NeuroRehabilitation*, 41(1):211–218. [PMID: 28527232 | PMCID: PMC13488994]
