# Winning Architecture, Deployment, Benchmarking & Demo Blueprint: **SparshGraph** (`EDU-02`)

**Audit Date:** December 14, 2026  
**Selected #1 Solution:** **SparshGraph** — *Offline Spatial-Haptic STEM Diagram Explorer* (Track: **Smart Education** | Score: **91/100** in [`05_scoring_top5_and_selection.md`](./05_scoring_top5_and_selection.md))  
**Target Hardware & OS:** **iQOO 16** (`SM8975` Snapdragon 8 Elite Extreme Gen 6, Adreno 850 GPU, Hexagon NPU, 12/16 GB LPDDR5X Ultra Pro, UFS 4.1, 6.85" 165 Hz AMOLED, X+Z Dual-Axis Linear Motor, Android 17 API 37, OriginOS 7) per [`01_hardware_sensors_stack.md`](./01_hardware_sensors_stack.md).  
**Hackathon Scoring Alignment:** 60/100 Finale points are awarded on-device (`30` working solution on iQOO 16 + `20` AI & phone usage + `10` non-rooted `HackTracker` telemetry: battery, temperature, memory, CPU/GPU load, phone capabilities, AI agent steps) ([Reskilll Terms, Dec 10, 2026](https://iqoobuilderscup.reskilll.com/terms/)).

---

## 1. Complete End-to-End Technical Architecture (Part VII, Sec. 15)

### 1.1 Stack Choice: Native Android (Kotlin + Jetpack Compose + C++ JNI/NDK) vs. Flutter

| Engineering Criterion | Native Android (Kotlin + Compose + C++ JNI/NDK) | Flutter (Dart + Platform Channels) | Verdict |
| :--- | :--- | :--- | :--- |
| **Touch-to-Haptic Latency (165 Hz)** | Direct `View.dispatchTouchEvent` -> C++/Kotlin spatial R-tree hit-test -> `VibratorManager` + `AudioTrack` (`<6 ms` target). | Platform channel serialization (`Dart -> JNI -> Android`) adds jitter during 165 Hz continuous finger sweeps. | **Native wins** |
| **TalkBack Explore-by-Touch Override** | Direct `AccessibilityDelegate` + `AccessibilityNodeProvider` + `requestDisallowInterceptTouchEvent` inside custom `DiagramExploreView`. | Flutter's `Semantics` tree wraps a single canvas surface awkwardly, risking TalkBack drag-hijack. | **Native wins** |
| **AI Runtime Integration** | First-class `com.google.ai.edge.litertlm:litertlm-android`, `onnxruntime-android`, `sherpa-onnx`, OpenCV NDK, zero-copy `AHardwareBuffer`. | Requires writing custom C++ FFI/MethodChannel bridges for `LiteRT-LM`, `sherpa-onnx`, and OpenCV anyway. | **Native wins** |
| **Android 17 Memory & DCL Rules** | Direct `ApplicationExitInfo` (`REASON_MEMORY_LIMITER`), `getThermalHeadroom(10)`, `useLegacyPackaging = true` read-only `.so` control. | Extra Dart VM heap (~40–80 MB) competes with `Gemma-4-E2B-it` under Android 17 RAM ceilings. | **Native wins** |

**Decision:** **100% Native Android (Kotlin + Jetpack Compose + C++20 NDK/JNI)**.

---

### 1.2 Exact Gradle Configuration (`app/build.gradle.kts`) & `AndroidManifest.xml`

#### `app/build.gradle.kts` (Aligned with [`01_hardware_sensors_stack.md`](./01_hardware_sensors_stack.md) & [`02_models_and_runtimes.md`](./02_models_and_runtimes.md))
```kotlin
plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
    id("org.jetbrains.kotlin.plugin.compose")
}

android {
    namespace = "com.sparshgraph.app"
    compileSdk = 37

    defaultConfig {
        applicationId = "com.sparshgraph.app"
        minSdk = 31 // Android 12+ required for LiteRT NPU & VibrationEffect.Composition primitives
        targetSdk = 37 // Android 17
        versionCode = 1
        versionName = "1.0.0"

        ndk {
            abiFilters.add("arm64-v8a")
        }
        externalNativeBuild {
            cmake {
                cppFlags += listOf("-std=c++20", "-O3")
                arguments += listOf("-DANDROID_STL=c++_shared")
            }
        }
    }

    packaging {
        jniLibs {
            // MANDATORY for QNN / FastRPC / sherpa-onnx / OpenCV .so extraction on Android 17
            useLegacyPackaging = true
        }
    }

    externalNativeBuild {
        cmake {
            path = file("src/main/cpp/CMakeLists.txt")
            version = "3.22.1"
        }
    }

    androidResources {
        // Keep large GGUF/TFLite/ONNX assets uncompressed if bundled in assets/
        noCompress += listOf("litertlm", "tflite", "onnx", "bin", "ort")
    }
}

dependencies {
    // UI & Lifecycle
    implementation(platform("androidx.compose:compose-bom:2026.05.00"))
    implementation("androidx.compose.ui:ui")
    implementation("androidx.compose.material3:material3")
    implementation("androidx.activity:activity-compose:1.10.1")

    // CameraX (Main Rear Camera ID 0 single-shot + ImageAnalysis preview)
    val cameraxVersion = "1.5.2"
    implementation("androidx.camera:camera-core:$cameraxVersion")
    implementation("androidx.camera:camera-camera2:$cameraxVersion")
    implementation("androidx.camera:camera-lifecycle:$cameraxVersion")

    // On-Device GenAI: LiteRT-LM (Primary GPU ML Drift + NPU) & LiteRT Core
    implementation("com.google.ai.edge.litertlm:litertlm-android:latest.release")
    implementation("com.google.ai.edge.litert:litert:2.3.0")
    implementation("com.google.ai.edge.litert:litert-gpu:2.3.0")
    // Optional QNN runtime when deploying verified QNN context binaries / ORT QNN EP:
    // implementation("com.qualcomm.qti:qnn-runtime:2.37.0")

    // Deterministic OCR (PP-OCRv5) via ONNX Runtime Mobile (XNNPACK CPU)
    implementation("com.microsoft.onnxruntime:onnxruntime-android:1.21.0")

    // Offline ASR (Moonshine-Base / IndicConformer) + Silero VAD + Piper TTS
    // Bundled via sherpa-onnx Android AAR (https://github.com/k2-fsa/sherpa-onnx)
    implementation(files("libs/sherpa-onnx-android.aar"))

    // OpenCV Android SDK (C++ NDK static/shared linked in CMakeLists.txt for blur/quad/Hough/skeleton)
    implementation(files("libs/opencv-android.aar"))

    // Encrypted Local Study Vault & Strong Biometric Lock
    implementation("net.zetetic:sqlcipher-android:4.6.1@aar")
    implementation("androidx.sqlite:sqlite-ktx:2.5.0")
    implementation("androidx.biometric:biometric:1.2.0-alpha05")

    // Structured JSON validation
    implementation("org.jetbrains.kotlinx:kotlinx-serialization-json:1.7.3")
}
```

#### `AndroidManifest.xml` (Android 17 API 37 Compliant)
```xml
<manifest xmlns:android="http://schemas.android.com/apk/res/android">

    <!-- Mandatory in Android 17 (API 37) for NPU hardware access -->
    <uses-feature android:name="android.hardware.npu" android:required="false" />
    <uses-feature android:name="android.hardware.camera" android:required="true" />
    <uses-feature android:name="android.hardware.camera.autofocus" android:required="false" />

    <uses-permission android:name="android.permission.CAMERA" />
    <uses-permission android:name="android.permission.RECORD_AUDIO" />
    <uses-permission android:name="android.permission.VIBRATE" />
    <uses-permission android:name="android.permission.USE_BIOMETRIC" />
    <!-- Note: ZERO INTERNET permission declared! Proves 100% offline air-gap to judges. -->

    <application
        android:name=".SparshGraphApp"
        android:allowBackup="false"
        android:extractNativeLibs="true"
        android:largeHeap="true"
        android:label="@string/app_name"
        android:supportsRtl="true">

        <activity
            android:name=".MainActivity"
            android:exported="true"
            android:screenOrientation="portrait">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>
</manifest>
```
> **Android 17 & Privacy Advantage:** Omitting `<uses-permission android:name="android.permission.INTERNET" />` completely makes it **OS-verifiable** that SparshGraph cannot make any cloud API call. Note also: Android 17 ignores `screenOrientation="portrait"` on `sw >= 600dp` (tablets/Desktop Mode), so the Compose UI uses `BoxWithConstraints` / `WindowSizeClass` to keep the `DiagramExploreView` aspect-locked cleanly on any window size.

---

### 1.3 Modular System Architecture

```mermaid
flowchart TB
    subgraph Sensors["iQOO 16 Hardware & Sensors (Foreground Only)"]
        CAM["CameraX ID 0 (50MP OV50Q OIS)\n1080p Preview + 12.5MP Still"]
        TOUCH["165Hz Capacitive Touch\nMotionEvent (x, y)"]
        MIC["Mic Array (16kHz PCM)\nHold-to-Ask Button"]
        THERM["PowerManager\ngetThermalHeadroom(10)"]
    end

    subgraph NativePipeline["C++ JNI & On-Device AI Pipeline"]
        GATE["OpenCV Quality Gate (Oryon CPU)\nLaplacian Blur + Glare + Quad Warp"]
        VEC["OpenCV Vectorizer (Oryon CPU, <15ms)\nSkeleton + HoughLinesP + Junction Graph"]
        OCR["PP-OCRv5 Mobile (ORT XNNPACK CPU)\n~30MB INT8 | ~25-65ms est."]
        VLM["Gemma-4-E2B-it (LiteRT-LM Int4, ~2.58GB)\nAdreno 850 ML Drift GPU / Hexagon NPU\nSchema-Locked Topology & VQA"]
        ASR["Silero VAD + Moonshine-Base / IndicConformer\n(sherpa-onnx ORT CPU, ~74MB)"]
        TTS["Piper VITS TTS (sherpa-onnx CPU, ~40MB)\n+ Low-Latency Stereo AudioTrack"]
    end

    subgraph UX["Spatial-Haptic & Persistence Layer"]
        GRAPH["Deterministic Spatial Graph JSON\n(Pixel-Exact CV Geometry + VLM Semantics)"]
        HIT["Spatial R-Tree Hit-Test (<6ms, CPU)"]
        HAP["VibratorManager (X+Z Linear Motor)\nPRIMITIVE_TICK / PRIMITIVE_CLICK"]
        VAULT["SQLCipher Encrypted Vault\n+ BiometricPrompt KeyStore"]
    end

    CAM --> GATE
    GATE -- "Pass" --> VEC
    GATE -- "Pass" --> OCR
    VEC --> VLM
    OCR --> VLM
    VLM --> GRAPH
    VEC --> GRAPH
    OCR --> GRAPH
    GRAPH --> VAULT
    GRAPH --> HIT
    TOUCH --> HIT
    HIT --> HAP
    HIT --> TTS
    MIC --> ASR
    ASR --> VLM
    THERM -. "headroom >= 0.85:\ncap ctx/throttle" .-> VLM
```

1. **`CameraCaptureModule`:** Binds CameraX exclusively to `CameraSelector.DEFAULT_BACK_CAMERA` (`ID 0`). Runs `ImageAnalysis` at `1080p` (`STRATEGY_KEEP_ONLY_LATEST`) solely for the audio-guided page-quad & sharpness lock, then triggers a single `12.5 MP` JPEG/YUV capture and **immediately unbinds CameraX** so the ISP sleeps 95% of study time.
2. **`OpenCvVectorizerModule` (C++20 JNI):** Applies adaptive thresholding (`cv::adaptiveThreshold`), perspective four-point warp, morphological thinning (`Zhang-Suen`), `cv::HoughLinesP`, and connected-component junction detection (`degree >= 3` or `degree == 1` endpoints) to emit **100% pixel-accurate normalized coordinates `[0..1000]`**.
3. **`OcrModule` (`PP-OCRv5` via ORT):** Runs `PP-OCRv5_mobile_det` + `PP-OCRv5_mobile_rec` (or `devanagari_PP-OCRv5_mobile_rec`) in `ONNX Runtime Mobile` (`XNNPACK`, 4 Oryon threads). Labels with `min(char_conf) < 0.75` are tagged `"uncertain": true` in the graph.
4. **`TopologyVlmModule` (`Gemma-4-E2B-it` via `LiteRT-LM`):** Receives `[warped_diagram_crop (512×512) + OCR_boxes_JSON + CV_nodes_edges_JSON]`. Constrained decoding / JSON schema validation forces output to `{ "diagram_type", "nodes": [{"id", "label", "cv_node_ref", "role"}], "edges": [{"from", "to", "relation"}], "summary" }`. If `Gemma-4-E2B-it` references a non-existent `cv_node_ref`, the validator discards the hallucinated edge and keeps the raw OpenCV geometry.
5. **`DiagramExploreView` & `HapticAudioEngine`:**
   - Custom Android `View` with `ViewCompat.setAccessibilityDelegate` and a custom `AccessibilityNodeProvider` that claims raw `MotionEvent` `ACTION_HOVER_MOVE` / `ACTION_MOVE` streams when exploration mode is active, while exposing a two-finger double-tap (`MotionEvent.getPointerCount() == 2`) to trigger Voice Q&A and a top-left TalkBack-accessible "Exit Explore" button.
   - Maps `(x, y)` against the pre-indexed 2D spatial grid (`<6 ms` lookup):
     - **Edge crossing:** `VibrationEffect.Composition.addPrimitive(PRIMITIVE_TICK, 0.75f)` + stereo sine earcon (`pan = x_norm * 2 - 1`, `freq = 220 + (1 - y_norm) * 660 Hz`).
     - **Node/Vertex dwell (`>120 ms` within `24 dp` radius):** `PRIMITIVE_CLICK` double-pulse + `Piper` spoken label (`"Node B, 60 degrees, connected to A and C"`).
6. **`SpeechModule` (`sherpa-onnx`):** Push-to-talk (or two-finger double-tap) opens `AudioRecord` (`16 kHz` mono PCM, `VOICE_RECOGNITION`), gated by `Silero VAD`, transcribed by `Moonshine-Base` (English) or `IndicConformer` (Hindi/regional), fed to `Gemma-4-E2B-it` with the Spatial Graph JSON in prompt context, and spoken via `Piper VITS`.
7. **`ThermalMemoryGovernor`:** Polls `PowerManager.getThermalHeadroom(10)` every `8s` during active inference. If `headroom >= 0.85`, caps VLM output tokens (`maxTokens = 96`) and pauses background vault indexing; logs `ApplicationExitInfo` on startup to detect any prior `REASON_MEMORY_LIMITER` (`17`) kill and auto-switches to lean `1K` KV cache mode.

---

### 1.4 Reliability & Graceful Degradation Matrix

| Failure / Edge Scenario | Detection Signal | Deterministic Mitigation & User Feedback (Audio + Haptic) |
| :--- | :--- | :--- |
| **100% Offline / Airplane Mode** | Zero `INTERNET` permission | All weights (`~2.75 GB`), OCR, CV, ASR, TTS, and SQLCipher DB live locally in `filesDir`. Zero network calls attempted. |
| **Day-0 `SM8975` NPU Init Failure** | `LiteRT` `CompiledModel.create(NPU)` throws or logs unsupported HTP arch | Catch exception on startup -> **automatically bind `Accelerator.GPU` (`ML Drift` OpenCL)** -> log fallback cleanly; UX remains `<3.5s` warm. |
| **VLM Inference Timeout / Crash** | `LiteRT-LM` exception or `>8s` timeout | Immediately render **Deterministic CV + OCR Spatial Graph** (OpenCV edges + `PP-OCRv5` labels work without VLM!); speak *"Quick mode ready: feel lines and labels; AI summary unavailable."* |
| **Android 17 `REASON_MEMORY_LIMITER`** | `ActivityManager.getHistoricalProcessExitReasons` (`17` or `"MemoryLimiter:AnonSwap"`) | On next launch, switch `Gemma-4-E2B-it` to `1024`-token KV cache, unload `Moonshine`/`Piper` during VLM prefill, and free OpenCV Mats eagerly (`Mat.release()`). |
| **Thermal Stress (`headroom >= 0.85`)** | `PowerManager.getThermalHeadroom(10) >= 0.85` | Camera ISP already sleeps after 1st shot; cap VLM `maxTokens = 96`, enforce `1.5s` cooldown between Q&A turns, speak *"Cooling pause"* only if `>= 1.0`. |
| **Camera or Mic Permission Denied** | `ActivityResultContracts.RequestPermission` = `false` | Without `CAMERA`: allow loading saved/demo NCERT diagrams from local vault. Without `RECORD_AUDIO`: enable on-screen accessible preset Q&A chips via TalkBack. |
| **Missing Haptic Primitives (Non-iQOO Test Phone)** | `Vibrator.areAllPrimitivesSupported(PRIMITIVE_TICK, PRIMITIVE_CLICK) == false` | Fallback to `VibrationEffect.createWaveform(longArrayOf(0, 14), intArrayOf(0, 200), -1)` + full stereo audio earcons. |
| **Blurry / Glare-Washed Photo** | Laplacian variance `< 120.0` or saturated pixels `> 18%` | Reject *before* OCR/VLM compute; vibrate warning buzz and speak *"Too blurry, hold steady 15 cm higher"* (saves battery & prevents garbage graphs). |

---

## 2. 14-Step Development & Deployment Workflow

| Step | Stage | Host / Phone Command & Exact Action |
| :--- | :--- | :--- |
| **1** | **Model Selection** | Lock Apache-2.0 / MIT stack: `Gemma-4-E2B-it` (Apache 2.0, `.litertlm`), `PP-OCRv5 Mobile` (Apache 2.0, `.onnx`), `Moonshine-Base` (MIT, `.onnx`), `Piper VITS` (MIT, `.onnx`), `Silero VAD` (MIT, `.onnx`). |
| **2** | **Weight Download** | Host: `huggingface-cli download litert-community/gemma-4-E2B-it-litert-lm --local-dir ./models/gemma4`; download `PP-OCRv5_mobile` ONNX & `sherpa-onnx` `moonshine-base` + `vits-piper-en_US-lessac-medium` / `hi_IN`. |
| **3** | **License Check** | Verify `LICENSE` files in every downloaded model directory (`Apache-2.0` / `MIT`); explicitly **exclude** `sarvamai/sarvam-1` (non-commercial) and `Qwen2.5-Omni-3B` (research-only) per Reskilll IP rules. |
| **4** | **Conversion & Quantization** | Use official `LiteRT-LM` INT4 `.litertlm` bundle for `Gemma-4-E2B-it` (`~2.58 GB`); quantize `PP-OCRv5` to dynamic/static INT8 via `onnxruntime.quantization` (`x86_64` host) if needed; validate GBNF/JSON schema prompt. |
| **5** | **Post-Quant Validation** | Host Python smoke-test on 10 NCERT diagrams: verify `PP-OCRv5` character accuracy `>= 90%`, `Gemma-4-E2B-it` valid JSON schema rate `>= 95%`, and `Moonshine-Base` WER `< 5%`. |
| **6** | **Runtime Setup** | Configure `app/build.gradle.kts` (`compileSdk = 37`, `minSdk = 31`, `abiFilters += "arm64-v8a"`, `useLegacyPackaging = true`), `AndroidManifest.xml` (`android.hardware.npu`), and CMake OpenCV NDK build. |
| **7** | **APK & Asset Packaging** | Bundle small models (`PP-OCRv5` ~30 MB, `Moonshine-Base` ~74 MB, `Piper` ~40 MB, `Silero VAD` ~2 MB = `~146 MB`) inside `app/src/main/assets/`; stage `gemma-4-E2B-it.litertlm` (`~2.58 GB`) for UFS 4.1 sideload/Asset Delivery. |
| **8** | **Install & Push** | Host: `./gradlew assembleRelease` -> `adb install -r app/build/outputs/apk/release/app-release.apk` -> `adb shell mkdir -p /data/local/tmp/sparshgraph` (or app `filesDir` via `adb push` + `run-as com.sparshgraph.app cp`). |
| **9** | **Physical iQOO 16 Run** | Launch in **Airplane Mode**; grant `CAMERA` + `RECORD_AUDIO`; verify `OpenCV` quad lock -> `PP-OCRv5` -> `Gemma-4-E2B-it` -> `DiagramExploreView` X+Z haptics + stereo earcons. |
| **10** | **Prove NPU vs. GPU `ML Drift` Execution** | **Step 10a (Logcat):** `adb logcat -c; adb logcat \| grep -E "LiteRT\|Qnn\|FastRPC\|OpenCL\|MLDrift"` (confirm `libQnnHtpV*Skel.so` + `_dom=cdsp` for NPU, OR `ML Drift OpenCL` kernel init without `XNNPACK` CPU fallback).<br>**Step 10b (ORT CPU-fallback ban):** If testing ORT QNN EP, set `session.disable_cpu_ep_fallback = "1"` + `profiling_level = "optrace"` and parse `*_qnn.log` with `qnn-profile-viewer`.<br>**Step 10c (Perfetto):** Capture `adb shell perfetto` (`sched_switch`, `power/cpu_frequency`, `android.atrace`) -> inspect in `ui.perfetto.dev` to confirm CPU cores aren't pinned at 5.01 GHz during VLM prefill/decode. |
| **11** | **Benchmarking** | Run 30-minute continuous study simulation while logging `dumpsys meminfo`, `getThermalHeadroom(10)`, `dumpsys batterystats`, and frame-time histograms (`gfxinfo`). |
| **12** | **Optimization** | Tune `ImageAnalysis` to `1080p`, VLM image crop to `512×512`, KV cache to `2048` tokens, and unload `Moonshine` during VLM prefill if 12 GB SKU RAM pressure rises. |
| **13** | **Rebuild** | Re-run `./gradlew clean assembleRelease`, verify APK native libs (`unzip -l app-release.apk \| grep .so`), and check `targetSdk = 37` strict lint. |
| **14** | **Final Smoke Test** | Cold-boot iQOO 16 in Airplane Mode, run 5 fresh diagrams + 5 voice questions + TalkBack on/off toggle; confirm zero crashes/ANRs. |

---

## 3. Physical Phone Benchmarking & `HackTracker` Profiling Plan

> **Note:** On Dec 14, 2026, physical `iQOO 16` (`SM8975`) benchmarks have not yet been captured by our team; targets below distinguish **Reference Hardware Measurements** (from [`02_models_and_runtimes.md`](./02_models_and_runtimes.md)) from **iQOO 16 Finale Targets (Estimate)**.

| Metric | Measurement Command / Tool | Target KPI (iQOO 16 Finale) | Reference Baseline |
| :--- | :--- | :--- | :--- |
| **CPU Utilization** | `adb shell top -H -p $(pidof com.sparshgraph.app)` / Perfetto | `< 25%` avg during touch exploration; burst `< 70%` during 65 ms OCR/CV | Oryon `2×5.01 + 3×4.03 + 3×3.74 GHz` |
| **GPU / NPU Offload** | `adb logcat \| grep -E "LiteRT\|MLDrift\|Qnn\|FastRPC"` + Perfetto | **100% VLM prefill & decode on Adreno 850 (`ML Drift`) or Hexagon HTP** | `Gemma-4-E2B` S26U GPU: `52.1 tok/s`, `0.3s` TTFT |
| **Snap-to-Explore Latency** | App stopwatch trace (`ATrace_beginSection("snap_to_explore")`) | **`< 3.5 s` warm** (CV `<15 ms` + OCR `<65 ms` + VLM `<2.5 s`) | Estimate on `SM8975` |
| **Touch-to-Haptic Latency** | `Choreographer` + `MotionEvent` timestamp delta | **`< 16 ms`** (within 1–2 frames at 165 Hz = 6.06 ms/frame) | Native `View.dispatchTouchEvent` |
| **Peak App RAM (PSS)** | `adb shell dumpsys meminfo com.sparshgraph.app` | **`< 2.2 GB` PSS** on 12 GB SKU (`< 3.0 GB` on 16 GB); **0** `REASON_MEMORY_LIMITER` kills | S26U `Gemma-4-E2B` GPU peak: `676 MB` |
| **UFS 4.1 Storage Footprint** | `adb shell du -sh /data/data/com.sparshgraph.app` | **`~2.85 GB` total** (APK + `Gemma-4-E2B` 2.58 GB + OCR/ASR/TTS ~150 MB) | UFS 4.1 sequential read >3 GB/s |
| **Battery Drain** | `adb shell dumpsys batterystats com.sparshgraph.app` | **`< 6%` per 30-min active study session** (on 8,100–8,300 mAh cell) | Single-shot ISP sleep keeps avg `< 1.5 W` |
| **Skin Temperature / Thermal** | `PowerManager.getThermalHeadroom(10)` + `dumpsys thermalservice` | **`headroom < 0.80`** (`THERMAL_STATUS_NONE` / `LIGHT`) over 30 min | `8.5K` VC (`29,453 mm²` graphite) |
| **30-Min Stability & ANRs** | `adb shell dumpsys activity exit-info com.sparshgraph.app` | **0 crashes, 0 ANRs, 0 `REASON_MEMORY_LIMITER` (`17`)** | Android 17 `ApplicationExitInfo` |
| **OriginOS 7 Compliance** | Screen-off 5-min test + `adb shell dumpsys deviceidle` | Foreground-only interactive UX (no silent bg polling to be killed by OriginOS) | `dontkillmyapp.com/vivo` |

---

## 4. User Validation Plan (50-Figure NCERT Dataset + Blindfolded Pilot)

1. **50-Figure NCERT STEM Benchmark Dataset (Pre-collected Offline Test Pack):**
   - **15 Geometry Figures** (Class 8–10 triangles, circles with chords/tangents, parallel transversals).
   - **15 Physics/Circuit Schematics** (Class 10–12 Wheatstone bridges, series-parallel resistors, ray optics lenses/prisms).
   - **10 Cartesian Plots** (linear/quadratic graphs, $V$-$I$ Ohm's law curves, distance-time plots).
   - **10 Hand-Drawn Whiteboard/Notebook Sketches** (skewed angles, uneven marker ink, teacher handwriting).
2. **Controlled A/B Pilot Protocol (`N = 10–15` Blindfolded / Low-Vision Participants):**
   - **Baseline (Control):** Flat text-captioning (unguided VLM paragraph description, matching *Seeing AI* / *Be My AI* interaction style).
   - **Intervention:** **SparshGraph** (audio aim -> snap -> X+Z haptic edge/vertex exploration + stereo earcons + voice Q&A).
   - **Tasks:** (1) Identify triangle/circuit vertex labels and connections, (2) trace a closed loop or ray path, (3) answer 3 comprehension questions per figure.
3. **Validation Metrics & Acceptance Thresholds:**
   - **OCR Label Character Accuracy:** `>= 90%` on printed NCERT; `>= 80%` on neat whiteboard sketches.
   - **OpenCV Topology Edge F1:** `>= 0.85` on printed diagrams (vs. human-annotated ground truth).
   - **Hallucination / False-Edge Rate:** `<= 5%` of VLM Q&A claims referencing non-existent nodes/edges.
   - **Task Completion & Time Saved:** `>= 85%` blindfolded task success rate and `>= 40%` faster spatial comprehension vs. flat-caption control.
   - **Failure / Unusable Capture Rate:** `< 10%` after quality-gate repositioning prompt.

---

## 5. Hackathon Execution Roadmap (48-Hour Prototype & 30-Hour Bengaluru Finale)

### 48-Hour Prototype Build Roadmap (Round 2 Online Build -> Finale Ready)

| Phase | Scope & Deliverables | Est. Time | Dependencies | Key Risks | Acceptance Criteria |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Problem & Data Prep** | Assemble 50-figure NCERT + whiteboard test pack; lock GBNF/JSON schema; verify all Apache-2.0/MIT model weights (`Gemma-4-E2B-it`, `PP-OCRv5`, `Moonshine-Base`, `Piper`). | **4h** (H0–4) | Hugging Face / `litert-lm` downloads | Large 2.58 GB download slow on venue Wi-Fi | All weights cached locally on laptop + test phone; license audit 100% OSI-clean. |
| **2. Technical PoC** | Standalone Android test harness running OpenCV JNI blur/Hough/junctions + `PP-OCRv5` ORT + `Gemma-4-E2B-it` (`LiteRT-LM` GPU/NPU) on a single NCERT triangle. | **10h** (H4–14) | Android NDK + OpenCV SDK + `litertlm-android` | `SM8975` NPU AOT mismatch; `useLegacyPackaging` missing | End-to-end JSON graph generated offline in `< 4s`; `logcat` confirms GPU/NPU execution. |
| **3. Core App & UX** | Build `CameraCaptureModule` (audio-guided quad lock), `DiagramExploreView` (TalkBack Explore-by-Touch override, X+Z `VibrationEffect.Composition`, stereo `AudioTrack`), `sherpa-onnx` voice Q&A, `SQLCipher` vault. | **16h** (H14–30) | Phase 2 JNI & model bindings | TalkBack intercepting single-finger drags | Blindfolded team member traces a triangle & hears vertex labels + answers 1 voice question. |
| **4. Optimization & Profiling** | Add `getThermalHeadroom(10)` throttling, `REASON_MEMORY_LIMITER` guard, `Mat.release()` leak audit, `Perfetto` + `dumpsys meminfo` tuning. | **8h** (H30–38) | Phase 3 integrated APK | Memory spikes >3 GB when Mic + VLM overlap | `< 2.2 GB` peak PSS, `< 3.5s` warm snap-to-explore, `< 16 ms` touch-to-haptic, 0 LMK kills. |
| **5. Validation & Stress Test** | Run 50-figure NCERT benchmark + 5-person blindfolded A/B pilot; log accuracy, edge F1, latency, and battery/thermal over 30-min session. | **6h** (H38–44) | Phase 4 release APK | Whiteboard glare / faint pencil lines failing CV | `>= 85%` printed edge F1, `<= 5%` VLM hallucination, 0 crashes in 30-min run. |
| **6. Final Demo & Pitch Polish** | Pre-load fallback NCERT vault, script 30s/2m/5m demo, record backup video, verify **Airplane Mode** cold-boot on iQOO 16. | **4h** (H44–48) | Phase 5 verified APK | Live stage lighting glare / audio feedback | Rehearsed 2-min live blindfolded judge demo + deterministic CV/OCR fallback tested. |

> **Mapping to the 30-Hour Bengaluru On-Ground Finale (Dec 26–27):** Since Round 2 (Dec 16–20) already builds the core prototype, the 30-hour Bengaluru sprint compresses Phases 1–3 into **Hours 0–12** (porting & validating on the loaned iQOO 16 `SM8975`, calibrating X+Z `PRIMITIVE_TICK`/`CLICK` intensities, and verifying `LiteRT` NPU vs. `ML Drift` OpenCL), dedicates **Hours 12–22** to Phase 4 (`HackTracker` thermal/RAM tuning + TalkBack polish), **Hours 22–27** to Phase 5 (20+ NCERT figures in airplane mode), and **Hours 27–30** to Phase 6 before the Dec 27 build freeze.

---

## 6. Final Presentation & Live Demo Strategy (Part VIII, Sec. 16)

1. **30-Second Hook:**
   > *"Over 5 million visually impaired Indians (50.3 lakh per Census 2011) can read history with TalkBack—but the moment a teacher draws a triangle or Wheatstone bridge on the board, blind and low-vision STEM students are locked out. Refreshable Braille displays cost ₹1.5 to ₹3 lakh. **SparshGraph** turns any iQOO 16 into a zero-cloud tactile STEM canvas: snap any textbook diagram in airplane mode, and **feel** every line, junction, and circuit branch under your fingertip."*
2. **2-Minute Live Technical Demo (On Loaned iQOO 16 in Airplane Mode):**
   - **0:00–0:20 (Air-Gap Proof):** Pull down Quick Settings on stage showing **Airplane Mode ON** (plus zero `INTERNET` permission in App Info).
   - **0:20–0:55 (Blindfolded Judge Capture & Exploration):** Hand a blindfold and an NCERT physics Wheatstone bridge sheet to a judge. Audio guidance aligns the 50 MP camera -> 1 shutter snap -> `<3s` extraction -> judge sweeps finger across the 6.85" 165 Hz screen, feeling **sharp X+Z linear-motor ticks** on wires, double-clicks on resistor nodes, and stereo pitch shifts.
   - **0:55–1:35 (Grounded Voice Q&A):** Judge holds two fingers on screen and asks *"What is the resistance between A and C?"* -> `Moonshine-Base` + `Gemma-4-E2B-it` answers concisely from the verified Spatial Graph JSON -> `Piper` speaks back.
   - **1:35–2:00 (Edge-Case & Engineering Proof):** Snap a **deliberately hard skewed hand-drawn whiteboard sketch** (showing perspective deskew + uncertain label flagging), then flash the on-screen **Telemetry Pill** (`Adreno 850 ML Drift / Hexagon HTP | Peak PSS 1.8 GB | Thermal Light`).
3. **5-Minute Full Pitch Structure:**
   - *Min 0–1:* Hook + IIT Delhi ASSISTECH tactile STEM gap + why cloud VLMs/flat captions fail in exam halls.
   - *Min 1–3:* Live 2-minute iQOO 16 Airplane-Mode Blindfolded Demo (NCERT circuit + skewed whiteboard).
   - *Min 3–4:* Hybrid Architecture deep dive (why OpenCV + `PP-OCRv5` guarantee **zero coordinate hallucination** while `Gemma-4-E2B-it` handles semantics, plus Android 17 `android.hardware.npu` & `getThermalHeadroom(10)`).
   - *Min 4–5:* 50-figure NCERT validation metrics, sustainability (zero cloud cost, open Apache-2.0/MIT stack, school/NGO offline APK distribution), and Q&A.
4. **Deterministic Backup Demo (If VLM Stalls on Stage):**
   - A 1-tap **"Deterministic Fast Mode"** toggle (or automatic 8s VLM timeout) bypasses `Gemma-4-E2B-it` and renders the **OpenCV vector graph + `PP-OCRv5` labels** in `<120 ms`, preserving 100% of the X+Z haptic tracing, stereo earcons, and node label readouts live on stage!

---

## 7. Risks, Limitations & Fallbacks

| Risk Category | Specific Failure Mode | Likelihood | Mitigation / Fallback |
| :--- | :--- | :--- | :--- |
| **Day-0 `SM8975` NPU Support** | `LiteRT` prebuilt Qualcomm NPU modules (publicly documented to `v81`/`SM8850`) fail AOT/JIT on `SM8975` HTP | **Medium** | `CompiledModel.Options(Accelerator.NPU, Accelerator.GPU)` + `ML Drift` OpenCL GPU primary fallback (already verified `52.1 tok/s` on S26U ref); zero stage disruption. |
| **TalkBack Drag Interception** | TalkBack consumes single-finger swipes as "next element" instead of passing `(x, y)` to `DiagramExploreView` | **High if untested** | Custom `AccessibilityDelegate` + `AccessibilityNodeProvider` Explore-by-Touch override; test with TalkBack ON in Phase 3 & 5. |
| **OriginOS 7 Background Kill** | OriginOS kills backgrounded services during idle | **Low (by design)** | App is **100% foreground-interactive** during capture and exploration; zero background daemons needed. |
| **Dense / Overlapping Diagrams** | Handwritten chalkboards with crossed-out lines or overlapping arrows confuse Hough line segments | **Medium** | Adaptive thresholding + user `"uncertain label"` flags + two-finger tap to re-snap closer crop; never invent coordinates. |
| **Android 17 RAM Ceiling** | `Gemma-4-E2B-it` + Camera + `sherpa-onnx` simultaneously trigger `REASON_MEMORY_LIMITER` on 12 GB SKU | **Low-Medium** | Unbind CameraX immediately after 1st shot; release OpenCV Mats; unload `Moonshine` during VLM prefill if free RAM `< 2.5 GB`. |
