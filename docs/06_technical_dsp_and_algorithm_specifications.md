# 06 — Technical DSP, Kinematic & Algorithmic Specifications

> [!NOTE]
> This document specifies the **pure mathematical, signal-processing (DSP), computer-vision, and statistical algorithms** underpinning **NEUROSYNC's 6 modules, cross-condition differentiators, and optional Contact PPG**. Zero Android/Kotlin/Java/C++ application code is included. Formal derivations and numerical bounds appear in [10 — Mathematical & Statistical Proofs](./10_mathematical_and_statistical_proofs.md).

![NEUROSYNC Deterministic DSP & Kinematic Pipelines](../research_proofs/fig7_dsp_signal_processing_pipelines.png)

---

## 1. Module 1 — Deterministic Music RAS (WSOLA + IMU Cadence Lock)

### 1.1 Why Deterministic DSP Over Generative Audio AI
- **Constraint (`[Engineering Estimate]`):** Rhythmic Auditory Stimulation (RAS) requires millisecond phase-locked beat alignment (`<10 ms` offset between audio downbeat and `X+Z` linear-motor haptic pulse). On-device diffusion audio models consume `2–4 GB` RAM and cannot guarantee deterministic beat-to-sample phase alignment.
- **Solution (`[Technical Benchmark]` / `[Established Clinical Evidence]`):** **WSOLA (Waveform-Similarity-Based Overlap-Add)** (`Verhelst & Roelands, 1993, DOI: 10.1109/ICASSP.1993.319366`) performs real-time time-scale modification (`±15%` BPM) without pitch distortion, paired with a deterministic beat-grid synthesizer validated against smartphone phase-vocoder RAS (`Cochen De Cock et al., 2021 [BeatWalk], PMID: 33981279`; `Porciuncula et al., 2025, PMID: 40301366`; `Ghai et al., 2018, PMID: 29323122`).

### 1.2 WSOLA Mathematical Formulation (`48 kHz` Stereo/Mono PCM)
Given input audio $x[n]$ sampled at $f_s = 48{,}000\text{ Hz}$, frame length $L = 1{,}920$ samples ($40\text{ ms}$), periodic Hann window $w[k] = \frac{1}{2}\left(1 - \cos\left(\frac{2\pi k}{L}\right)\right)$ for $0 \le k < L$, 50% synthesis hop $H_s = L/2 = 960$ samples ($20\text{ ms}$), overlap length $L_{\text{ov}} = H_s = 960$, and tempo scaling ratio $\alpha = \frac{\text{BPM}_{\text{target}}}{\text{BPM}_{\text{track}}} \in [0.85, 1.15]$, the nominal analysis hop is $H_a = \text{round}(H_s / \alpha)$.

To preserve phase continuity across spliced frames, WSOLA searches a bounded lag tolerance $\Delta \in [-\Delta_{\max}, +\Delta_{\max}]$ (e.g., $\Delta_{\max} = 480$ samples $= \pm 10\text{ ms}$) around the nominal position $m H_a$ to maximize normalized cross-correlation against the trailing overlap segment $y_{\text{prev}}[k]$ already queued for synthesis:

$$\Delta_m^* = \arg\max_{\Delta \in [-\Delta_{\max}, +\Delta_{\max}]} \frac{\sum_{k=0}^{L_{\text{ov}}-1} y_{\text{prev}}[k] \cdot x[m H_a + \Delta + k]}{\sqrt{\left(\sum_{k=0}^{L_{\text{ov}}-1} y_{\text{prev}}^2[k]\right)\left(\sum_{k=0}^{L_{\text{ov}}-1} x^2[m H_a + \Delta + k]\right) + \epsilon}}$$

where $\epsilon = 10^{-12}$ prevents division by zero during silent rests. Output frames are combined via $y[m H_s + k] \mathrel{+}= w[k] \cdot x[m H_a + \Delta_m^* + k]$, preserving unity amplitude via the Hann 50% Constant Overlap-Add (COLA) identity.

### 1.3 Closed-Loop IMU Cadence Lock & Dual-Axis Haptic Sync
1. **Step Detection (`200 Hz` IMU):** Resultant dynamic acceleration $a_{\text{dyn}}[n] = \sqrt{a_x^2[n] + a_y^2[n] + a_z^2[n]} - g$ is bandpass-filtered (`0.5–3.0 Hz` locomotor band, zero-phase 4th-order Butterworth). Heel-strike peaks are extracted with adaptive refractory thresholding ($\Delta t_{\text{min}} = 300\text{ ms}$, corresponding to $\le 200\text{ spm}$ ceiling) and dynamic amplitude threshold $0.35 \cdot \text{IQR}(a_{\text{dyn}})$.
2. **Instantaneous Cadence ($\text{SPM}_{\text{user}}$):** Computed over a rolling 4-step median window to reject single-step outliers:
   $$\text{SPM}_{\text{user}} = \frac{60}{\text{median}(\Delta t_{\text{step}, k-3:k})}$$
3. **Adaptive Target RAS Tempo:**
   $$\text{BPM}_{\text{target}} = \text{clamp}\Big(\text{SPM}_{\text{user}} \cdot (1 + \delta_{\text{cue}}), \; 0.85 \cdot \text{BPM}_0, \; 1.15 \cdot \text{BPM}_0\Big)$$
   where $\delta_{\text{cue}} \in [0.00, +0.10]$ aligns with progressive cueing (`BeatWalk`, `PMID: 33981279`, which tested `+10%` to `+20%` progression) and $\text{BPM}_0$ is the baseline track tempo. If step periodicity drops out (e.g., pause or FOG), $\text{BPM}_{\text{target}}$ locks to the last validated steady-state cadence rather than chasing noise.
4. **Audio–Haptic Synchronization (`[Engineering Estimate]`):** At each predicted beat timestamp $t_{\text{beat}}$, the `AAudio` low-latency callback (`<5 ms` buffer) schedules the audio downbeat concurrently with `VibratorManager` firing `VibrationEffect.Composition` (`PRIMITIVE_TICK` / `PRIMITIVE_CLICK`) on the `X+Z` dual-axis linear motor (`<10 ms` audio-to-haptic jitter, grounded in `PMID: 40850056` and `PMID: 36944760`).

---

## 2. Module 2 — Environment-Aware Support-Gated Rehabilitation

### 2.1 Sequential 3-Gate Pre-Scan Pipeline
Standing rehabilitation tasks (`Nuic et al., 2024, PMID: 37691341`; `Catalogna et al., 2026, DOI: 10.1093/braincomms/fcag148`) unlock **only** if all three deterministic/NPU gates evaluate `TRUE` sequentially (`&&`):

1. **Gate 1 — Photometric & Focus Quality (`TYPE_LIGHT` + Frame Statistics):**
   - Reject (`LOCK_STANDING`) if ambient illuminance $E_v < 50\text{ lux}$, OR if saturated pixels ($I(u,v) \ge 250$) exceed $15\%$ of the frame (`glare`), OR if image sharpness via discrete Laplacian variance falls below the blur floor:
     $$\text{Var}(\nabla^2 I) = \frac{1}{WH}\sum_{u,v} \left(\nabla^2 I(u,v) - \mu_{\nabla^2 I}\right)^2 < \tau_{\text{blur}}$$
2. **Gate 2 — Floor Hazard & Support Object Detection (`YOLO26n`, `w8a8` NPU, `2.4M` params, `5.5 GFLOPs`):**
   - **Floor Hazard ROI:** Lower $45\%$ of normalized image height ($v \in [0.55H, H]$). Detection of cords, loose rugs, clutter, pets, or thermal/sharp hazards with confidence $p \ge 0.35$ triggers an **Immediate Standing Lock** and launches seated presets.
   - **Support ROI:** Detection of a sturdy wall edge, table, or chair back within the lateral/central safety zone.
3. **Gate 3 — Ordinal Clearance Verification (`Depth-Anything-V2-Small`, `INT8` NPU, `24.8M` params, `arXiv:2406.09414`):**
   - Monocular relative depth models output affine-transformed inverse depth $d_{\text{rel}}(u,v) = s \cdot d_{\text{metric}}^{-1}(u,v) + t$ with unknown scale $s > 0$ and shift $t$. NEUROSYNC therefore avoids uncalibrated metric claims and partitions frame quantiles into **3 ordinal tiers** (`Near / Arm's Reach`, `Mid / Clear Path`, `Far`) anchored to a bounding-box height / arm-span prior.
   - **Unlock Invariant:** Standing tasks unlock iff (a) floor ROI has `Mid/Far` ordinal clearance and zero hazards, AND (b) a wall/table/chair support lies in the `Near` tier **and** is explicitly confirmed by the user/caregiver.

### 2.2 Deterministic-Gate Dominance Invariant
`Gemma-4-E2B-it` (`LiteRT-LM` Int4, `2.3B` effective / `5.1B` total PLE) generates strictly schema-locked JSON exercise coaching prescriptions (`mode`, `exercise_id`, `tempo_bpm`, `safety_reminder`). Its output **can never override** a deterministic `LOCK_STANDING` flag from Gates 1–3, **can never emit** diagnostic or medication-titration statements, and **deterministically falls back** to a pre-validated seated upper-limb preset on JSON parse or schema validation failure.

---

## 3. Module 3 — 165 Hz Bare-Finger Micrographia & Tremor DSP

### 3.1 `DisplayMetrics` DPI Calibration & `MotionEvent` Resampling
Because touchscreen hardware reports coordinates in logical/physical pixels $(x_{\text{px}}, y_{\text{px}})$ whose physical pitch varies across panels and zoom modes, NEUROSYNC converts all coordinates into **millimeters** via Android `DisplayMetrics` (`xdpi`, `ydpi`) **before** computing kinematic velocities or pause ratios:

$$\Delta x_{\text{mm}, i} = \frac{25.4 \cdot (x_{\text{px}, i+1} - x_{\text{px}, i})}{\text{xdpi}}, \qquad \Delta y_{\text{mm}, i} = \frac{25.4 \cdot (y_{\text{px}, i+1} - y_{\text{px}, i})}{\text{ydpi}}$$

On iQOO 16's **165 Hz** touch digitizer ($\Delta t \approx 6.06\text{ ms}$ per VSYNC frame), intermediate batched pointer samples are extracted chronologically from `MotionEvent` via `getHistorySize()` (`getHistoricalX/Y/EventTime` followed by `getX/Y/EventTime`) and resampled onto a uniform grid $t_k = k / f_s$ ($f_s = 165\text{ Hz}$) using natural cubic spline interpolation.

### 3.2 Micrographia, Dysfluency & Kinematic Biomarkers
1. **Tangential Velocity & Acceleration (`mm/s`, `mm/s²`):**
   $$v_k = \frac{\sqrt{\Delta x_{\text{mm}, k}^2 + \Delta y_{\text{mm}, k}^2}}{\Delta t}, \qquad a_k = \frac{v_{k+1} - v_k}{\Delta t}$$
2. **Pause Ratio:** Percentage of active-contact samples where $v_k < 2.0\text{ mm/s}$, capturing motor freezing and pen-hesitation stalls during spiral or sentence writing.
3. **Dimensionless Normalized Jerk ($J_{\text{norm}}$):** Following `Teulings et al. (1997, PMID: 9225749)`:
   $$J_{\text{norm}} = \sqrt{\frac{1}{2} \cdot \frac{T^5}{L^2} \int_0^T \left[\left(\frac{d^3 x}{dt^3}\right)^2 + \left(\frac{d^3 y}{dt^3}\right)^2\right] dt}$$
   where $T$ is total stroke duration (s) and $L = \sum_k \sqrt{\Delta x_{\text{mm}, k}^2 + \Delta y_{\text{mm}, k}^2}$ is total path length (mm). Normalized jerk is invariant to spatial scale $L$ and duration $T$ for geometrically/temporally scaled smooth movements, rising sharply in PD bradykinesia and cerebellar dysmetria.
4. **Archimedean Spiral Decrement & Progressive Micrographia Slope ($\beta_{\text{micro}}$):** For an ideal Archimedean spiral $r(\theta) = b\theta$ centered at $(x_0, y_0)$, per-turn radial amplitude $A_m$ (or sentence letter height $h_m$) is regressed against turn/word index $m \in \{1,\dots,M\}$:
   $$A_m = \alpha_0 + \beta_{\text{micro}} \cdot m + \varepsilon_m$$
   A statistically negative slope ($\beta_{\text{micro}} < 0$) quantifies **progressive micrographia** (`Asci et al., 2025, PMID: 40622366`; `Zhu et al., 2025, PMID: 40658696`; `Gardoni et al., 2025, PMID: 40349278`).

### 3.3 Tremor Power Spectral Density (PSD) & SNR (`165 Hz` vs `60 Hz`)
1. **High-Pass Detrending:** Radial velocity $v_r[k]$ (or co-acquired 200 Hz IMU gyroscope magnitude) is high-pass filtered via a 2nd-order Butterworth filter ($f_c = 1.5\text{ Hz}$) to remove voluntary spiral curvature.
2. **Welch PSD Estimation:** Compute Welch's averaged periodogram $P(f)$ using a $2.0\text{ s}$ Hann window ($N_{\text{seg}} = 330$ samples at $165\text{ Hz}$, yielding spectral resolution $\Delta f = 0.5\text{ Hz}$) with $50\%$ overlap.
3. **Peak Frequency & Signal-to-Noise Ratio:**
   $$f_{\text{peak}} = \arg\max_{f \in [3.5, 12.0]\text{ Hz}} P(f), \qquad \text{SNR}_{\text{dB}} = 10 \log_{10} \left( \frac{\int_{f_{\text{peak}}-1}^{f_{\text{peak}}+1} P(f)\,df}{\int_{1.5}^{3.5} P(f)\,df + \int_{12.0}^{20.0} P(f)\,df} \right)$$
   - **PD Resting / Re-emergent Tremor:** Typically $f_{\text{peak}} \in [4.0, 6.0]\text{ Hz}$ with $\text{SNR}_{\text{dB}} \ge 12\text{ dB}$.
   - **Essential Tremor (ET) Kinetic/Postural Tremor:** Typically $f_{\text{peak}} \in [6.0, 10.0]\text{ Hz}$ (`4–12 Hz` broad range, `NetMD, PMID: 29481820`).

![Proof Set 3: 165 Hz vs 60 Hz Nyquist Aliasing & Welch Tremor PSD](../research_proofs/fig12_nyquist_sampling_and_tremor_psd_proof.png)

---

## 4. Module 4 — Seated Camera Bradykinesia & Multi-Mic Voice DSP

### 4.1 Seated Finger-Tapping Kinematics (`MediaPipe Hands`, 21 Landmarks)
*(Strictly quantifies **active voluntary bradykinesia**—never passive-stretch MDS-UPDRS 3.3 rigidity, which requires physical force/torque sensing per `Perera et al., 2019, PMID: 30776378` and `Zhu et al., 2023, PMID: 37341660`.)*

1. **Scale-Invariant Aperture (`Islam et al., 2023, PMID: 37608206`):** Normalize Euclidean 3D/2D distance between Thumb Tip (`Landmark 4`) and Index Tip (`Landmark 8`) by instantaneous palm length (`Landmark 0` Wrist to `Landmark 9` Middle MCP):
   $$D_{\text{norm}}(t) = \frac{\|\mathbf{p}_4(t) - \mathbf{p}_8(t)\|_2}{\|\mathbf{p}_0(t) - \mathbf{p}_9(t)\|_2}$$
2. **Extracted Kinematic Biomarkers (10–15 s window at fixed `60 fps`):**
   - **Tapping Frequency ($f_{\text{tap}}$):** Valid peak-to-valley cycles per second ($\text{Hz}$).
   - **Amplitude Decrement ($\Delta A_{\%}$):** Relative drop from first 3 taps ($\bar{A}_{\text{first 3}}$) to final 3 taps ($\bar{A}_{\text{last 3}}$):
     $$\Delta A_{\%} = \frac{\bar{A}_{\text{first 3}} - \bar{A}_{\text{last 3}}}{\bar{A}_{\text{first 3}}} \times 100\%$$
   - **Inter-Tap Halts & Stalls:** Count and cumulative duration of sub-threshold velocity intervals where $|dD_{\text{norm}}/dt| < \epsilon_{\text{halt}}$ for $>150\text{ ms}$.
   - **Opening vs. Closing Asymmetry:** Ratio of peak opening velocity to peak closing velocity ($v_{\text{open, max}} / |v_{\text{close, max}}|$).

### 4.2 Clean Architectural Separation: Acoustic Vowel `/a/` DSP vs. 5-Language ASR
Module 4 strictly separates **language-agnostic laryngeal/acoustic perturbation biomarkers** (computed deterministically on sustained vowel `/a/` in volatile RAM) from **spoken command recognition** (executed by offline ASR models on short command utterances):

#### Path 4A — Sustained Vowel `/a/` Perturbation DSP (`48 kHz` PCM in Volatile RAM, $d_0 = 30\text{ cm}$)
1. **Voiced Segmentation:** `Silero VAD` (`~2 MB`) trims leading/trailing silence; edge `250 ms` onset/offset transients are discarded to analyze the steady-state phonation plateau.
2. **Calibrated Loudness ($\text{SPL}_{\text{dBFS}}$):** Evaluated at fixed $d_0 = 30\text{ cm}$ mouth-to-mic distance (`LSVT LOUD`, `Ramig et al., 2018, PMID: 30264896`):
   $$\text{SPL}_{\text{dBFS}} = 20 \log_{10}\left(\sqrt{\frac{1}{N}\sum_{n=0}^{N-1} s^2[n]}\right)$$
   with target longitudinal measurement $\text{CV} < 8\%$ at $30\text{ cm}$.
3. **YIN Fundamental Frequency ($F_0$) & Pitch-Period Extraction (`de Cheveigné & Kawahara, 2002, DOI: 10.1121/1.1458024`):**
   Over analysis window size $W$ (e.g., $W = 1{,}024$ samples $\approx 21.3\text{ ms}$ at $48\text{ kHz}$), compute the squared difference function $d_t(\tau)$ and its cumulative mean normalized difference function $d'_t(\tau)$ for lag $\tau \in [\tau_{\min}, \tau_{\max}]$ corresponding to $F_0 \in [60, 400]\text{ Hz}$:
   $$d_t(\tau) = \sum_{j=1}^{W} \left(s[t+j] - s[t+j+\tau]\right)^2, \qquad d'_t(\tau) = \begin{cases} 1, & \tau = 0 \\ \dfrac{d_t(\tau)}{\frac{1}{\tau}\sum_{j=1}^{\tau} d_t(j)}, & \tau > 0 \end{cases}$$
   The fundamental period $\tau^*$ is the smallest lag exceeding an absolute threshold $d'_t(\tau) < \theta_{\text{YIN}}$ ($\theta_{\text{YIN}} = 0.10$) at a local minimum, refined via parabolic interpolation to yield sub-sample glottal cycle periods $T_i = \tau_i^* / f_s$.
4. **Cycle-to-Cycle Vocal Jitter ($\text{Jitter}_{\text{local}}$):**
   $$\text{Jitter}_{\text{local}} (\%) = \frac{\frac{1}{M-1}\sum_{i=1}^{M-1} |T_i - T_{i+1}|}{\frac{1}{M}\sum_{i=1}^{M} T_i} \times 100\%$$
5. **Cycle-to-Cycle Vocal Shimmer ($\text{Shimmer}_{\text{local}}$ & $\text{Shimmer}_{\text{dB}}$):** Using peak-to-trough amplitude $A_i$ within each YIN-delimited glottal period $T_i$:
   $$\text{Shimmer}_{\text{local}} (\%) = \frac{\frac{1}{M-1}\sum_{i=1}^{M-1} |A_i - A_{i+1}|}{\frac{1}{M}\sum_{i=1}^{M} A_i} \times 100\%, \qquad \text{Shimmer}_{\text{dB}} = \frac{1}{M-1}\sum_{i=1}^{M-1} \left|20 \log_{10}\left(\frac{A_{i+1}}{A_i}\right)\right|$$
6. **Harmonics-to-Noise Ratio ($\text{HNR}$ in dB):** Using the normalized autocorrelation peak $r_{\max}(\tau^*)$ at the YIN lag $\tau^*$ over each voiced frame:
   $$\text{HNR (dB)} = 10 \log_{10}\left(\frac{r_{\max}(\tau^*)}{1 - r_{\max}(\tau^*) + \epsilon}\right)$$
   Elevated $\text{Jitter}_{\text{local}}$, elevated $\text{Shimmer}_{\text{local}}$, and reduced $\text{HNR}$ track hypokinetic dysphonia/dysarthria without saving raw PCM audio to disk.

#### Path 4B — 5-Language Offline ASR Command Grammar (EN / HI / KN / TE / TA)
- **Models (`sherpa-onnx` INT8, strictly 1 active language in RAM):** `Moonshine-Base` (`61.5M` params, `~75 MB` INT8, canonical `3.23%` Clean / `8.18%` Other WER per `Jeffries et al., 2024, arXiv:2410.15608`) for English; `IndicConformer` (`~130–190 MB`/lang disk, `~250–350 MB` RSS) for Hindi, Kannada, Telugu, and Tamil.
- **Constrained Grammar:** Hypokinetic dysarthria degrades open-vocabulary transcription; therefore, voice control is restricted to a closed-set finite-state command grammar (`Start Beat`, `Log ON`, `Log OFF`, `Log Dyskinesia`, `Pause`, `Stop`, `Repeat`) gated by `Silero VAD`, with instant **touch-only fallback** (`56–64 dp` buttons) for post-stroke aphasia or severe dysarthria.

---

## 5. Module 5 — Physical Sensor-Topology Split (Mode 5A vs Mode 5B), FOG & Auto-Abort

Module 5 enforces a strict physical separation between **camera-observed stationary balance** and **body-worn ambulatory IMU gait**, because a single phone cannot simultaneously sit on a table filming the patient and ride inside the patient's trouser pocket:

| Mode | Physical Placement | Active Sensors | Primary Algorithmic Output | Auto-Abort / Safety Role |
|---|---|---|---|---|
| **Mode 5A** *(Stationary Propped-Camera Balance)* | Phone propped `1.5–2.0 m` away within arm's reach of wall/table | `CameraX` (`MediaPipe Pose`, `30/60 fps`) + stationary IMU bump check | Trunk tilt $\theta_{\text{trunk}}$, ML/AP shoulder-hip lean, wrist wall-reach velocity | Triggers immediate stop if $\theta_{\text{trunk}} > 12^\circ$ or wrist rapid wall-reach reflex occurs |
| **Mode 5B** *(Body-Worn Gait, FOG & Sway)* | Phone in front trouser pocket, waist pouch, or sternum strap (`TYPE_PROXIMITY` pauses camera) | `200–500 Hz` 6-axis IMU (`SensorManager` FIFO batching) | Moore Freeze Index $\text{FI}(t)$, locomotor power $P_{0.5\text{–}3}$, `CC-PSI` 95% sway ellipse | Triggers immediate stop if $\|\boldsymbol{\omega}\|_2 > 45^\circ/\text{s}$ sustained $>250\text{ ms}$; fires tactile RAS cue on FOG |

### 5.1 Mode 5B — Moore's Freeze Index & Dual-Gate FOG Trigger
Following `Moore et al. (2008, PMID: 17928063)` and `Capecci et al. (2016, PMID: 27567449)`, vertical/resultant acceleration $a_z[n]$ ($f_s = 200\text{ Hz}$) is analyzed in sliding $2.5\text{ s}$ Hann windows ($N = 500$ samples, $0.5\text{ s}$ stride):

$$\text{FI}(t) = \frac{\int_{3.0\text{ Hz}}^{8.0\text{ Hz}} P_{a_z}(f)\,df}{\int_{0.5\text{ Hz}}^{3.0\text{ Hz}} P_{a_z}(f)\,df}$$

- **Dual-Gate FOG Trigger:** A freezing episode is flagged iff **both** conditions hold:
  $$\text{FI}(t) > \tau_{\text{FI}} \quad \text{AND} \quad P_{0.5\text{–}3}(t) = \int_{0.5\text{ Hz}}^{3.0\text{ Hz}} P_{a_z}(f)\,df < \tau_{\text{walk}}$$
  where $\tau_{\text{FI}} \in [2.0, 3.0]$ is individually calibrated during baseline walking (`Moore 2008`: `89%` sens / `~90%` spec; `Capecci 2016`: `87.57%` sens / `94.97%` spec; `Borzì et al., 2023, PMID: 36628783`: `95%+` with CNN). Requiring $P_{0.5\text{–}3} < \tau_{\text{walk}}$ rejects high-frequency walking harmonics and irregular ataxia steps (`Cockx et al., 2023, PMID: 37106388`).

### 5.2 Mode 5A & 5B — Wobble / Wall-Reach Auto-Abort & `CC-PSI` Sway
1. **Postural Sway (`CC-PSI`, `Ozinga et al., 2017, PMID: 28527232`):** In Mode 5B, peak-to-peak mediolateral ($a_{\text{ML}}$), anteroposterior ($a_{\text{AP}}$), and rotational gyroscope sway + $95\%$ confidence sway ellipse area $\text{Area}_{95} = \pi \chi^2_{2, 0.95}\sqrt{\lambda_1 \lambda_2}$ (from covariance eigenvalues $\lambda_1, \lambda_2$ of horizontal acceleration) quantify balance impairment.
2. **Real-Time Auto-Abort Conditions:**
   - **Mode 5A (`MediaPipe Pose`):** Compute trunk angle from shoulder midpoint $\mathbf{p}_{\text{sh}}$ and hip midpoint $\mathbf{p}_{\text{hip}}$:
     $$\theta_{\text{trunk}}(t) = \arccos\left(\frac{(\mathbf{p}_{\text{sh}}(t) - \mathbf{p}_{\text{hip}}(t)) \cdot \hat{\mathbf{u}}_{\text{vert}}}{\|\mathbf{p}_{\text{sh}}(t) - \mathbf{p}_{\text{hip}}(t)\|_2}\right) > 12^\circ$$
     OR lateral wrist velocity $\|\dot{\mathbf{p}}_{w, L/R}(t)\|_2$ exceeding the wall-reach reflex threshold toward the support boundary.
   - **Mode 5B (`200 Hz` IMU):** Resultant trunk angular velocity $\|\boldsymbol{\omega}(t)\|_2 = \sqrt{\omega_x^2 + \omega_y^2 + \omega_z^2} > 45^\circ/\text{s}$ sustained continuously for $>250\text{ ms}$.
   - **Action:** Immediate calm voice + haptic stop cue, stability event logged to `SQLCipher`, and standing mode locked to seated recovery.

![Proof Sets 1 & 5: WSOLA COLA, Lag Search & Moore Freeze Index](../research_proofs/fig13_wsola_and_freeze_index_dsp_proof.png)

---

## 6. Module 6 — Cognitive Staircase, Rome IV/Bristol, Sleep Actigraphy & NavIC

### 6.1 Adaptive Cognitive Training Control (`Leung et al., 2015, PMID: 26519540`)
Targeting the three empirically responsive cognitive domains—Working Memory ($g = 0.74$), Processing Speed ($g = 0.31$), and Executive Function ($g = 0.30$)—NEUROSYNC drives task difficulty level $L_k \in \{1, \dots, 12\}$ via a **2-up-1-down weighted adaptive staircase** targeting $\approx 70.7\text{–}80\%$ accuracy while logging motor-adjusted timing:
- **Difficulty Update:** Increment $L_{k+1} = \min(L_{\max}, L_k + 1)$ after $2$ consecutive correct responses within the response deadline; decrement $L_{k+1} = \max(1, L_k - 1)$ after $1$ error or timeout.
- **Cognitive Biomarkers:** Track median Reaction Time ($\text{RT}_{\text{med}}$), Intra-Individual Variability ($\text{IIV}_{\text{SD}}$ and $\text{CV}_{\text{RT}} = \sigma_{\text{RT}} / \mu_{\text{RT}}$), span capacity ($d_{\text{span}}$), and motor-corrected Executive Switch Cost ($\Delta \text{RT}_{\text{switch}} = \text{RT}_{\text{switch}} - \text{RT}_{\text{repeat}}$), removing baseline finger-tap bradykinesia delay from pure cognitive slowing.

### 6.2 Structured 1-Tap Rome IV & Bristol Stool Scoring (`PMID: 36470230`, `28805584`)
- **Bristol Stool Form Scale (BSFS) 1-Tap Log:** Maps visual selection $b_t \in \{1,\dots,7\}$ (`Types 1–2` = slow-transit hard stool indicator $I_{\text{hard}, t} = \mathbb{I}[b_t \le 2]$).
- **Rolling Rome IV Functional Constipation Index:** Evaluates 6 structured binary criteria over a rolling 28-day window (straining $>25\%$, lumpy/hard BSFS 1–2 $>25\%$, incomplete evacuation $>25\%$, anorectal obstruction $>25\%$, manual maneuvers $>25\%$, $<3$ spontaneous bowel movements/week):
  $$C_{\text{Rome4}}(W_{28}) = \sum_{j=1}^{6} \mathbb{I}[\text{criterion}_j \text{ met}], \qquad \text{BurdenFlag} = \mathbb{I}[C_{\text{Rome4}} \ge 2]$$
  Used strictly for clinician-shared GI/autonomic trend summaries (`Yao et al., 2023, PMID: 36470230`; `Stocchi & Torti, 2017, PMID: 28805584`; `Quigley, 2023, PMID: 37579786`), never as a diagnostic output.

### 6.3 Health Connect `>=7-Night` Rolling Sleep Actigraphy (`PMID: 42425997`)
Following `Mijnsbergen et al. (2026, PMID: 42425997)` (70-study meta-analysis proving single-night actigraphy is unreliable and requiring $\ge 7$ consecutive nights), NEUROSYNC computes rolling metrics only when $N_{\text{nights}} \ge 7$ within a 10-day window:
- **Total Sleep Time ($\text{TST}$):** Sum of epochs classified asleep between sleep onset and final wake.
- **Wake After Sleep Onset ($\text{WASO}$):** Total awake minutes inside the sleep period.
- **Sleep Efficiency ($\text{SE}$):** $\text{SE} = \frac{\text{TST}}{\text{Time in Bed (TIB)}} \times 100\%$.
- **Nocturnal Turn-Velocity Proxy:** Peak angular velocity of nocturnal axial turns when paired wearable/Health Connect epoch accelerometry is available (matching `SMD = -1.19` sensitivity in PD).

### 6.4 Optional NavIC L1/L5 Outdoor Gait Calibration & GNSS Quality Gating
Enabled **only** during user-initiated outdoor walk sessions (`GnssStatus.CONSTELLATION_IRNSS`, `developer.android.com`):
- **Quality Gate:** Accept epoch position/Doppler speed $v_{\text{GNSS}}$ iff `HDOP <= 2.0`, satellite count $N_{\text{sat}} \ge 4$ with $\text{C/N}_0 \ge 28\text{ dB-Hz}$ (prioritizing L5 multipath-resistant signals where available), and $|v_{\text{GNSS}}(t) - v_{\text{GNSS}}(t-1)| < 1.5\text{ m/s}^2 \cdot \Delta t$.
- **IMU Cross-Calibration:** Calibrates personal stride-length factor $k_{\text{stride}} = \frac{\bar{v}_{\text{GNSS}}}{\text{SPM}_{\text{user}} / 60}$ during steady straight-line outdoor segments ($\ge 20\text{ m}$), improving indoor Mode 5B distance estimates without continuous RF draw.

---

## 7. Optional Feature — Rear-Camera Contact PPG (`ID 0` + LED Flash)

Because Android's `BiometricPrompt` TEE blocks raw frames from the 3D Ultrasonic Fingerprint sensor, optional cardiovascular tracking uses **Fingertip-over-Rear-Camera (`ID 0`) + LED Flash** (`Yan et al., 2017, PMID: 28288955`; `De Ridder et al., 2018, PMID: 31758768`; `Comfort et al., 2026, DOI: 10.1007/s00406-026-02239-5`):
1. **ROI Signal Extraction:** Spatial average of Red ($R[n]$) and Green ($G[n]$) channels over the central $50\%$ frame ROI at locked $f_s \in \{30, 60\}\text{ fps}$ with fixed AE/AWB lock.
2. **Zero-Phase 4th-Order Butterworth Bandpass (`0.5–4.0 Hz`):** Forward-backward second-order-section filtering (`sosfiltfilt`, effective 8th-order magnitude roll-off) isolates the `30–240 BPM` pulsatile AC component while attenuating `<0.3 Hz` respiratory baseline wander and `>8 Hz` hand-tremor noise.
3. **Motion & Lift Artifact Rejection:** Discard 5-second windows if concurrent `200 Hz` IMU acceleration variance exceeds $\tau_{\text{still}}$ or if mean Red channel intensity falls below finger-contact saturation threshold ($\bar{R} < \tau_{\text{contact}}$).
4. **Resting HR & HRV (RMSSD):** Systolic peaks are refined via 3-point parabolic interpolation to obtain inter-beat intervals $\text{IBI}_k$ (ms), rejecting ectopic/artifact intervals outside $[300, 1500]\text{ ms}$ or deviating $>20\%$ from local median:
   $$\text{HR}_{\text{BPM}} = \frac{60{,}000}{\text{median}(\text{IBI}_k)}, \qquad \text{RMSSD (ms)} = \sqrt{\frac{1}{K-1}\sum_{k=1}^{K-1} (\text{IBI}_{k+1} - \text{IBI}_k)^2}$$

![Proof Sets 4 & 6: Acoustic SPL Distance Sensitivity & Contact PPG Butterworth Filter](../research_proofs/fig15_acoustic_spl_distance_and_ppg_filter_proof.png)

---

## 8. Cross-Condition Kinematic & Safety Differentiators

To support all 5 target neurological conditions safely without misclassifying non-PD waveforms, NEUROSYNC applies cohort-specific DSP rules and safety interlocks:

| Condition | Distinguishing Kinematic / Acoustic Signature | Algorithmic Adaptation & False-Trigger Mitigation | Mandatory Safety Guardrail |
|---|---|---|---|
| **Parkinson's Disease (PD)** | `4–6 Hz` resting/re-emergent tremor ($\text{SNR} \ge 12\text{ dB}$), $\beta_{\text{micro}} < 0$, $\Delta A_{\%} > 0$ (sequence effect), $\text{FI} > \tau_{\text{FI}}$ with collapsed $P_{0.5\text{–}3}$ | Dual-gate Moore FI (`FI > tau_FI && P_walk < tau_walk`); `ON`/`OFF`/`DYSKINESIA` state stratification | H&Y IV–V or recurrent unexplained fallers locked to seated-only |
| **Essential Tremor (ET)** | `6–10 Hz` kinetic/postural tremor (`4–12 Hz` range, `NetMD, PMID: 29481820`), dominant single spiral tremor axis, absent progressive $\beta_{\text{micro}}$ decay | Principal-axis PCA orientation extraction on spiral velocity residuals; Mod 1 RAS marked Not Indicated for gait | Seated/guarded Mod 2 upper-limb reach; orthostatic screen vs OT (`Calvo 2021, PMID: 34809610`) |
| **Cerebellar Ataxia** | Markedly elevated $J_{\text{norm}}$ dysmetria, spiral target overshoot, wide stride-time $\text{CV}_{\text{step}}$, scanning dysarthria | **Irregular-Cadence False-FOG Mitigation:** Ataxic stumbling raises $3\text{–}8\text{ Hz}$ energy; require *simultaneous* $P_{0.5\text{–}3} < \tau_{\text{walk}}$ collapse AND cadence regularity drop before labeling FOG | Seated-only / strict wall-adjacent Mod 5A; high wobble sensitivity |
| **Post-Stroke Rehab** | Hemiparetic gait asymmetry, circumduction, unilateral fine-motor lag (`Sun et al., 2024, PMID: 40039724`) | **Unilateral Calibration:** Normalize affected-side $D_{\text{norm}}$, $f_{\text{tap}}$, and $J_{\text{norm}}$ against patient's own non-paretic baseline; **Aphasia Voice Fallback:** 1-tap `56–64 dp` buttons replace mandatory spoken commands | Support-gated Mod 2/5 with unilateral stability bias check |
| **Atypical Parkinsonism (PSP / MSA / CBS)** | Early postural instability/backward retropulsion (PSP), severe dysarthria/stridor & orthostatic drop (MSA), asymmetric apraxia (CBS) | Clinician-differentiated longitudinal tracking; exclude from unsupervised standing FOG walking trials | **Mandatory Seated-Only Default:** Eye-level UI (PSP vertical gaze palsy / retrocollis) + pre-standing MSA orthostatic dizziness gate; Mode 5A standing contraindicated |

---

## References

1. Asci F, Falletti M, Zampogna A, et al. (2025). Pen-and-paper and digital CNN handwriting analysis in Parkinson's disease. *Movement Disorders Clinical Practice*, 12(12):2187–2196. [PMID: 40622366 | PMCID: PMC12715321]
2. Borzì L, Mazzetta I, Zampogna A, et al. (2023). Real-time detection of freezing of gait in Parkinson's disease using multi-head convolutional neural networks and a single inertial sensor. *Artificial Intelligence in Medicine*, 135:102459. [PMID: 36628783 | DOI: 10.1016/j.artmed.2022.102459]
3. Calvo S, Ferrara JM (2021). Diagnosis of orthostatic tremor using smartphone accelerometry. *BMC Neurology*, 21:444. [PMID: 34809610]
4. Capecci M, Pepa L, Verdini F, Ceravolo MG (2016). A smartphone-based architecture to detect and quantify freezing of gait in Parkinson's disease. *Gait & Posture*, 50:28–33. [PMID: 27567449 | DOI: 10.1016/j.gaitpost.2016.08.018]
5. Catalogna M, Saporta N, Tamir T, et al. (2026). Neural correlates of Parkinson's improvements after combined digital-levodopa therapy: a pilot study. *Brain Communications*, 8(3):fcag148. [PMID: 42169775 | PMCID: PMC13188156 | DOI: 10.1093/braincomms/fcag148]
6. Cochen De Cock V, Dotov D, Damm L, et al. (2021). BeatWalk: Personalized music-based gait rehabilitation in Parkinson's disease. *Frontiers in Psychology*, 12:655121. [PMID: 33981279 | PMCID: PMC8109247]
7. Cockx H, Nonnekes J, Bloem BR, et al. (2023). Dealing with the heterogeneous presentations of freezing of gait: how reliable are the freezing index and heart rate for freezing detection? *Journal of NeuroEngineering and Rehabilitation*, 20:53. [PMID: 37106388 | DOI: 10.1186/s12984-023-01175-y]
8. Comfort LD, Müller M, Seifritz E, Olbrich S (2026). Validation of smartphone-based heart rate variability measurement against ECG in patients with depression. *European Archives of Psychiatry and Clinical Neuroscience*, 276(5):2585–2599. [DOI: 10.1007/s00406-026-02239-5]
9. de Cheveigné A, Kawahara H (2002). YIN, a fundamental frequency estimator for speech and music. *Journal of the Acoustical Society of America*, 111(4):1917–1930. [DOI: 10.1121/1.1458024]
10. De Ridder B, Van Rompaey B, Kampen JK, Haine S, Dilles T (2018). Smartphone apps using photoplethysmography for heart rate monitoring: Meta-analysis. *JMIR Cardio*, 2(1):e4. [PMID: 31758768]
11. Gardoni A, et al. (2025). Smartphone tap, swipe, and slide dexterity and digital writing in Parkinson's disease. *Journal of Neurology*. [PMID: 40349278]
12. Ghai S, Ghai I, Schmitz G, Effenberg AO (2018). Effect of rhythmic auditory cueing on parkinsonian gait: A systematic review and meta-analysis. *Scientific Reports*, 8:506. [PMID: 29323122 | PMCID: PMC5764963]
13. Goldman JG, Volpe D, Ellis TD, et al. (2024). Multidisciplinary rehabilitation in Parkinson's disease. *Journal of Parkinson's Disease*, 14(1):135–166. [PMID: 38277303 | PMCID: PMC10836578]
14. Haptic Cueing Meta-Analysis (2025). Effectiveness of haptic cues on gait in people with Parkinson's disease – A systematic review and meta-analysis. *Gait & Posture*. [PMID: 40850056]
15. Islam MS, Rahman W, Abdelkader A, et al. (2023). Using AI to measure Parkinson's disease severity at home. *npj Digital Medicine*, 6:156. [PMID: 37608206 | PMCID: PMC10444879 | DOI: 10.1038/s41746-023-00905-9]
16. Jeffries N, King E, Kudlur M, Nicholson G, Wang J, Warden P (2024). Moonshine: Speech recognition for live transcription and voice commands. *arXiv preprint*. [arXiv:2410.15608 | URL: https://arxiv.org/abs/2410.15608]
17. Leung IHK, Walton CC, Hallock H, Lewis SJG, Valenzuela M, Lampit A (2015). Cognitive training in Parkinson disease: A systematic review and meta-analysis. *Neurology*, 85(21):1843–1851. [PMID: 26519540 | DOI: 10.1212/WNL.0000000000002145]
18. Mijnsbergen MD, van Tilborg PJ, Kerckhaert L, et al. (2026). Monitoring nocturnal movement and sleep in Parkinson's disease: a systematic review of movement sensors. *npj Parkinson's Disease*, 12(1):268. [PMID: 42425997 | PMCID: PMC13724711 | DOI: 10.1038/s41531-026-01431-7]
19. Moore ST, MacDougall HG, Ondo WG (2008). Ambulatory monitoring of freezing of gait in Parkinson's disease. *Journal of Neuroscience Methods*, 167(2):340–348. [PMID: 17928063]
20. NetMD Study Group (2018). Essential tremor quantification based on the combined use of a smartphone and a smartwatch: The NetMD study. *Journal of Neuroscience Methods*. [PMID: 29481820]
21. Nuic D, et al. (2024). Home exergaming in Parkinson's disease. *European Journal of Neurology*, 31(1):e16055. [PMID: 37691341 | PMCID: PMC11236010]
22. Ozinga SJ, Koop MM, Linder SM, Machado AG, Dey T, Alberts JL (2017). Three-dimensional evaluation of postural stability in Parkinson's disease with mobile technology. *NeuroRehabilitation*, 41(1):211–218. [PMID: 28527232 | PMCID: PMC13488994 | DOI: 10.3233/NRE-171473]
23. Perera T, et al. (2019). Motorized MCP joint rigidity transducer versus MDS-UPDRS. *Journal of Neuroscience Methods*, 317:113–120. [PMID: 30776378]
24. Porciuncula F, et al. (2025). Amplifying walking activity in Parkinson's disease through autonomous music-based rhythmic auditory stimulation: randomized controlled trial. *npj Parkinson's Disease*, 11(1):100. [PMID: 40301366 | PMCID: PMC12041193]
25. Quigley EMM (2023). Constipation in Parkinson's disease. *Seminars in Neurology*, 43(4):560–569. [PMID: 37579786 | DOI: 10.1055/s-0043-1771457]
26. Ramig L, Halpern A, Spielman J, Fox C, Freeman K (2018). Speech treatment in Parkinson's disease: Randomized controlled trial (LSVT LOUD vs ARTIC vs Untreated). *Movement Disorders*, 33(11):1777–1791. [PMID: 30264896]
27. Stocchi F, Torti M (2017). Constipation in Parkinson's disease. *International Review of Neurobiology*, 134:811–826. [PMID: 28805584 | DOI: 10.1016/bs.irn.2017.06.003]
28. Sun J, Jia T, Lim K, Mo L, Ji L, Li C (2024). Unsupervised gait assessments of stroke patients using a smartphone and machine learning. *Annual International Conference of the IEEE EMBC*. [PMID: 40039724]
29. Tactile Cueing Crossover Trial (2023). Good vibrations: tactile cueing for freezing of gait in Parkinson's disease. *Journal of Neurology*. [PMID: 36944760]
30. Teulings HL, Contreras-Vidal JL, Stelmach GE, Adler CH (1997). Parkinsonism reduces coordination of fingers, wrist, and arm in fine motor control. *Experimental Neurology*, 146(1):159–170. [PMID: 9225749 | DOI: 10.1006/exnr.1997.6507]
31. Verhelst W, Roelands M (1993). An overlap-add technique based on waveform similarity (WSOLA) for high quality time-scale modification of speech. *Proceedings of IEEE ICASSP*, 2:554–557. [DOI: 10.1109/ICASSP.1993.319366]
32. Yan BP, Chan CK, Li CK, et al. (2017). Resting and postexercise heart rate detection from fingertip and facial photoplethysmography using a smartphone camera: A validation study. *JMIR mHealth and uHealth*, 5(3):e33. [PMID: 28288955 | PMCID: PMC5368348]
33. Yang L, Kang B, Huang Z, Zhao Z, Xu X, Feng J, Zhao H (2024). Depth Anything V2. *NeurIPS 2024 / arXiv preprint*. [arXiv:2406.09414 | URL: https://arxiv.org/abs/2406.09414]
34. Yao L, Liang W, Chen J, Wang Q, Huang X (2023). Constipation in Parkinson's disease: A systematic review and meta-analysis. *European Neurology*, 86(1):34–44. [PMID: 36470230 | DOI: 10.1159/000527513]
35. Zhu Z, Wu E, Leng P, Sun J, Ma M, Pan Z (2025). Bare-finger 60 Hz smartphone spiral and wave drawing with 1D-CNN + BiGRU in early Parkinson's disease. *PLoS One*, 20(7):e0327733. [PMID: 40658696 | PMCID: PMC12258557]
36. Zhu X, Shi W, Ling Y, et al. (2023). Contactless machine-learning video rigidity inference via MDS-UPDRS III kinematics. *Chinese Medical Journal (Engl.)*, 136(18):2254–2256. [PMID: 37341660 | PMCID: PMC10508411 | DOI: 10.1097/CM9.0000000000002668]
37. Android Developers (2026). `GnssStatus.CONSTELLATION_IRNSS` (NavIC), `PowerManager.getThermalHeadroom`, and `ApplicationExitInfo.REASON_MEMORY_LIMITER`. [URL: https://developer.android.com/about/versions/17/behavior-changes-17]
