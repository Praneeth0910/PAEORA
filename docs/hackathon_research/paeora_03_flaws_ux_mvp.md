# PAEORA — Product Critique, PD-Accessible UX, Scoped MVP & Evaluation Dossier

**Owner:** `product-critic` (Digital Health Product Designer + Movement-Disorders UX Skeptic + Hackathon Strategist)  
**Target Event:** iQOO Builders Cup – India Edition (Dec 26–27, 2026 Final, 30h on-ground build on iQOO 16)  
**Competitive Baseline:** Verified against `03_competitive_intel.md` (Oct 2026 iQOO winners *The Alchemist*, *RightPosture*, *Chanakya*, *Saathi*, *SKAY/RIFT*, and 2026 Imagine Cup Top-3 *Revora Health*).

---

## 1. Ruthless Critique & Flaw Analysis of the 6-Module PAEORA Concept

### 1.1 Scope & Cognitive-Load Overload
- **30-Hour Hackathon Suicide:** Building 6 disparate modules (Music RAS, Environment-Aware Gamified Rehab, Digital Handwriting/Micrographia, Camera Motor Assessment, Balance & Gait, Cognitive/Sleep/Constipation) in a 30-hour final (or 48-hour sprint) guarantees 6 fragile, half-calibrated demos that crash under `HackTracker` thermal/memory scrutiny (10/100 final rubric points).
- **Patient Adherence & "Logging Fatigue":** Parkinson's Disease (PD) patients already manage multi-dose L-DOPA schedules, motor fluctuations (`ON`/`OFF` states), and off-period apathy. Demanding daily completion of 6 modules—especially manual, low-sensor **constipation/Bristol stool diaries**, subjective sleep logs, and cognitive mini-games—will trigger >70% week-2 drop-off.
- **Weak Hardware Differentiation on Manual Modules:** Manual constipation/sleep/cognitive questionnaires underutilize iQOO 16's flagship sensors (20/100 AI/phone utilization points) and risk making PAEORA look like a PD-themed symptom diary.

### 1.2 Clinical, Safety & Regulatory Liabilities
- **Unsupervised Balance & Gait Testing = Acute Fall Liability:** Prompting Hoehn & Yahr Stage II–III patients (who suffer postural instability and Freezing of Gait [FOG]) to perform unsupervised single-leg stances, tandem walks, or rapid 180° turns in cluttered Indian homes creates direct risk of falls and hip fractures. A hackathon prototype without clinician clearance cannot safely prescribe unsupervised balance challenges.
- **Environment-Aware Reaching Challenges = Domestic Hazard:** Using monocular RGB + relative depth (e.g., *Depth-Anything-V2-Small*) to tell a tremor/bradykinesia patient to "reach toward" detected household objects is unsafe without metric depth and semantic hazard filtering—patients could reach toward hot cookware, sharp utensils, glass edges, or trip over low furniture.
- **Rigidity Overclaiming ("Video FPS Drop for Cogwheel Rigidity"):** Clinically invalid. Rigidity (cogwheel or lead-pipe) is defined as resistance to **passive** joint stretch by a clinician's hands. A smartphone camera observing **voluntary** active movement measures bradykinesia/hesitation, not passive muscle tone—and CameraX runs at a fixed frame rate regardless of patient stiffness. Any neurologist or clinical judge will immediately flag this as pseudoscience.
- **Neurochemical Overclaiming:** Claiming music or exercise "increases dopamine" or restores lost dopaminergic neurons invites CDSCO SaMD/unsubstantiated medical-claim rejection. Behavioral cueing works via **basal ganglia–cerebellar–premotor compensation** and motor learning, not neurorestoration.

### 1.3 Competitive Differentiation Matrix (Avoiding Derivative Overlap)

| Competitor / Winner | Core Focus & Verified Stack | Overlap Risk with Raw 6-Module PAEORA | PAEORA Defensible Moat |
|---|---|---|---|
| **RightPosture** (*iQOO Pune Student Winner*) | On-device pose estimation for orthopedic/post-op home physio + remote clinician dashboard | High if PAEORA is framed as "camera pose tracking for rehab" | **Closed-loop PD cueing + multimodal motor biomarkers:** Combines X+Z haptic/audio RAS + 165Hz micrographia + seated bradykinesia, not generic joint-angle reps. |
| **The Alchemist / TheraLens** (*iQOO Grand Finale Pro Winner*) | Home AI speech/mouth-movement + motor coaching for autistic/speech-delayed children | Medium on "home camera + mic + sensor therapy" | **Adult/elderly basal-ganglia physiology:** Targets hypophonia, 4–6 Hz tremor, micrographia, and `ON`/`OFF` medication correlation rather than pediatric speech articulation. |
| **Chanakya** (*iQOO Finale Eye-AAC & Pune Origo*) | Offline front-cam eye-gaze AAC (ALS) & IMU dead-reckoning | Low–Medium on IMU/camera accessibility | **Periodic tremor/cadence telemetry + active tactile cueing**, not continuous gaze typing or indoor navigation. |
| **Saathi** (*iQOO Chennai Student 2nd Runner-Up*) | Offline PCOS symptom tracker + local patient/family/doctor sharing | High if PAEORA leans on manual constipation/sleep/mood diaries | **Objective sensor-derived biomarkers first:** Eliminates manual diary bloat; pairs `SQLCipher`/KeyStore vault with automated 165Hz touch + IMU + CV metrics. |
| **Revora Health** (*2026 Imagine Cup Top 3, CMU*) | Camera CV physio + licensed clinician tele-routing + Azure Health Data Services | Medium on home CV rehab + clinician summary | **100% on-device Hexagon NPU/CPU inference (zero cloud video):** Built for rural/semi-urban India offline privacy, zero cloud streaming cost, and sub-35ms haptic loop. |
| **Existing PD Apps** (*StrivePD, mPower, Beats Medical*) | Watch-only tracking (*StrivePD*), cloud surveys (*mPower*), static audio metronome (*Beats*) | Direct category competition | **Zero-wearable flagship smartphone integration:** Replaces ₹25K+ sternal vibrators and smartwatches using iQOO 16's X+Z linear motor, 165Hz screen, and camera. |

---

## 2. Target User Precision & PD-Accessible UX Workflow

### 2.1 Target Personas & Explicit Clinical Boundaries
- **Persona A — Primary Independent User (Early-to-Moderate PD, Hoehn & Yahr Stage I–II.5):**
  - **Profile:** Age 52–72, urban/semi-urban India, experiencing unilateral/bilateral resting tremor (4–6 Hz), micrographia, mild hypophonia, and early gait festination. Uses an Android phone daily; comfortable with large-button apps.
  - **Goal:** Track objective `ON` vs. `OFF` medication response in <90 seconds/day and use discreet haptic/audio pacing during walks.
- **Persona B — Caregiver-Assisted Dyad (Moderate PD, Hoehn & Yahr Stage III):**
  - **Profile:** Age 68–80+, mild postural instability or episodic FOG, paired with a spouse or adult child caregiver who props the phone on a stand for seated assessments and shares 1-page summaries with the neurologist every 3 months.
- **Explicit Exclusions (Safety Guardrail):** Hoehn & Yahr Stage IV–V (wheelchair/bedbound) and patients with severe orthostatic hypotension or recurrent unexplained falls are restricted to **seated-only** touchscreen/voice modules.

### 2.2 Tremor-Tolerant, PD-Accessible UI Specification
- **Oversized Touch Targets:** Minimum **56–64 dp** interactive buttons (exceeding Android's 48 dp baseline) with **≥16 dp dead-zone gutters** between targets to absorb 4–6 Hz resting/action tremor.
- **Banned UI Patterns:** **Zero tiny sliders**, zero pinch-to-zoom, zero swipe-to-delete, and zero mandatory long-press gestures.
- **Mistap Debounce & Forgiveness:** `350 ms` touch-debounce filter on primary buttons + a **5-second persistent "Undo" bar** for any logged state change.
- **Voice-First & Haptic-First Controls:** Single giant mic button (`"Start Beat"`, `"Log Meds"`, `"Stop"`) using offline keyword spotting + distinct iQOO 16 X+Z linear-motor tactile confirmations for eyes-free use.
- **Visual & Environmental Ergonomics:** `≥7:1` WCAG AAA contrast, `20 sp+` sans-serif labels, **zero rapid flashing** animations, and Ambient Light / Color Temp sensor gating to auto-switch high-contrast outdoor mode under glare.

### 2.3 The 3-Tap Daily Loop (<90 Seconds)
1. **Tap 1 — Medication Context (`5s`):** 3 giant color+text pills: **`ON` (Moving Well)** | **`OFF` (Stiff/Slow)** | **`DYSKINESIA` (Extra Movement)**.
2. **Tap 2 — 1-Minute Sensor Check (`45–60s`):** User picks one (or follows daily rotation):
   - *Draw:* 30s Spiral + 5-word sentence on 165Hz screen.
   - *Tap & Speak (Seated):* 15s Finger-Tap + 10s `"Aaaah"` voice hold.
   - *Pace:* Adaptive Haptic/Audio RAS walk (or seated foot-tap demo).
3. **Tap 3 — Actionable 1-Metric Card (`10s`):** Plain-language delta vs. personal baseline (e.g., *"Spiral size +11% vs. Tuesday OFF; Tap rhythm steady"*), stored in `SQLCipher` + Android KeyStore (`Ultrasonic Fingerprint` gated).

---

## 3. Ruthlessly Scoped MVP & Phased Roadmap

### 3.1 Hackathon 30h/48h MVP ("PAEORA Core" — 3 High-Synergy Modules)
Cut the 6-module sprawl down to **3 zero-fall, high-`HackTracker` synergy modules**:

1. **Module 1: Adaptive Haptic + Audio RAS Pacer (iQOO 16 X+Z Linear Motor + Speaker/BT + 200Hz IMU)**
   - Deterministic beat-synchronized DSP audio + crisp X+Z tactile pulses (`80–130 BPM`) that adapt cadence when IMU detects stride slowdown or festination.
   - *Why it wins:* Zero-wearable alternative to dedicated PD cueing hardware; directly exploits iQOO 16's dual-axis linear motor.
2. **Module 2: 165Hz Touchscreen Micrographia & Tremor Lab (`MotionEvent` + `getHistorySize()`)**
   - 30-second Archimedean spiral + 5-word sentence test extracting micrographia area decay, 4–6 Hz tremor spectral power, velocity smoothness (jerk), and pause count.
   - *Why it wins:* Zero fall risk, deterministic math + lightweight classifier, instant visual proof on stage.
3. **Module 3: Seated Camera Bradykinesia & Voice Micro-Screen (MediaPipe Hands + Multi-Mic)**
   - **Seated** 15-second finger-tapping (MDS-UPDRS 3.4 proxy: amplitude decrement, tap frequency, halts) + 10-second sustained phonation for hypophonia (SPL/jitter). Replaces unsafe standing balance tests and invalid video-rigidity claims.
   - *Why it wins:* Maximizes Camera + NPU + Mic on `HackTracker` while remaining 100% safe.

**Explicitly Cut / Deferred from Hackathon MVP:**
- *Cut:* Video-based "rigidity FPS drop" (clinically invalid).
- *Deferred:* Unsupervised standing balance/TUG tests (fall liability), camera-guided room reaching (hazard liability), manual daily constipation/sleep diaries (adherence killer).

### 3.2 Phased Post-Hackathon Roadmap
- **Phase 1 (Hackathon 30h/48h):** 3-Module *PAEORA Core* + `SQLCipher`/KeyStore encrypted local vault + Ultrasonic Fingerprint lock + 1-tap Clinician PDF/QR export + `HackTracker` thermal/battery tuning.
- **Phase 2 (Months 1–3 — Passive Context & Safe Gamification):** Integrate **Health Connect** (`android.permission.health.*`) for passive smartwatch sleep/HR (eliminating manual sleep logs), **NavIC L1/L5 + IMU** outdoor cadence trends, and **seated-only** upper-limb VR/AR reach games with strict hazard-free workspace checks.
- **Phase 3 (Months 4–9 — Clinical Validation & Caregiver Ecosystem):** IRB-approved pilot correlating digital biomarkers against neurologist-scored MDS-UPDRS Part III; **caregiver-supervised-only** TUG mode; ultra-low-friction weekly non-motor check-in (1-tap Bristol/constipation icon); CDSCO SaMD Class B technical dossier.

---

## 4. Evaluation Metrics, Live Stage Demo Strategy & Future Research

### 4.1 Measurable Technical, Usability & Clinical-Proxy Metrics (14 KPIs)

| Category | Metric ID & Name | Target / Acceptance Threshold | Measurement Method |
|---|---|---|---|
| **Technical & `HackTracker`** | **T1. CV Inference Latency** | `< 35 ms` / frame (≥28 FPS) | MediaPipe Hands on iQOO 16 NPU/GPU (`HackTracker` + Perfetto) |
| | **T2. RAS Haptic-Audio Sync Jitter** | `< 10 ms` beat-to-pulse offset | AudioTrack timestamp vs. `VibrationEffect` trigger log |
| | **T3. Thermal Headroom** | `getThermalHeadroom(10) < 0.85` over 15 min | Android `PowerManager` thermal API during continuous session |
| | **T4. Session Battery Drain** | `< 6%` per 30-min active rehab/test | `BatteryManager` delta under airplane mode |
| | **T5. Peak Memory Footprint** | `< 1.2 GB` PSS (zero OOM / LMK kills) | `Debug.MemoryInfo` + `HackTracker` memory telemetry |
| **Usability & PD-UX** | **U1. Tremor-Conditioned Tap Accuracy** | `≥ 92%` intended hits at 64 dp | Controlled 5 Hz simulated-tremor tap benchmark (`n=100` taps) |
| | **U2. Daily Loop Completion Time** | `≤ 90 s` (Med state + 1 module + summary) | End-to-end UX timer across 10 trials |
| | **U3. System Usability Scale (SUS)** | `≥ 78 / 100` | Post-session SUS in elderly/caregiver proxy cohort (`n ≥ 10`) |
| | **U4. Unintended State-Change Rate** | `< 5%` unrecovered mistaps | Debounce + 5s Undo banner recovery log |
| **Clinical-Proxy Validity** | **C1. Micrographia Area Decay Sensitivity** | `≥ 85%` separation (constrained vs. normal) | 165Hz spiral/sentence bounding-box slope comparison |
| | **C2. 4–6 Hz Tremor Band SNR** | `≥ 12 dB` over resting baseline | FFT power ratio (4–6 Hz vs. 1–15 Hz) on `MotionEvent` + IMU |
| | **C3. Finger-Tap Decrement Correlation** | `r ≥ 0.75` vs. frame-counted ground truth | MediaPipe index-thumb distance peaks vs. manual video annotation |
| | **C4. RAS Cadence Entrainment Error** | `≤ ±3%` target BPM | IMU step/tap interval vs. active RAS BPM |
| | **C5. Voice Hypophonia SPL Repeatability** | `CV < 8%` at fixed 30 cm distance | Multi-Mic calibrated dBFS + jitter across 5 repeated trials |

### 4.2 Live Hackathon Demo Strategy (3-Minute, Zero-Fall, Airplane-Mode Proof)
- **0:00–0:30 — Offline & Safety Hook:** Toggle **Airplane Mode ON** on the iQOO 16. Show live `HackTracker` telemetry overlay (CPU/NPU load, temp, battery). State clearly: *"No cloud video, no fall-risk standing tests, zero wearables."*
- **0:30–1:30 — Proof 1: 165Hz Micrographia & Tremor Lab:** Presenter traces the 30s spiral normally, then with simulated 5 Hz hand tremor and shrinking stroke size. Screen renders instant spectral tremor peak + micrographia decay score in `<200 ms`.
- **1:30–2:15 — Proof 2: Seated Finger-Tap + Haptic RAS:** Presenter remains **seated**; MediaPipe Hands tracks 10s finger-tapping amplitude decrement live. Toggle **Adaptive RAS**—judges hear the beat-locked audio and feel the crisp iQOO 16 X+Z linear motor pulse in-hand.
- **2:15–3:00 — Proof 3: Biometric Vault & Moat:** Unlock the longitudinal `ON`/`OFF` trend report via **Ultrasonic Fingerprint** (`SQLCipher` + KeyStore), closing with 1-sentence differentiation vs. *RightPosture*, *The Alchemist*, and *Revora Health*.

### 4.3 Future Research Directions
1. **Closed-Loop Personalized RAS Tempo Adaptation:** Contextual bandit / lightweight RL adjusting haptic-audio BPM and phase offset to individual FOG triggers without autonomous clinical dosing changes.
2. **Longitudinal `ON`/`OFF` Medication Digital Twin:** Correlating multi-week 165Hz micrographia + seated finger-tap slopes with L-DOPA dosing timestamps to flag wearing-off windows for neurologists.
3. **Multilingual Indian-Accent Dysarthria & Hypophonia Fine-Tuning:** On-device acoustic adaptation across Hindi, Tamil, Telugu, and Indian English phonemes (building on *Gem-Care*'s non-normative speech edge paradigm).
4. **Multi-Center MDS-UPDRS Part III Validation:** Prospective clinical correlation study comparing smartphone-derived tapping, spiral, and gait cadence proxies against blinded movement-disorder specialist ratings.
