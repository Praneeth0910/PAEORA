# Hardware, Sensor Ecosystem & On-Device AI Stack Verification: iQOO 16 (iQOO Builders Cup 2026)

**Audit Date:** December 14, 2026  
**Target Event:** iQOO Builders Cup – India Edition (Registration Dec 9–15, 2026; Online Prototype Dec 16–20, 2026; Bengaluru 30-Hour On-Device Finale on iQOO 16 Dec 26–27, 2026) — [Reskilll Official Site](https://iqoobuilderscup.reskilll.com/) & [Official Terms & Conditions (Updated Dec 10, 2026)](https://iqoobuilderscup.reskilll.com/terms/)  
**Evidence Standard:** Every hardware claim is tagged as **Verified** (backed by primary OEM/silicon documentation or confirmed commercial launch pages), **Preliminary/Unverified** (announced only via teasers, unconfirmed regional variants, or inferred from sibling/reference silicon), or **Discrepancy** (conflicts across the supplied preliminary spec, Qualcomm silicon capabilities, regional SKUs, or third-party reports).

---

## Executive Summary & Builder Critical Takeaways

1. **iQOO 16 is commercially launched in China (Sep 29, 2026) and Malaysia (Dec 8, 2026), while India launches Jan 7, 2027.** Finalists at the Dec 26–27 Bengaluru finale will build on loaned competition iQOO 16 units *prior* to Indian retail availability ([Reskilll Terms, Dec 10, 2026](https://iqoobuilderscup.reskilll.com/terms/); [FoneArena, Dec 8, 2026](https://www.fonearena.com/blog/498262/iqoo-16-price-specifications-malaysia.html)).
2. **Real silicon-vs-OEM discrepancies exist that directly alter app architecture:**
   - **SoC vs. OEM Connectivity/Storage Cuts:** Qualcomm's **Snapdragon 8 Elite Extreme Gen 6 (`SM8975`)** supports Wi-Fi 8 (`802.11bn`), Bluetooth 7.0, UWB (`802.15.4z/ab`), UFS 5.0, LPDDR6, and USB 3.1 Gen 2 ([Qualcomm SM8975 Product Brief](https://www.qualcomm.com/content/dam/qcomm-martech/dm-assets/documents/Snapdragon-8-Elite-Extreme-Gen-6-Product-Brief.pdf)). However, the official global/Malaysia **iQOO 16** spec sheet ships with **Wi-Fi 7**, **Bluetooth 6.0** (reported as 5.4 in some press), **UFS 4.1**, **LPDDR5X Ultra Pro**, **USB 3.2 Gen 1**, and **omits UWB and Barometer** ([iQOO Malaysia Official Specs](https://www.iqoo.com/my/products/param/iqoo-16)).
   - **Regional Battery Divergence:** China uses **8,400 mAh**, Malaysia uses **8,300 mAh typical / 8,070 mAh rated**, and Indian teasers cite **8,100 mAh** ([Beebom, Sep 29, 2026](https://gadgets.beebom.com/news/iqoo-16-launched-in-china-key-specs-pricing-availability); [iQOO Malaysia](https://www.iqoo.com/my/products/param/iqoo-16); [Mashable India, Dec 13, 2026](https://in.mashable.com/tech/117244/iqoo-16-and-iqoo-16s-camera-battery-and-other-key-specifications-leaked-ahead-of-india-launch)).
   - **No Official Qualcomm TOPS Rating:** Qualcomm dropped headline NPU TOPS for Gen 6 / Extreme Gen 6, quoting **+35% NPU performance / +33% perf-per-watt** over Gen 5 (`SM8850`, which was 100 TOPS) instead ([Qualcomm SM8975 Brief](https://www.qualcomm.com/content/dam/qcomm-martech/dm-assets/documents/Snapdragon-8-Elite-Extreme-Gen-6-Product-Brief.pdf); [Giznova, Nov 22, 2026](https://giznova.in/snapdragon-8-elite-gen-6-hexagon-npu/)).
3. **Android 17 (API 37) + OriginOS 7 + HackTracker Constraints:**
   - Android 17 (released **June 16, 2026**) enforces **mandatory `android.hardware.npu` (`FEATURE_NEURAL_PROCESSING_UNIT`) manifest declaration** for NPU access, deterministic **app memory limits** (`REASON_MEMORY_LIMITER`), **read-only native `.so` dynamic code loading (`Safer Native DCL—C`)**, **Background Audio Hardening**, and **`ACCESS_LOCAL_NETWORK`** runtime permission ([Android 17 Features Summary, updated Nov 9, 2026](https://developer.android.com/about/versions/17/summary); [Behavior Changes API 37, updated Dec 9, 2026](https://developer.android.com/about/versions/17/behavior-changes-17)).
   - **HackTracker & No-Root Rule:** Competition devices run **HackTracker** logging battery, temperature, memory, CPU/GPU load, phone capabilities, and AI agent steps (worth **10/100 points** directly, within **60/100 on-phone points**). Rooting or tampering leads to immediate disqualification ([Reskilll Terms, Dec 10, 2026](https://iqoobuilderscup.reskilll.com/terms/)). All AI delegates (`libQnnHtp*.so` / `.tflite` / `.pte`) must be packaged cleanly inside the APK with `useLegacyPackaging = true` and verified via non-root profiling.
   - **Day-0 NPU Toolchain Risk on `SM8975`:** Public Google LiteRT NPU runtime modules currently document up to **Hexagon v81 / `SM8850`** (`Snapdragon 8 Elite Gen 5`) ([Google LiteRT Qualcomm Guide, updated May 28, 2026](https://developers.google.com/edge/litert/next/qualcomm); [LiteRT NPU Guide, updated Dec 10, 2026](https://developers.google.com/edge/litert/next/npu)). Builders MUST prepare a verified **Adreno 850 OpenCL / Vulkan GPU fallback** (`ML Drift` or `llama.cpp` OpenCL/Vulkan) alongside QAIRT/QNN HTP binaries in case `SM8975`'s HTP skeleton library rejects v81 AOT context binaries on Dec 26.

---

## Part 1: iQOO 16 Hardware & Software Verification

### 1.1 Silicon & Snapdragon Naming Audit (Gen 5 vs. Gen 6 vs. Extreme Gen 6)

Prior to Qualcomm's **Snapdragon Summit 2026** (Maui, Hawaii, Sep 22–24, 2026), industry leaks speculated that Qualcomm would split its 2nm successor to the **Snapdragon 8 Elite Gen 5 (`SM8850`, late 2025)** into "Gen 6" and "Gen 6 Pro" ([Qualcomm Summit News, Sep 30, 2026](https://www.qualcomm.com/snapdragon/news/the-top-snapdragon-summit-2026-moments-everyone-s-talking-about); [iQOO Community thread](https://community.iqoo.com/in/thread/150682)). Qualcomm instead officially launched two 2nm SKUs:
- **Snapdragon 8 Elite Gen 6 (`SM8950`)** — 8 scalar + 4 vector + 1 tensor + 1 element Hexagon NPU (+14% NPU perf, +20% AI perf/W vs. Gen 5), +35% GPU perf, 8K@30fps ([Qualcomm SM8950 Product Brief, Doc 87-A3018-1 Rev A](https://www.qualcomm.com/content/dam/qcomm-martech/dm-assets/documents/Snapdragon-8-Elite-Gen-6-Product-Brief.pdf)).
- **Snapdragon 8 Elite Extreme Gen 6 (`SM8975`)** — 12 scalar + 8 vector + 1 tensor + 1 element Hexagon NPU with **50% larger shared memory** (+35% NPU perf, +33% AI perf/W vs. Gen 5), Adreno Neural Fusion GPU with matrix cores & 18 MB High-Performance Memory (+44% GPU perf, +40% GPU efficiency), 8K@60fps, and Post-Quantum Crypto image verification ([Qualcomm SM8975 Product Brief, Doc 87-A3019-1 Rev A](https://www.qualcomm.com/content/dam/qcomm-martech/dm-assets/documents/Snapdragon-8-Elite-Extreme-Gen-6-Product-Brief.pdf)).

The **iQOO 16** uses the higher-tier **`SM8975` Snapdragon 8 Elite Extreme Gen 6** ([iQOO Malaysia Specs](https://www.iqoo.com/my/products/param/iqoo-16)).

### 1.2 Item-by-Item Preliminary Spec Verification Matrix

| Subsystem | Supplied Preliminary Spec | Publicly Verified Status (as of Dec 14, 2026) | Status Label | Primary Evidence & Dates |
| :--- | :--- | :--- | :--- | :--- |
| **Launch & Availability** | Target device for iQOO Builders Cup 2026 | China launched **Sep 29, 2026**; Malaysia pre-order/launch **Dec 8, 2026**; India launch confirmed **Jan 7, 2027** (loaned units used at Dec 26–27 Bengaluru finale). | **Verified** | [Beebom (Sep 29, 2026)](https://gadgets.beebom.com/news/iqoo-16-launched-in-china-key-specs-pricing-availability); [FoneArena (Dec 8, 2026)](https://www.fonearena.com/blog/498262/iqoo-16-price-specifications-malaysia.html); [Mashable India (Dec 13, 2026)](https://in.mashable.com/tech/117244/iqoo-16-and-iqoo-16s-camera-battery-and-other-key-specifications-leaked-ahead-of-india-launch) |
| **SoC & Process** | Qualcomm Snapdragon 8 Elite Extreme Gen 6 (2nm) | **SM8975**, 2nm process. CPU on iQOO 16: `2 × 5.01 GHz + 3 × 4.03 GHz + 3 × 3.74 GHz` (Qualcomm brief specifies `2 Prime up to 5.0 GHz + 6 Performance up to 4.0 GHz`, 16 MB Oryon Flex Cache). Paired with iQOO **Supercomputing Chip Q4** co-processor. | **Verified** *(minor clock binning delta)* | [Qualcomm SM8975 Brief](https://www.qualcomm.com/content/dam/qcomm-martech/dm-assets/documents/Snapdragon-8-Elite-Extreme-Gen-6-Product-Brief.pdf); [iQOO Malaysia Specs](https://www.iqoo.com/my/products/param/iqoo-16) |
| **GPU** | Adreno 850 GPU | **Adreno 850** confirmed in Notebookcheck & FoneArena specs (3-slice ~1.45 GHz, 18 MB HPM/GMEM, Adreno Neural Fusion matrix cores). Qualcomm PDF omits the "850" SKU number, naming it "Adreno GPU with matrix cores". | **Verified** *(OEM/DB naming; generic in Qualcomm PDF)* | [Notebookcheck (Dec 13, 2026)](https://www.notebookcheck.net/Vivo-iQOO-16-Reviews-and-Specs.1476528.0.html); [FoneArena (Dec 8, 2026)](https://www.fonearena.com/blog/498262/iqoo-16-price-specifications-malaysia.html); [Qualcomm SM8975 Brief](https://www.qualcomm.com/content/dam/qcomm-martech/dm-assets/documents/Snapdragon-8-Elite-Extreme-Gen-6-Product-Brief.pdf) |
| **Hexagon NPU** | Hexagon NPU | Re-engineered Hexagon NPU: **12 scalar + 8 vector + 1 tensor + 1 element** (`Element Accelerator`), Hexagon Direct Link, Micro Tile Inferencing, +50% shared memory, **64-bit memory virtualization**, INT2/INT4/INT8/INT16/FP8/FP16. **Discrepancy:** No official TOPS published (third-party ~200 TOPS numbers are unverified estimates). | **Verified (Arch) / Discrepancy (TOPS)** | [Qualcomm SM8975 Brief](https://www.qualcomm.com/content/dam/qcomm-martech/dm-assets/documents/Snapdragon-8-Elite-Extreme-Gen-6-Product-Brief.pdf); [Giznova (Nov 22, 2026)](https://giznova.in/snapdragon-8-elite-gen-6-hexagon-npu/) |
| **Display** | 6.85" LTPO AMOLED 1440×3168 165Hz | **6.85-inch** Samsung M16 2K+ LTPO AMOLED (`3168 × 1440`, 508 PPI, 1–165 Hz, 2800 nits HBM, 10,000 nits peak, Dolby Vision, HDR10+). | **Verified** | [iQOO Malaysia Specs](https://www.iqoo.com/my/products/param/iqoo-16); [FoneArena (Dec 8, 2026)](https://www.fonearena.com/blog/498262/iqoo-16-price-specifications-malaysia.html) |
| **RAM** | 12/16GB LPDDR5X Ultra Pro | **12 GB / 16 GB LPDDR5X Ultra Pro** (10,667 Mbps in China). Note: SM8975 SoC supports up to LPDDR6 & 24 GB; iQOO 16 uses LPDDR5X Ultra Pro (software "Extended RAM" +12/+16 GB is storage swap, unusable as fast AI weight RAM). | **Verified** *(below SoC max LPDDR6)* | [iQOO Malaysia Specs](https://www.iqoo.com/my/products/param/iqoo-16); [Beebom (Sep 29, 2026)](https://gadgets.beebom.com/news/iqoo-16-launched-in-china-key-specs-pricing-availability) |
| **Storage** | 256/512GB/1TB UFS 4.1 | **UFS 4.1** verified. China launched 256 GB / 512 GB / **1 TB**. **Discrepancy:** Malaysia global spec lists only 256 GB and 512 GB (no 1 TB SKU); India SKUs unannounced. Also **SoC supports UFS 5.0**, whereas iQOO 16 uses UFS 4.1. | **Discrepancy** *(regional 1 TB & UFS 4.1 vs SoC UFS 5.0)* | [iQOO Malaysia Specs](https://www.iqoo.com/my/products/param/iqoo-16); [Beebom (Sep 29, 2026)](https://gadgets.beebom.com/news/iqoo-16-launched-in-china-key-specs-pricing-availability); [Qualcomm SM8975 Brief](https://www.qualcomm.com/content/dam/qcomm-martech/dm-assets/documents/Snapdragon-8-Elite-Extreme-Gen-6-Product-Brief.pdf) |
| **Battery & Charging** | 8400mAh silicon-carbon (100W wired / 40W wireless) | **China:** 8,400 mAh Si/C. **Malaysia:** **8,300 mAh typical / 8,070 mAh rated (30.96 Wh)**, 100W wired + 40W wireless FlashCharge. **India teaser:** **8,100 mAh** (100W/40W unconfirmed for India until Jan 7). | **Discrepancy** *(China 8,400 vs MY 8,300 vs India 8,100 teaser)* | [Beebom (Sep 29, 2026)](https://gadgets.beebom.com/news/iqoo-16-launched-in-china-key-specs-pricing-availability); [iQOO Malaysia Overview](https://www.iqoo.com/my/products/iqoo-16); [iQOO Malaysia Specs](https://www.iqoo.com/my/products/param/iqoo-16); [Mashable India (Dec 13, 2026)](https://in.mashable.com/tech/117244/iqoo-16-and-iqoo-16s-camera-battery-and-other-key-specifications-leaked-ahead-of-india-launch) |
| **Rear & Front Cameras** | 50MP main+periscope+ultrawide + 32MP front + 8K + gyro EIS | **50 MP Main** (1/1.3" OV50Q, f/1.68, OIS CIPA 5.5) + **50 MP UW** (f/2.05) + **50 MP 3x Periscope** (1/1.95" Sony IMX882, f/2.65, OIS CIPA 5.0) + **32 MP Front** (f/2.2). Hardware supports 8K video & gyro-EIS; China notes OTA "8K gaming camera". Third-party Camera2 exposure unverified on final India ROM. | **Verified (Sensors) / Preliminary (Third-party 8K)** | [iQOO Malaysia Specs](https://www.iqoo.com/my/products/param/iqoo-16); [Beebom (Sep 29, 2026)](https://gadgets.beebom.com/news/iqoo-16-launched-in-china-key-specs-pricing-availability); [FoneArena (Dec 8, 2026)](https://www.fonearena.com/blog/498262/iqoo-16-price-specifications-malaysia.html) |
| **Wi-Fi** | Wi-Fi 7 | **Wi-Fi 7** (`2.4G; 5G; 6G`, `802.11be`) verified on iQOO 16. **Discrepancy vs SoC:** SM8975 FastConnect 8800 supports Wi-Fi 8 (`802.11bn`), not enabled on iQOO 16. | **Verified** *(capped below SoC Wi-Fi 8)* | [iQOO Malaysia Specs](https://www.iqoo.com/my/products/param/iqoo-16); [Qualcomm SM8975 Brief](https://www.qualcomm.com/content/dam/qcomm-martech/dm-assets/documents/Snapdragon-8-Elite-Extreme-Gen-6-Product-Brief.pdf) |
| **Bluetooth** | BT | Official `iqoo.com/my` spec lists **Bluetooth 6.0** (enabling BLE Channel Sounding). **Discrepancy:** FoneArena reported BT 5.4, while SM8975 SoC supports BT 7.0. | **Discrepancy** *(Official BT 6.0 vs press 5.4 vs SoC 7.0)* | [iQOO Malaysia Specs](https://www.iqoo.com/my/products/param/iqoo-16); [FoneArena (Dec 8, 2026)](https://www.fonearena.com/blog/498262/iqoo-16-price-specifications-malaysia.html) |
| **NFC** | NFC | **NFC Supported** on official `iqoo.com/my` spec. | **Verified** | [iQOO Malaysia Specs](https://www.iqoo.com/my/products/param/iqoo-16) |
| **GNSS incl. NavIC** | GNSS incl. NavIC | **GPS, BeiDou, GLONASS, Galileo, QZSS, NavIC** verified on `iqoo.com/my` and SM8975 brief (triple-freq L1/L2C/L5). Note: FoneArena omitted NavIC in its Malaysia summary (only listing L1+L5 GPS, etc.). | **Verified** *(India L1/L5 raw ADR needs device check)* | [iQOO Malaysia Specs](https://www.iqoo.com/my/products/param/iqoo-16); [Qualcomm SM8975 Brief](https://www.qualcomm.com/content/dam/qcomm-martech/dm-assets/documents/Snapdragon-8-Elite-Extreme-Gen-6-Product-Brief.pdf) |
| **USB-C** | USB-C | **USB 3.2 Gen 1** (5 Gbps) + OTG verified (`iqoo.com/my`, FoneArena). **Discrepancy vs SoC:** SM8975 supports USB 3.1 Gen 2 (10 Gbps). | **Verified** *(5 Gbps Gen 1, below SoC 10 Gbps)* | [iQOO Malaysia Specs](https://www.iqoo.com/my/products/param/iqoo-16); [Qualcomm SM8975 Brief](https://www.qualcomm.com/content/dam/qcomm-martech/dm-assets/documents/Snapdragon-8-Elite-Extreme-Gen-6-Product-Brief.pdf) |
| **Omitted/Extra HW** | Not in preliminary spec | **Verified Present:** 3D ultrasonic single fingerprint, IR blaster, Hall sensor, Color temperature sensor, X+Z dual-axis linear motor, IP68/IP69. **Discrepancy (Absent on iQOO 16 despite leaks/SoC):** **UWB** absent, **Barometer** absent, **Hi-Fi DAC** explicitly `Not supported`. | **Verified (Extras) / Discrepancy (No UWB/Barometer)** | [iQOO Malaysia Specs](https://www.iqoo.com/my/products/param/iqoo-16) |
| **OS & Skin** | Android 17, OriginOS 7 | **Android 17** (API 37, launched Jun 16, 2026) + **OriginOS 7** (unveiled Oct 2026, replacing Funtouch OS globally). India confirms 5 OS upgrades + 7 yrs security patches. | **Verified** | [iQOO Malaysia Specs](https://www.iqoo.com/my/products/param/iqoo-16); [Android 17 Blog (Jun 16, 2026)](https://android-developers.googleblog.com/2026/06/Android-17.html); [Mashable India (Dec 13, 2026)](https://in.mashable.com/tech/117244/iqoo-16-and-iqoo-16s-camera-battery-and-other-key-specifications-leaked-ahead-of-india-launch) |

---

### 1.3 Android 17 (API 37) Platform Changes Affecting Hackathon Builds

Android 17 (*Cinnamon Bun*, API 37) launched to AOSP on **June 16, 2026** ([Android Developers Blog, Jun 16, 2026](https://android-developers.googleblog.com/2026/06/Android-17.html)). Key changes verified from `developer.android.com` ([Summary, updated Nov 9, 2026](https://developer.android.com/about/versions/17/summary); [Behavior Changes 17+, updated Dec 9, 2026](https://developer.android.com/about/versions/17/behavior-changes-17); [Behavior Changes All, updated Dec 9, 2026](https://developer.android.com/about/versions/17/behavior-changes-all)):

1. **Mandatory NPU Feature Declaration (`android.hardware.npu` / `FEATURE_NEURAL_PROCESSING_UNIT`):** Apps targeting API 37 that directly access NPU hardware (via LiteRT NPU delegate, QNN/vendor SDKs, or legacy NNAPI) **must** declare `<uses-feature android:name="android.hardware.npu" android:required="false" />` (or `true`), or the system blocks NPU access ([Android 17 Summary](https://developer.android.com/about/versions/17/summary); [Beta 2 Blog, Feb 26, 2026](https://android-developers.googleblog.com/2026/02/the-second-beta-of-android-17.html)).
2. **Deterministic App Memory Limits (All Apps):** Android 17 enforces per-process RAM ceilings scaled to total device RAM (`12/16 GB` on iQOO 16). Exceeding limits triggers process termination (`ApplicationExitInfo` reason `REASON_OTHER` with `"MemoryLimiter:AnonSwap"` in 17.0/QPR1, or `REASON_MEMORY_LIMITER` = `17` in 17 QPR2; debuggable via `adb shell am memory-limiter status`). Apps loading multi-gigabyte LLMs on-device must avoid heap bloat and manage native mmap/RPCMEM carefully ([Behavior Changes All, Dec 9, 2026](https://developer.android.com/about/versions/17/behavior-changes-all)).
3. **Safer Native DCL—C (Targeting 17+):** Native libraries loaded via `System.load()` must be marked **read-only** or throw `UnsatisfiedLinkError` — critical if loading downloaded `.so` AI delegates or QNN skels from app storage ([Behavior Changes 17+, Dec 9, 2026](https://developer.android.com/about/versions/17/behavior-changes-17)).
4. **Background Audio Hardening (All Apps; Stricter on 17+):** Apps cannot play audio, request audio focus (`AUDIOFOCUS_REQUEST_FAILED`), or adjust volume in the background without an active **foreground service with while-in-use (WIU) capabilities** (or `USAGE_ALARM` + exact alarm) ([Behavior Changes 17+, Dec 9, 2026](https://developer.android.com/about/versions/17/behavior-changes-17)).
5. **Local Network Permission (`ACCESS_LOCAL_NETWORK`):** Targeting API 37 requires runtime `ACCESS_LOCAL_NETWORK` (under `NEARBY_DEVICES` group) for TCP/UDP/mDNS `.local` LAN access ([Behavior Changes 17+, Dec 9, 2026](https://developer.android.com/about/versions/17/behavior-changes-17)).
6. **`AppFunctions` & Android MCP:** Platform API + Jetpack library enabling apps to register annotated KDoc tools executable locally by system agents (`EXECUTE_APP_FUNCTIONS` caller permission) ([Android 17 Blog, Jun 16, 2026](https://android-developers.googleblog.com/2026/06/Android-17.html)).
7. **Mandatory Large-Screen Resizability (`sw >= 600dp`):** Targeting API 37 removes Android 16 opt-outs; orientation/aspect locks are ignored in split-screen/desktop modes (relevant for OriginOS 7 *Atomic Workbench* / Desktop Mode) ([Behavior Changes 17+, Dec 9, 2026](https://developer.android.com/about/versions/17/behavior-changes-17)).
8. **Other API 37 Guardrails:** `static final` reflection/JNI modification throws `IllegalAccessException` or crashes; Certificate Transparency & ECH enabled by default; standard SMS OTPs delayed 3 hours (use SMS Retriever/User Consent); WebGPU Java/Kotlin API over Vulkan; `BYPASS_CONCURRENT_RECORD_AUDIO_RESTRICTION`.

### 1.4 OriginOS 7 Background Execution Limits (Vivo / iQOO)

Vivo unified its global software under **OriginOS** (replacing Funtouch OS with OriginOS 6, followed by **OriginOS 7** on Android 17 in late 2026) ([Beebom, Sep 29, 2026](https://gadgets.beebom.com/news/iqoo-16-launched-in-china-key-specs-pricing-availability); [Mashable India, Dec 13, 2026](https://in.mashable.com/tech/117244/iqoo-16-and-iqoo-16s-camera-battery-and-other-key-specifications-leaked-ahead-of-india-launch)). According to **Don't Kill My App** ([Vivo Profile, updated Jun 9, 2026](https://dontkillmyapp.com/vivo)), Vivo/OriginOS devices impose multi-layered background termination controls with **no programmatic developer-side API bypass**:
- **High Background Power Consumption:** System battery daemon kills screen-off background processes consuming sustained CPU/NPU/radio power unless whitelisted under *Settings > Battery > Background power consumption management / High background power consumption*.
- **Battery Optimization (`Unrestricted`):** Must be moved off *Optimized* under *App Info > Battery*.
- **Autostart Permission:** Required under *Settings > Apps > Autostart* (or *i Manager*) for boot/alarm/JobScheduler revival.
- **Recent Apps Lockdown:** Swiping down on the app card in Recents to enable the **Lock** icon prevents the OEM memory cleaner from killing active services.
- **Hackathon Architectural Impact:** Never design an app around silent background sensor/LLM polling. Always keep continuous inference inside a visible **Foreground Service** with persistent notification, and guide users cleanly to exemption settings if long-duration background monitoring is needed.

---

## Part 2: Complete Android Third-Party Sensor Ecosystem Audit

> **Global Android Sensor Rules (Baseline for All `SensorManager` Sensors):**  
> - **Background Cut-Off (Android 9+ / API 28+):** Continuous, on-change, and one-shot sensors **receive zero events** when the app is in the background unless running an active Foreground Service ([Android Sensors Overview, updated Dec 10, 2026](https://developer.android.com/develop/sensors-and-location/sensors/sensors_overview)).  
> - **200 Hz Rate Cap (Android 12+ / API 31+):** Without `android.permission.HIGH_SAMPLING_RATE_SENSORS`, `registerListener()` caps Accelerometer, Gyroscope, and Magnetometer at **200 Hz** (throws `SecurityException` if `< 5,000 µs` requested), and `SensorDirectChannel` caps at `RATE_NORMAL` (~50 Hz). If the user disables the system **Microphone privacy toggle**, motion/position sensors are force rate-limited even with the permission ([Android Sensors Overview, Dec 10, 2026](https://developer.android.com/develop/sensors-and-location/sensors/sensors_overview)).

### 2.1 Accelerometer (`TYPE_ACCELEROMETER`, `TYPE_LINEAR_ACCELERATION`, `TYPE_GRAVITY`)
1. **HW Exists?** **Verified Yes** (`iqoo.com/my`).
2. **Android API:** `android.hardware.SensorManager` (`Sensor.TYPE_ACCELEROMETER`, `TYPE_ACCELEROMETER_UNCALIBRATED`, `TYPE_LINEAR_ACCELERATION`, `TYPE_GRAVITY`), `SensorDirectChannel` ([Sensor Reference, Dec 4, 2026](https://developer.android.com/reference/android/hardware/Sensor)).
3. **Permissions:** None for ≤200 Hz; normal manifest permission `HIGH_SAMPLING_RATE_SENSORS` for >200 Hz ([Sensors Overview, Dec 10, 2026](https://developer.android.com/develop/sensors-and-location/sensors/sensors_overview)).
4. **Continuous vs. Intermittent & Bg Limits:** Continuous (physical) / virtual fused. Zero background events on Android 9–17 without an eligible Foreground Service; OriginOS 7 aggressive power killer stops screen-off collection unless whitelisted ([DontKillMyApp Vivo, Jun 9, 2026](https://dontkillmyapp.com/vivo)).
5. **Sampling Rate & Accuracy:** Typically 400–500 Hz hardware ODR on flagship Qualcomm/Bosch/TDK IMUs (capped at 200 Hz without permission). Typical noise density ~100–180 µg/√Hz; linear acceleration exhibits transient drift during rapid orientation flips.
6. **Innovative App Role:** Fall/tremor detection, road-pothole mapping, rep counting, micro-gesture/tap authentication, dead reckoning.
7. **Battery & Thermal:** Ultra-low power (~0.2–0.5 mA on Hexagon Sensing Hub / island DSP). Always use hardware FIFO batching (`maxReportLatencyUs`) to keep the Oryon CPU asleep.

### 2.2 Gyroscope (`TYPE_GYROSCOPE`, `TYPE_GYROSCOPE_UNCALIBRATED`, `TYPE_GAME_ROTATION_VECTOR`)
1. **HW Exists?** **Verified Yes** (`iqoo.com/my`). iQOO China claims a **500 Hz gyroscope** via Q-flex tech ([Beebom, Sep 29, 2026](https://gadgets.beebom.com/news/iqoo-16-launched-in-china-key-specs-pricing-availability)).
2. **Android API:** `Sensor.TYPE_GYROSCOPE`, `TYPE_GYROSCOPE_UNCALIBRATED` (exposes 3-axis bias estimates), `TYPE_GAME_ROTATION_VECTOR` (accel+gyro without magnetometer drift).
3. **Permissions:** `HIGH_SAMPLING_RATE_SENSORS` required above 200 Hz (e.g., to access 400–500 Hz ODR) ([Sensors Overview, Dec 10, 2026](https://developer.android.com/develop/sensors-and-location/sensors/sensors_overview)).
4. **Continuous vs. Intermittent & Bg Limits:** Continuous. Blocked in background without Foreground Service; rate-limited if system mic toggle is off.
5. **Sampling Rate & Accuracy:** Up to 400–500 Hz hardware capability (verify `Sensor.getMinDelay()` at runtime). Subject to temperature-dependent bias drift (rad/s) during sustained gaming/NPU heat; use `TYPE_GYROSCOPE_UNCALIBRATED` or `TYPE_GAME_ROTATION_VECTOR`.
6. **Innovative App Role:** IMU-aided visual odometry (VIO), AR spatial stabilization, physiotherapy joint-angle tracking, posture/head-nod detection, driver cornering telemetry.
7. **Battery & Thermal:** Higher draw than accelerometer (~2–4 mA active MEMS drive) + thermal drift sensitivity when `SM8975` warms up; batch events when real-time feedback isn't required.

### 2.3 Magnetometer (`TYPE_MAGNETIC_FIELD`, `TYPE_MAGNETIC_FIELD_UNCALIBRATED`, `TYPE_ROTATION_VECTOR`)
1. **HW Exists?** **Verified Yes** (`E-compass: Supported` on `iqoo.com/my`).
2. **Android API:** `Sensor.TYPE_MAGNETIC_FIELD` (µT), `TYPE_MAGNETIC_FIELD_UNCALIBRATED` (hard-iron bias), `SensorManager.getRotationMatrix()`, `TYPE_ROTATION_VECTOR`.
3. **Permissions:** `HIGH_SAMPLING_RATE_SENSORS` for >200 Hz (rarely exceeds 100 Hz physically).
4. **Continuous vs. Intermittent & Bg Limits:** Continuous; no background events without Foreground Service.
5. **Sampling Rate & Accuracy:** Hardware ODR typically 50–100 Hz. Severely susceptible to indoor rebar/speaker/wireless-charging-coil magnetic interference and calibration drift (`SENSOR_STATUS_ACCURACY_LOW`).
6. **Innovative App Role:** Magnetic anomaly indoor localization, metal/pipe/stud detection, heading alignment for AR/blind navigation, magnetic clasp/case state sensing.
7. **Battery & Thermal:** Low sensor current (~0.5–1 mA), negligible thermal impact unless paired with continuous CPU sensor-fusion loops.

### 2.4 Proximity Sensor (`TYPE_PROXIMITY`)
1. **HW Exists?** **Verified Yes** (`iqoo.com/my`).
2. **Android API:** `Sensor.TYPE_PROXIMITY` via `SensorManager` (note: many modern bezel-less OLED phones use virtualized/ultrasonic or under-display IR proximity returning binary `0.0` / `maxRange` cm rather than smooth analog cm).
3. **Permissions:** None.
4. **Continuous vs. Intermittent & Bg Limits:** **On-change** reporting mode (wake-up sensor variant common). Blocked in background on Android 9–17 without Foreground Service.
5. **Sampling Rate & Accuracy:** Event-driven (a few Hz). Often **binary** (`near` = 0 cm, `far` = 5 cm); do **not** rely on it for millimeter distance estimation.
6. **Innovative App Role:** Pocket/ear detection to pause always-on camera/screen, hands-free wave triggers (with debouncing), screen-off safety locks.
7. **Battery & Thermal:** Negligible (<0.2 mA); if implemented as ultrasonic/under-display optical on some Vivo/iQOO frames, check flicker interactions during camera sessions.

### 2.5 Ambient Light & Color Temperature Sensor (`TYPE_LIGHT`)
1. **HW Exists?** **Verified Yes** — `Ambient Light Sensor: Supported` AND `Color Temperature Sensor: Supported` on `iqoo.com/my`.
2. **Android API:** `Sensor.TYPE_LIGHT` (SI lux). **Caveat:** Android has no universal standard `Sensor.TYPE_*` for RGB/CCT color temperature; it may be exposed only via vendor `Sensor.getType() >= Sensor.TYPE_DEVICE_PRIVATE_BASE` or hidden inside the Camera HAL/display service (`Preliminary/Unverified` for third-party read).
3. **Permissions:** None.
4. **Continuous vs. Intermittent & Bg Limits:** **On-change**. No background delivery without Foreground Service.
5. **Sampling Rate & Accuracy:** ~5–20 Hz. Under-display ALS sensors on OLED phones can show quantization steps and slight interference from high screen brightness (`10,000 nits` peak on M16 panel).
6. **Innovative App Role:** Circadian/lighting compliance auditing, document-scan glare warning, camera exposure pre-hints, adaptive UI contrast for low-vision accessibility.
7. **Battery & Thermal:** Negligible (<0.2 mA).

### 2.6 Barometer (`TYPE_PRESSURE`)
1. **HW Exists?** **Discrepancy / Absent on iQOO 16.** The official `iqoo.com/my/products/param/iqoo-16` sensor list explicitly enumerates Accelerometer, Ambient Light, Proximity, E-compass, Gyroscope, Color Temperature, Hall, and IR Blaster — **no Barometer is listed** (consistent with prior iQOO flagships; Notebookcheck also omits barometer).
2. **Android API:** `Sensor.TYPE_PRESSURE` (hPa). Apps **must** call `sensorManager.getDefaultSensor(Sensor.TYPE_PRESSURE) != null` and treat it as optional (`<uses-feature android:name="android.hardware.sensor.barometer" android:required="false" />`) ([Sensors Overview, Dec 10, 2026](https://developer.android.com/develop/sensors-and-location/sensors/sensors_overview)).
3. **Permissions:** None.
4. **Continuous vs. Intermittent & Bg Limits:** Continuous (if present on non-iQOO test devices during Round 2); blocked in background without Foreground Service.
5. **Sampling Rate & Accuracy:** ~1–25 Hz on devices that have it; unusable on iQOO 16 if absent.
6. **Innovative App Role:** Floor-level estimation, weather/altitude deltas — **do NOT make a barometer mandatory** for iQOO Builders Cup Round 3 Finale on iQOO 16! Use GNSS altitude / Wi-Fi / camera instead.
7. **Battery & Thermal:** N/A if absent (~0.01–0.1 mA where present).

### 2.7 GNSS & NavIC (`LocationManager`, `GnssMeasurementsEvent`, `GnssStatus`)
1. **HW Exists?** **Verified Yes** — `GPS, BeiDou, GLONASS, Galileo, QZSS, NavIC` (`iqoo.com/my`); `SM8975` supports Concurrent multi-constellation + Triple-frequency `L1/L2C/L5` + X105 quad-band `L1/L2/L5/L6` + Sensor-Assisted Positioning 6.0 ([Qualcomm SM8975 Brief](https://www.qualcomm.com/content/dam/qcomm-martech/dm-assets/documents/Snapdragon-8-Elite-Extreme-Gen-6-Product-Brief.pdf)).
2. **Android API:** `LocationManager`, `FusedLocationProviderClient`, `GnssStatus.Callback` (`GnssStatus.CONSTELLATION_IRNSS` = 7 for NavIC, introduced API 29) ([GnssStatus Reference, Dec 4, 2026](https://developer.android.com/reference/android/location/GnssStatus)), `GnssMeasurementsEvent.Callback` ([GnssMeasurementsEvent Reference, Dec 4, 2026](https://developer.android.com/reference/android/location/GnssMeasurementsEvent)), `GnssAntennaInfo` (API 30+).
3. **Permissions:** `ACCESS_FINE_LOCATION` + `ACCESS_COARSE_LOCATION`; `ACCESS_BACKGROUND_LOCATION` (requires prominent disclosure + separate Settings grant) for background fixes; `FOREGROUND_SERVICE_LOCATION` for foreground service tracking.
4. **Continuous vs. Intermittent & Bg Limits:** Continuous RF receiver. Background location updates are heavily throttled (a few times/hour) without a `location` Foreground Service or `ACCESS_BACKGROUND_LOCATION`. OriginOS 7 also throttles GPS wakeups when screen-off unless battery-unrestricted.
5. **Sampling Rate & Accuracy:** Typically **1 Hz** output. Standard dual-freq L1+L5 + NavIC yields ~1–3 m open-sky accuracy. **Critical Qualcomm Caveat:** Android's official GNSS docs explicitly note *"Pixel flagship phones as well as other flagship phones from major phone manufacturers that don't use Qualcomm Snapdragon chipsets provide ADR (carrier-phase) as part of the raw measurements"* ([Raw GNSS Docs, Dec 4, 2026](https://developer.android.com/develop/sensors-and-location/sensors/gnss)). Furthermore, duty cycling degrades raw carrier-phase continuity unless developer option *"Force full GNSS measurements"* is enabled (restricted in non-rooted competition mode!). Verify NavIC `CONSTELLATION_IRNSS` L1/L5 raw pseudorange presence on the actual finale unit.
6. **Innovative App Role:** Hyperlocal Indian urban/rural navigation (NavIC S/L5/L1 resilience in dense Bengaluru canyons), multipath/spoofing anomaly detection via $C/N_0$ + AGC + pseudorange residuals, agriculture boundary mapping.
7. **Battery & Thermal:** High power draw (~30–60 mA RF + baseband + tracking) during continuous 1 Hz multi-band acquisition; warms the modem/PMIC over long outdoor sessions.

### 2.8 Camera2 / CameraX / Depth / 8K / EIS
1. **HW Exists?** **Verified Yes (RGB cameras)** — 50 MP main (1/1.3" OV50Q, OIS CIPA 5.5) + 50 MP UW + 50 MP 3x periscope (1/1.95" IMX882, OIS CIPA 5.0) + 32 MP front ([iQOO Malaysia Specs](https://www.iqoo.com/my/products/param/iqoo-16); [Beebom](https://gadgets.beebom.com/news/iqoo-16-launched-in-china-key-specs-pricing-availability)). **No dedicated physical ToF/LiDAR depth sensor** (computational multi-cam/AI depth only).
2. **Android API:** `androidx.camera.*` (**CameraX**, including 1.5+ Feature Groups `PREVIEW_STABILIZATION`) and `android.hardware.camera2.*` (`CameraCharacteristics.INFO_SUPPORTED_HARDWARE_LEVEL_3`, `REQUEST_AVAILABLE_CAPABILITIES_LOGICAL_MULTI_CAMERA`, `CONTROL_VIDEO_STABILIZATION_MODE_PREVIEW_STABILIZATION`, `ImageAnalysis` -> `AHardwareBuffer` zero-copy to LiteRT/OpenCL).
3. **Permissions:** `CAMERA` runtime permission; `RECORD_AUDIO` for video with sound; `FOREGROUND_SERVICE_CAMERA` (API 34+) — note Android 14+ **blocks background `FOREGROUND_SERVICE_CAMERA` starts** unless started while app is visible/exempted; green OS privacy indicator always shown.
4. **Continuous vs. Intermittent & Bg Limits:** Continuous stream while foreground active. **Vivo/iQOO Third-Party HAL Caveat:** Vivo/OriginOS routinely restricts third-party Camera2/CameraX apps from enumerating auxiliary lenses (3x periscope/ultrawide physical IDs), full unbinned 50 MP RAW streams (defaulting to 12.5 MP binned), and proprietary 8K/Ultra-Stabilization/Log vendor extensions ([Android Camera2 Capabilities Docs, updated Dec 4, 2026](https://developer.android.com/reference/android/hardware/camera2/CameraCharacteristics)). **Design defensively against the main rear camera (ID `0`) at 1080p/4K YUV/RGBA `ImageAnalysis`, NOT 8K or raw telephoto!**
5. **Sampling Rate & Accuracy:** 30/60/120 fps standard streams (8K@30/60fps & 4K@240fps supported in silicon; third-party Camera2 typically caps at 4K@60fps or 1080p@60fps). No hardware depth stream (`DEPTH16` likely absent or synthetic).
6. **Innovative App Role:** Offline visual QA, OCR/document parsing, sign-language/pose coaching, multimodal VLM scene understanding, rPPG pulse/respiration research (with clinical disclaimers).
7. **Battery & Thermal:** **Highest power/thermal consumer** alongside heavy NPU inference (ISP + sensor + display + AI pipeline can exceed 5–8 W, causing thermal throttling within minutes at 4K/60 or 60fps VLM loops). Downscale CameraX `ImageAnalysis` to `640×480` or `480×360` and throttle inference to 2–10 fps unless real-time tracking is required.

### 2.9 Microphone / `AudioRecord` / Ultrasonic
1. **HW Exists?** **Verified Yes** (Multi-mic array with `Voice Recording: Supported` on `iqoo.com/my`; Qualcomm Aqstic audio codec & Audio Sense).
2. **Android API:** `android.media.AudioRecord`, `AAudio` (NDK low-latency), `AudioManager.getProperty(AudioManager.PROPERTY_SUPPORT_AUDIO_SOURCE_UNPROCESSED)`, `MediaRecorder.AudioSource.UNPROCESSED` / `VOICE_RECOGNITION` ([AudioRecord Reference, Dec 4, 2026](https://developer.android.com/reference/android/media/AudioRecord)).
3. **Permissions:** `RECORD_AUDIO` runtime permission; `FOREGROUND_SERVICE_MICROPHONE` (API 34+); optional `BYPASS_CONCURRENT_RECORD_AUDIO_RESTRICTION` (new in Android 17, restricted use cases) ([Android 17 Summary, Nov 9, 2026](https://developer.android.com/about/versions/17/summary)).
4. **Continuous vs. Intermittent & Bg Limits:** Continuous PCM stream. Android 14+ blocks background mic FGS initiation; OS displays un-hideable green microphone privacy dot; user hardware privacy switch mutes mic AND caps motion sensors; **Android 17 Background Audio Hardening** blocks background audio playback/focus/volume without WIU foreground service ([Behavior Changes 17+, Dec 9, 2026](https://developer.android.com/about/versions/17/behavior-changes-17)).
5. **Sampling Rate & Accuracy:** Standard 16 kHz / 44.1 kHz / 48 kHz universally supported. **Ultrasonic (18–24+ kHz at 96 kHz / 192 kHz):** Hardware codec supports high rates, **but** Android HAL/mic acoustic low-pass roll-off and `AudioSource.UNPROCESSED` support vary by OEM ROM and **must be queried dynamically** via `PROPERTY_SUPPORT_AUDIO_SOURCE_UNPROCESSED` and `AudioRecord.getMinBufferSize(96000/192000, ...)` — treat ultrasonic >22 kHz as **Preliminary/Unverified** on iQOO 16 until tested on device (18–21 kHz over 48 kHz sampling is much safer!).
6. **Innovative App Role:** Offline Indic ASR + command SLMs, machinery/respiratory acoustic anomaly detection, sonar/Doppler breathing or proximity gesture sensing (18–20 kHz chirp over 48 kHz PCM).
7. **Battery & Thermal:** Low hardware draw (~5–15 mA for ADC/audio DSP); heavy power comes from continuous Whisper/Conformer inference if not gated by lightweight VAD (Silero/WebRTC VAD or Sensing Hub).

### 2.10 Touchscreen (`MotionEvent`)
1. **HW Exists?** **Verified Yes** (`Capacitive multi-touch`, 165 Hz display; China launch specifies **5,000 Hz instantaneous touch sampling** via Q-flex tech ([iQOO Malaysia Specs](https://www.iqoo.com/my/products/param/iqoo-16); [Beebom](https://gadgets.beebom.com/news/iqoo-16-launched-in-china-key-specs-pricing-availability)).
2. **Android API:** `android.view.MotionEvent` (`getHistorySize()`, `getHistoricalX/Y/EventTime()`, `AXIS_TOUCH_MAJOR`, `AXIS_PRESSURE`, `getDevice().getMotionRange()`) ([MotionEvent Reference, Dec 4, 2026](https://developer.android.com/reference/android/view/MotionEvent)). Android 17 also updates touchpad pointer capture defaults to relative mode.
3. **Permissions:** None (requires foreground window focus; background touch sniffing is prohibited by Android security).
4. **Continuous vs. Intermittent & Bg Limits:** Active only during foreground UI interaction.
5. **Sampling Rate & Accuracy:** **Key Constraint:** Even with 5,000 Hz touch controller hardware, Android's `Choreographer`/InputDispatcher batches and delivers `MotionEvent` frames synchronized to the display VSYNC (**up to 165 Hz**, i.e., ~6.06 ms per `onTouchEvent`, with raw controller sub-samples packed in `getHistorySize()`, typically up to the OS input report rate ~165–330 Hz rather than 5,000 Hz!). `AXIS_PRESSURE` on capacitive screens estimates contact area rather than true force.
6. **Innovative App Role:** Behavioral biometrics (tremor/parkinsonian spiral drawing, dysgraphia/typing cadence analysis, signature verification, high-precision canvas/CAD input).
7. **Battery & Thermal:** Negligible beyond keeping the 165 Hz LTPO display active (screen brightness is the main power draw).

### 2.11 `BiometricPrompt` & Fingerprint
1. **HW Exists?** **Verified Yes** — **3D ultrasonic single in-display fingerprint sensor** (`iqoo.com/my`).
2. **Android API:** `androidx.biometric.BiometricPrompt` / `android.hardware.biometrics.BiometricPrompt` with `BIOMETRIC_STRONG` (Class 3) + `BiometricPrompt.CryptoObject` (hardware Keystore AES/ECDSA key unlock) ([Biometric Auth Docs, updated Dec 4, 2026](https://developer.android.com/identity/sign-in/biometric-auth)).
3. **Permissions:** `USE_BIOMETRIC` (normal manifest permission).
4. **Continuous vs. Intermittent & Bg Limits:** Strictly **intermittent, user-initiated** foreground modal UI only. No continuous or silent background polling.
5. **Sampling Rate & Accuracy:** Single-shot authentication (~150–300 ms ultrasonic capture). **Zero raw fingerprint image/ridge data is ever exposed** to third-party apps — only cryptographic pass/fail via TEE/StrongBox.
6. **Innovative App Role:** Offline FinTech transaction signing, hardware-backed local vault/medical record decryption before passing sensitive context to an on-device SLM.
7. **Battery & Thermal:** Negligible (single-shot TEE operation).

### 2.12 NFC & Host-Based Card Emulation (HCE)
1. **HW Exists?** **Verified Yes** (`NFC: Supported` on `iqoo.com/my`).
2. **Android API:** `android.nfc.NfcAdapter` (`enableReaderMode()`, `TECH_ISO_DEP`, `Ndef`), `android.nfc.cardemulation.HostApduService`, Android 15+ **Observe Mode** (`setObserveModeEnabled()`, `processPollingFrames()`) ([Android HCE Docs, updated Dec 8, 2026](https://developer.android.com/develop/connectivity/nfc/hce)).
3. **Permissions:** `android.permission.NFC` (normal manifest permission).
4. **Continuous vs. Intermittent & Bg Limits:** Event/intent-driven (`HostApduService` wakes on matching AID when screen is on/unlocked; `enableReaderMode` requires foreground Activity).
5. **Sampling Rate & Accuracy:** Read range ~1–4 cm; ISO-DEP APDU exchange 106–424 kbps.
6. **Innovative App Role:** Offline UPI/transit tap verification, local cryptographic receipt/credential verification (e.g., signed JSON/VC in NDEF/ISO-DEP), offline supply-chain cold-chain NFC tag logging, medical alert cards.
7. **Battery & Thermal:** Very low (~10–25 mA only during active RF field polling while foregrounded or unlocked).

### 2.13 BLE, Bluetooth 6.0 Channel Sounding, UWB, Wi-Fi Aware & Wi-Fi RTT
1. **HW Exists?**
   - **BLE + Bluetooth 6.0:** **Verified Yes** (`Bluetooth 6.0` on `iqoo.com/my`, enabling hardware foundation for **BLE Channel Sounding**; note FoneArena claimed BT 5.4).
   - **Wi-Fi 7 (`2.4/5/6 GHz`):** **Verified Yes** (`iqoo.com/my`). Wi-Fi Aware (`NAN`) / Wi-Fi RTT (`802.11mc/az`) software exposure depends on OriginOS feature flags (`PackageManager.FEATURE_WIFI_AWARE` / `FEATURE_WIFI_RTT`) — verify at runtime (**Preliminary/Unverified** on iQOO 16).
   - **UWB:** **Discrepancy / Absent on iQOO 16.** Although `SM8975` FastConnect 8800 integrates UWB, `iqoo.com/my` omits UWB completely — do **not** depend on `UwbManager` for iQOO 16!
2. **Android API:** `BluetoothLeScanner` / `BluetoothGatt`; Android 16+ unified **`android.ranging.RangingManager`** (`BleCsRangingCapabilities` for BT Channel Sounding, Wi-Fi NAN RTT, and Android 17 **Wi-Fi Proximity Detection**) ([Android Ranging Docs, Nov 19, 2026](https://developer.android.com/develop/connectivity/ranging)); legacy `WifiAwareManager` / `WifiRttManager`.
3. **Permissions:** `BLUETOOTH_SCAN` / `BLUETOOTH_CONNECT` / `BLUETOOTH_ADVERTISE` (`neverForLocation` flag if not deriving location); `NEARBY_WIFI_DEVICES`; `android.permission.RANGING` (API 36+); `ACCESS_LOCAL_NETWORK` (API 37+ for local LAN sockets); `FOREGROUND_SERVICE_CONNECTED_DEVICE` for background BLE.
4. **Continuous vs. Intermittent & Bg Limits:** Android throttles background BLE scans (`PendingIntent` hardware filters allowed, aggressive duty-cycling otherwise). OriginOS 7 freezes background sockets unless whitelisted.
5. **Sampling Rate & Accuracy:** Legacy BLE RSSI is 3–5+ m noisy; **Bluetooth 6.0 Channel Sounding** (PBR + RTT) achieves **±0.5–1.0 m** accuracy with compatible BT 6.0 responders ([Android Ranging Docs, Nov 19, 2026](https://developer.android.com/develop/connectivity/ranging)) — **verify `RangingCapabilities` on finale iQOO 16 units** since BT 6.0 Channel Sounding HAL must also be enabled by Vivo. Wi-Fi RTT (where enabled) achieves ~1–2 m indoor accuracy.
6. **Innovative App Role:** Offline mesh/peer-to-peer local AI sync (Wi-Fi Aware / BLE), medical/industrial IoT sensor telemetry ingestion, relay-resistant proximity check-in via Channel Sounding.
7. **Battery & Thermal:** Low for filtered BLE/Channel Sounding bursts; moderate-high if continuously advertising/scanning in high-duty `SCAN_MODE_LOW_LATENCY` or sustaining Wi-Fi Aware P2P streams.

### 2.14 Specialized, Body & Thermal Sensors (`PowerManager.getThermalHeadroom`, Step Counter, Hall, IR)
1. **HW Exists?**
   - **Thermal sensors (`getThermalHeadroom`):** **Verified Yes** (standard Android 11+ HAL on Snapdragon SoCs).
   - **Step Counter / Detector:** **Verified Yes** (derived from accelerometer on Hexagon Sensing Hub).
   - **Hall Sensor & IR Blaster:** **Verified Yes** (`Others: Hall sensor; infrared blaster` on `iqoo.com/my`).
   - **Body/Health Sensors (HR/SpO2):** **Absent** on phone chassis (only via paired wearables / Health Connect).
2. **Android API:**
   - `PowerManager.getThermalHeadroom(int forecastSeconds)` (API 30+), `getThermalHeadroomThresholds()` (API 35+), `addThermalHeadroomListener()` (Android 16+), `OnThermalStatusChangedListener` / NDK `AThermalManager` ([PowerManager Reference, Dec 4, 2026](https://developer.android.com/reference/android/os/PowerManager#getThermalHeadroom(int))).
   - `Sensor.TYPE_STEP_COUNTER`, `TYPE_STEP_DETECTOR`, `TYPE_SIGNIFICANT_MOTION`.
   - `android.hardware.ConsumerIrManager` (`transmit(carrierFrequency, pattern)`).
3. **Permissions:**
   - Thermal & IR: None (ConsumerIrManager is unprivileged).
   - Step Counter/Detector: `ACTIVITY_RECOGNITION` runtime permission (API 29+).
   - **Body Sensors (Android 16+ Change):** Broad `BODY_SENSORS` / `BODY_SENSORS_BACKGROUND` were replaced in Android 16 (API 36+) by granular **`android.permission.health.*`** permissions (e.g., `READ_HEART_RATE`, `READ_HEALTH_DATA_IN_BACKGROUND`) ([Android 16 Behavior Changes, updated Dec 4, 2026](https://developer.android.com/about/versions/16/behavior-changes-16)).
4. **Continuous vs. Intermittent & Bg Limits:** `getThermalHeadroom()` **must not be polled faster than ~1 Hz** (faster calls return `NaN`; initial calls take a few seconds to build extrapolation history) ([PowerManager Docs](https://developer.android.com/reference/android/os/PowerManager#getThermalHeadroom(int))). `TYPE_STEP_COUNTER` latches hardware counts in the low-power Sensing Hub even while CPU sleeps, read on wakeup or via Foreground Service.
5. **Sampling Rate & Accuracy:** Thermal headroom returns `0.0` to `>= 1.0` (`1.0` = `THERMAL_STATUS_SEVERE`), forecasting up to `60s`. Step counter has ~1–2s reporting latency to reject false steps.
6. **Innovative App Role:** **Self-throttling adaptive AI scheduler** — poll `getThermalHeadroom(10)` every 5–10s to automatically drop LLM context window/FPS or switch from GPU to NPU/INT4 before `THERMAL_STATUS_SEVERE` ruins UX (and HackTracker score!). IR blaster enables offline legacy appliance/hospital/lab hardware control in Smart Living without Wi-Fi!
7. **Battery & Thermal:** Negligible polling cost; critical **protection mechanism** against sustained thermal throttling during 30-hour hackathon demos.

---

## Part 3: Snapdragon & On-Device AI Stack Audit

### 3.1 `SM8975` Heterogeneous Compute Architecture
- **Hexagon NPU (HTP — Hexagon Tensor Processor):** Features **12 scalar + 8 vector (HVX, 128-byte SIMD) + 1 tensor (HMX, 32×32 systolic) + 1 new Element Accelerator** (specifically engineered for transformer element-wise/non-linear ops), **Hexagon Direct Link** (bypassing CPU routing), **Micro Tile Inferencing** (fitting large ops into on-chip **VTCM** via DMA), **+50% shared memory**, and **64-bit memory virtualization** ([Qualcomm SM8975 Brief](https://www.qualcomm.com/content/dam/qcomm-martech/dm-assets/documents/Snapdragon-8-Elite-Extreme-Gen-6-Product-Brief.pdf); [llama.cpp Snapdragon Dev Docs](https://github.com/ggml-org/llama.cpp/blob/master/docs/backend/snapdragon/developer.md)). Native precisions: **INT2, INT4, INT8, INT16, FP8, FP16, and mixed precision**.
  - *HTP ISA Evolution & Constraint:* Snapdragon 8 Elite (`SM8750`) used **Hexagon v79**; Gen 5 (`SM8850`) used **Hexagon v81**; newer Hexagon SDK/QAIRT releases introduce **v83/v85** targets ([llama.cpp Snapdragon Docs](https://github.com/ggml-org/llama.cpp/blob/master/docs/backend/snapdragon/developer.md); [Giznova](https://giznova.in/snapdragon-8-elite-gen-6-hexagon-npu/)). Exact HTP ISA ID string on iQOO 16's production ROM must be queried at runtime!
  - **Qualcomm Sensing Hub:** Dual micro-NPUs + dual Always-Sensing ISPs for microwatt-class wake-word/sensor-context graphs (`Personal Scribe`) — note third-party Android apps generally cannot deploy arbitrary custom graphs onto the closed Sensing Hub micro-NPUs without OEM/Qualcomm partner privileges (`Preliminary/Unverified` for third-party SDK use).
- **Qualcomm Oryon CPU:** `2 × 5.01 GHz Prime + 3 × 4.03 GHz + 3 × 3.74 GHz Performance`, 16 MB Flex Cache (`iqoo.com/my`). Built on **Armv9.2-A** with **SVE2**, **I8MM**, and **SME1** (Scalable Matrix Extension 1) ([Valid/x86.fr](https://valid.x86.fr/a/5c6h1w); [Arm SoCs Table](https://gpages.juszkiewicz.com.pl/arm-socs-table/arm-socs.html)). Excellent for small-batch/CPU fallback via **XNNPACK** / **Arm KleidiAI** (`llama.cpp` / ONNX Runtime / LiteRT).
- **Adreno 850 GPU Compute:** 3-slice GPU (~1.45 GHz) with **18 MB High-Performance GMEM**, **Adreno Neural Fusion** / dedicated **matrix cores**, **OpenCL 3.0 FP**, **OpenGL ES 3.2**, and **Vulkan 1.4 (Khronos 2026, Android 17 profiles)** ([Qualcomm SM8975 Brief](https://www.qualcomm.com/content/dam/qcomm-martech/dm-assets/documents/Snapdragon-8-Elite-Extreme-Gen-6-Product-Brief.pdf); [Notebookcheck, Dec 13, 2026](https://www.notebookcheck.net/Vivo-iQOO-16-Reviews-and-Specs.1476528.0.html)).

---

### 3.2 Frameworks, Runtimes & Toolchains Audit

#### 1. Qualcomm AI Engine Direct (QNN) & Qualcomm AI Runtime (QAIRT)
- **Status & Chipset Compatibility:** Primary low-level C/C++ hardware SDK unifying Qualcomm's accelerators across all Snapdragon 8-series (`SM8450` through `SM8850`/`SM8975`), packaged under **QAIRT** ([Qualcomm Docs](https://docs.qualcomm.com/nav/home?product=924033590759186372&latest=true)).
- **NPU vs. Fallback:** Directly targets Hexagon **HTP** (`libQnnHtp.so` + SoC-specific `libQnnHtpV<NN>Skel.so` + `libQnnHtpPrepare.so`), Adreno **GPU** (`libQnnGpu.so`), or **CPU** (`libQnnCpu.so`).
- **Model Formats & Android Integration:** Serialized `.bin` **QNN Context Binaries** (pre-compiled per HTP arch) or compiled model `.so` libs; Maven `com.qualcomm.qti:qnn-runtime:2.37.0+` (or QAIRT SDK `.so` bundles) with `jniLibs { useLegacyPackaging = true }` ([ExecuTorch Qualcomm Docs](https://docs.pytorch.org/executorch/stable/backends-qualcomm.html)).
- **Quantization:** `INT4`, `INT8` (W8A8, W8A16), `INT16`, `FP16` (HTP supports quantized + FP16 on newer arches; CPU/GPU run FP16/FP32).
- **Constraints:** Strict **API version lock** between offline context binary generator and on-device `libQnnHtp.so` (version mismatch triggers `Error 5000`); static tensor shapes required; HTP skel `.so` files add ~15–40 MB to APK if bundling multiple V-arches.

#### 2. SNPE (Snapdragon Neural Processing Engine) Status
- **Status:** **Superseded/Consolidated into QAIRT** (not deleted outright, but legacy-only for new feature development). Qualcomm's **QAIRT** SDK unifies SNPE (high-level `.dlc` container API) and QNN (low-level backend/HTP control) with a formal *QAIRT API Migration Guide* ([Qualcomm Docs](https://docs.qualcomm.com/nav/home?product=924033590759186372&latest=true)). New mobile AI features (GenAI/LLM, LoRAv2, micro-tile inferencing, LiteRT/ORT/ExecuTorch delegates) target **QNN/QAIRT** — **avoid starting greenfield iQOO Builders Cup projects on legacy SNPE `.dlc`**.

#### 3. Android NNAPI (Deprecation Status Android 15–17)
- **Status:** **Officially Deprecated in Android 15 (API 35)** and remains deprecated in Android 16/17 ([Android NDK NNAPI Migration Guide, updated Mar 6, 2026](https://developer.android.com/ndk/guides/neuralnetworks/migration-guide)). While the underlying NN HAL still exists for legacy compatibility, Google explicitly instructs developers to migrate to **LiteRT** (with GPU/NPU delegates) or **AICore**. Furthermore, targeting Android 17 (API 37) requires declaring `android.hardware.npu` even for legacy NNAPI calls ([Android 17 Beta 2 Blog](https://android-developers.googleblog.com/2026/02/the-second-beta-of-android-17.html)). **Do NOT use NNAPI for new development.**

#### 4. Qualcomm AI Hub (`qai-hub` / `qai-hub-models`)
- **Status & Compatibility:** Active cloud compilation, quantization, and physical-device profiling service ([Qualcomm AI Hub](https://aihub.qualcomm.com/); PyPI `qai-hub v0.60.0` released `2026-12-11`, `qai-hub-models v0.68.0` released `2026-12-02`).
- **Execution & Formats:** Compiles PyTorch/ONNX models to QNN Context Binaries (`.bin`), LiteRT (`.tflite` + QNN), or ONNX (`QNN EP`), and benchmarks latency/memory/layer-breakdown on hosted Snapdragon devices (supporting up to Gen 5/Gen 6 targets).
- **Constraints:** Requires internet + free/developer API token during build time (all exported artifacts run **100% offline** on device). Verify whether `SM8975` device profile is live in your account vs `SM8850`/`SM8750`!

#### 5. LiteRT & LiteRT-LM (Google AI Edge — TFLite & MediaPipe LLM Successor)
- **Status & Compatibility:** Official production successor to TFLite (`ai-edge-litert v2.4.1`, Nov 26, 2026; Android `com.google.ai.edge.litert:litert:2.3.0`, `litert-gpu:2.3.0`, `litertlm-android:latest.release`) ([LiteRT Overview](https://developers.google.com/edge/litert/overview); [LiteRT Universal Framework Blog, Jan 28, 2026](https://developers.googleblog.com/litert-the-universal-framework-for-on-device-ai/)).
- **NPU vs. GPU/CPU:** Uses the new `CompiledModel` API (`Accelerator.NPU`, `Accelerator.GPU`, `Accelerator.CPU`) with built-in automatic fallback.
  - **NPU Path:** Qualcomm NPU (QNN HTP) delegate (`qualcomm_runtime_v65`..`v81`), supporting ~90+ ops + custom transformer attention kernels (up to 100× CPU / 10× GPU on Snapdragon 8 Elite Gen 5) ([LiteRT NPU Guide, Dec 10, 2026](https://developers.google.com/edge/litert/next/npu); [LiteRT Qualcomm Guide, May 28, 2026](https://developers.google.com/edge/litert/next/qualcomm)). **Critical Day-0 Constraint:** Public docs list AOT/prebuilt Qualcomm modules up to **`v81` (`SM8850`)** — verify on iQOO 16 (`SM8975`) whether on-device JIT NPU compilation succeeds or falls back to GPU!
  - **GPU Path (`ML Drift`):** Averages **1.4× faster** than legacy TFLite GPU delegate; supports zero-copy `AHardwareBuffer` / OpenGL ES interop and **OpenCL FlashAttention** up to 32K context on Adreno ([LiteRT Blog, Jan 28, 2026](https://developers.googleblog.com/litert-the-universal-framework-for-on-device-ai/)).
- **Model Formats & Quantization:** `.tflite` FlatBuffers (perception) and `.litertlm` (LLMs like Gemma 3/3n/4, FunctionGemma, Llama 3.2, Qwen 3.5); supports INT4 (`W4A16`/blockwise), INT8, FP16.

#### 6. ExecuTorch (`org.pytorch:executorch-android`)
- **Status & Compatibility:** Meta PyTorch edge runtime (`executorch v1.6.0`, Nov 4, 2026) with first-party Qualcomm AI Engine Direct backend (`QnnPartitioner`) ([ExecuTorch Qualcomm Docs](https://docs.pytorch.org/executorch/stable/backends-qualcomm.html)).
- **NPU vs. Fallback:** Ahead-of-time lowers `torch.export()` subgraphs via `QnnPartitioner` into `.pte` binaries targeting Hexagon HTP (unsupported ops fall back to **XNNPACK CPU** or Vulkan GPU).
- **Quantization:** `QnnQuantizer` + `torchao.quantization.pt2e` supporting **`8a8w` (default), `16a16w`, `16a8w`, `16a4w`, `16a4w_block`** (PTQ & QAT).
- **Constraints:** Requires Linux x64 host + QAIRT SDK (`QNN_SDK_ROOT`) to cross-compile `.pte` AOT binaries and match `com.qualcomm.qti:qnn-runtime` exact version in Gradle; static input shapes needed for HTP subgraphs.

#### 7. ONNX Runtime Mobile (`QNNExecutionProvider`)
- **Status & Compatibility:** `onnxruntime-qnn v2.9.0` (Dec 10, 2026) / Maven `onnxruntime-android-qnn`, now featuring Qualcomm's decoupled **Plugin Execution Provider** architecture (`QNN EP`, announced May 2026) ([ORT QNN EP Docs](https://onnxruntime.ai/docs/execution-providers/QNN-ExecutionProvider.html); [Qualcomm Developer Blog, May 2026](https://www.qualcomm.com/developer/blog/2026/05/qualcomm-launches-the-first-onnx-runtime-plugin-execution-provider)).
- **NPU vs. Fallback:** `backend_type='htp'` offloads supported QDQ subgraphs to Hexagon NPU (or `'gpu'` for Adreno FP16/FP32, `'cpu'` fallback). Set `session.disable_cpu_ep_fallback = "1"` during testing to guarantee zero silent CPU fallback!
- **Formats & Quantization:** Fixed-shape `.onnx` QDQ (Quantize-Dequantize) graphs or cached `_ctx.onnx` / embedded QNN context binary (`ep.context_enable=1`). Supports INT8/INT16 activations, INT4/INT8 weights, LoRAv2 adapters.
- **Constraints:** HTP rejects dynamic batch/sequence shapes and control-flow ops (`Loop`, `If`); requires `libcdsprpc.so` for shared-memory allocator and `useLegacyPackaging = true`.

#### 8. `llama.cpp` (Hexagon HTP + Adreno OpenCL + Vulkan)
- **Status & Compatibility:** Leading open-source GGUF LLM engine with **three native Snapdragon backends** ([llama.cpp Snapdragon README](https://github.com/ggml-org/llama.cpp/blob/master/docs/backend/snapdragon/README.md); [Developer Guide](https://github.com/ggml-org/llama.cpp/blob/master/docs/backend/snapdragon/developer.md)):
  1. **Hexagon NPU (`GGML_HEXAGON=ON`):** Splits into `libggml-hexagon.so` + `libggml-htp-vNN.so` (`v73`, `v75`, `v79`, `v81`) using FastRPC (`fastrpc` single mempool or `dspqueue`). Packs weights into 32×32 tiles (`Q4_0`, `Q8_0`, `IQ4_NL`, `MXFP4`). Observed benchmark on Snapdragon 8 Elite (v79): `Llama-3.2-1B-Instruct Q4_0` hit **169.4 t/s prefill (`pp128`)** and **51.5 t/s decode (`tg64`)** ([llama.cpp Snapdragon README](https://github.com/ggml-org/llama.cpp/blob/master/docs/backend/snapdragon/README.md)).
  2. **Adreno OpenCL (`GGML_OPENCL=ON`):** Qualcomm-contributed Adreno matrix kernels (`Q4_0`, `Q6_K`) — ultra-reliable GPU path if HTP v83/v85 skel isn't yet in Docker toolchain `v0.8`!
  3. **Vulkan (`GGML_VULKAN=ON`):** Cross-GPU fallback; note active `VK_KHR_cooperative_matrix` + `spirv-opt` driver edge cases on Adreno ([llama.cpp Vulkan Issue #29952, Nov 18, 2026](https://github.com/ggml-org/llama.cpp/issues/29952)).
- **Constraints:** Legacy HTP sessions have a **~3.5 GB 32-bit VA window** requiring dynamic `FASTRPC_MAP_FD_DELAYED` paging or virtual session splitting (`HTP0:0..HTP0:3`), though `SM8975` hardware adds 64-bit virtualization; **APK integration requires JNI wrapping** and testing FastRPC permissions on non-rooted commercial OriginOS 7!

#### 9. MLC-LLM (Apache TVM Unity)
- **Status & Compatibility:** Compiles HF weights into native C++ + GPU shaders ([MLC-LLM GitHub](https://github.com/mlc-ai/mlc-llm)).
- **Execution Path:** Runs **exclusively on Adreno GPU (OpenCL) and CPU** — **no Hexagon HTP NPU backend**! Achieves strong decode speed on Adreno 8-series via TVM TensorIR kernels, compiled into an Android `.aar` (`MLCEngine`) using INT4 (`q4f16_1` / `q3f16_1`).
- **Constraints:** Heavy TVM/NDK build pipeline; higher GPU power draw & thermal pressure than Hexagon HTP for continuous usage.

#### 10. MediaPipe Tasks & GenAI
- **Status:** **Split Status** — MediaPipe Tasks (Vision/Audio: Pose, FaceMesh, ObjectDetection, ImageSegmenter) remain actively maintained on top of LiteRT ([LiteRT Overview](https://developers.google.com/edge/litert/overview)), **whereas MediaPipe LLM Inference API (`tasks-genai`) is in maintenance-only mode**, superseded by **LiteRT-LM** for new GenAI features ([LiteRT Blog, Jan 28, 2026](https://developers.googleblog.com/litert-the-universal-framework-for-on-device-ai/)).

#### 11. Vulkan Compute & WebGPU (Android 17)
- **Status & Compatibility:** `SM8975` Adreno 850 supports **Vulkan 1.4 (Khronos 2026, Android 17 profiles)** and **OpenCL 3.0 FP**, while Android 17 adds **WebGPU Java/Kotlin APIs** running over Vulkan ([Qualcomm SM8975 Brief](https://www.qualcomm.com/content/dam/qcomm-martech/dm-assets/documents/Snapdragon-8-Elite-Extreme-Gen-6-Product-Brief.pdf); [Android 17 Summary](https://developer.android.com/about/versions/17/summary)). Ideal for **custom zero-copy camera preprocessing shaders**, GPU image filters, and cross-vendor LLM fallback (`llama.cpp` Vulkan), avoiding Adreno OpenCL vendor restrictions in restricted environments.

#### 12. Quantization & Conversion Tooling
- **AIMET (`aimet-torch v2.45.0`, Nov 30, 2026):** Qualcomm's flagship PyTorch/ONNX compression suite offering AdaRound, SeqMSE, SpinQuant, Cross-Layer Equalization, PTQ, and QAT down to W4A8/W4A16/W8A8 ([AIMET Docs](https://qualcomm.github.io/aimet-pages/releases/latest/overview/index.html)). Exports encodings consumed directly by QAIRT/QNN.
- **`litert-torch` (formerly `ai-edge-torch`, `v0.11.1`, Dec 11, 2026):** Converts PyTorch `torch.export` models & Generative API transformers directly into `.tflite`/`.litertlm` ([litert-torch GitHub](https://github.com/google-ai-edge/litert-torch)).
- **QAIRT / QNN Converters:** `qairt-converter` (or `qnn-onnx-converter`, `qnn-tflite-converter`) -> `qnn-model-lib-generator` -> `qnn-context-binary-generator` -> `.bin` serialized HTP context ([QAIRT Docs](https://docs.qualcomm.com/nav/home?product=924033590759186372&latest=true)).

---

### 3.3 Framework Comparison Summary Table

| Framework | NPU Path (Hexagon HTP) | Fallback Path | Native Formats | Android Integration | Quantization | Key Constraint for iQOO 16 Finale |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **QNN / QAIRT SDK** | Direct (`libQnnHtp.so` + V-Skel) | QNN GPU (`OpenCL`), CPU | `.bin` (Context), `.so` | C++/JNI + `qnn-runtime` AAR | INT4, W8A8, W8A16, FP16 | Exact SDK/runtime version lock; `SM8975` HTP arch match |
| **LiteRT / LiteRT-LM** | QNN HTP (`CompiledModel`) | `ML Drift` OpenCL/GL, XNNPACK | `.tflite`, `.litertlm` | Kotlin/Java (`litert:2.3.0`) | INT4, INT8, FP16 | Prebuilt NPU modules documented to `v81`; test JIT vs GPU fallback |
| **ExecuTorch** | `QnnPartitioner` -> HTP | XNNPACK CPU, Vulkan GPU | `.pte` | AAR (`executorch-android`) + QNN | `8a8w`, `16a8w`, `16a4w_block` | Requires Linux x64 + QAIRT SDK AOT build per SoC |
| **ONNX Runtime Mobile** | `QNNExecutionProvider` (`htp`) | ORT CPU (`XNNPACK`), QNN GPU | `.onnx` (QDQ) / `_ctx.onnx` | Maven `onnxruntime-android-qnn` | INT8/16 QDQ, W4A16, LoRAv2 | Static tensor shapes only on HTP; no `Loop`/`If` ops |
| **llama.cpp** | `ggml-hexagon` (`fastrpc`/`dspqueue`) | Adreno OpenCL, Vulkan, CPU (SME1) | `.gguf` | Native C++/JNI `.so` bundle | `Q4_0`, `Q8_0`, `IQ4_NL`, `MXFP4` | Verify non-root APK FastRPC access to `/dev/fastrpc-cdsp` |
| **MLC-LLM** | **None (GPU Only)** | Adreno OpenCL GPU, CPU | TVM libs + shards | `MLCEngine` AAR | `q4f16_1`, `q3f16_1` | Higher GPU power/thermal draw than HTP |
| **Android NNAPI** | Deprecated HAL shim | CPU | N/A | NDK (Deprecated API 35+) | INT8, FP16 | **Deprecated; do not use** |

---

### 3.4 Verification Protocol: How to Prove Real Hexagon HTP NPU Execution (Non-Rooted Android 17)

Because **HackTracker** penalizes CPU/battery meltdowns and teams cannot root competition phones, builders MUST verify actual Hexagon HTP offload before the Dec 27 freeze using these four checks:

1. **Runtime Guard Flags (Fail-Loudly Instead of Silent CPU Fallback):**
   - **ONNX Runtime QNN EP:** Set `session.disable_cpu_ep_fallback = "1"` and `backend_type = "htp"` — session creation throws immediately if any op falls back to CPU ([ORT QNN Docs](https://onnxruntime.ai/docs/execution-providers/QNN-ExecutionProvider.html)).
   - **LiteRT:** Specify `CompiledModel.Options(Accelerator.NPU)` *without* `GPU`/`CPU` during verification runs so unsupported ops throw instead of silently falling back ([LiteRT NPU Docs](https://developers.google.com/edge/litert/next/npu)).
   - **APK Inspection:** Run `unzip -l app-debug.apk | grep libQnnHtp` and verify `android:extractNativeLibs="true"` / `useLegacyPackaging = true` so `libQnnHtp.so` and `libQnnHtpV*Skel.so` extract cleanly to `nativeLibraryDir` as read-only files (required by Android 17 Safer Native DCL—C).
2. **`adb logcat` Hardware Verification Markers:**
   - Filter: `adb logcat | grep -E "Qnn|FastRPC|ExecuTorch|ggml-hex|LiteRT"`
   - **Proof of HTP Load:** Look for successful FastRPC cDSP domain attachment (`_dom=cdsp` / `domain-id 3`), loading of `libQnnHtpV<NN>Skel.so` (or `libggml-htp-v<NN>.so`), and zero `Error 5000` (API mismatch) or `fallback to CPU` warnings ([llama.cpp README](https://github.com/ggml-org/llama.cpp/blob/master/docs/backend/snapdragon/README.md); [ExecuTorch Docs](https://docs.pytorch.org/executorch/stable/backends-qualcomm.html)).
3. **QNN `optrace` & `qnn-profile-viewer` (Layer-by-Layer Proof):**
   - Set `"profiling_level": "optrace"` and `"profiling_file_path": "/data/data/<pkg>/cache/optrace.csv"` (QAIRT 2.39+ generates both `.csv` and `*_qnn.log` containing **QHAS** — Qualcomm Hexagon Tensor Processor Analysis Summary) ([ORT QNN Docs](https://onnxruntime.ai/docs/execution-providers/QNN-ExecutionProvider.html)).
   - Parse with `qnn-profile-viewer --input_log optrace_qnn.log --output summary.csv` to prove individual ops executed inside HTP HVX/HMX cycles rather than CPU threads. (ExecuTorch provides analogous `OpTrace` debugging via `backends/qualcomm/debugger/`.)
4. **Perfetto & Qualcomm Profiler Hardware Correlation:**
   - Capture an unprivileged Perfetto trace via `adb shell perfetto` enabling `linux.ftrace` (`sched_switch`, `sched_wakeup`, `power/cpu_frequency`) + `android.atrace` (`your.package.name`) and open in [`ui.perfetto.dev`](https://ui.perfetto.dev) ([Android Perfetto Docs, updated Nov 13, 2026](https://developer.android.com/tools/perfetto); [Qualcomm Profiler Docs](https://docs.qualcomm.com/bundle/publicresource/topics/80-54323-2/introduction.html?product=1601111740023455)).
   - **Visual Proof:** During inference slices (`QnnGraph_execute` / `CompiledModel::Run`), CPU worker threads enter **sleeping/waiting (`Uninterruptible` / FastRPC wait)** at low CPU frequency rather than pinning Oryon Prime cores at 5.01 GHz, while **Qualcomm Profiler** (via QTimer synchronization) confirms active cDSP/NPU cycles and low DDR bandwidth stalls.
