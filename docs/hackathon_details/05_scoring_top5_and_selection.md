# iQOO Builders Cup 2026: 36-Problem Scoring Matrix, Rejection Gate, Top 5 Deep-Dives, and Final #1 Winner Selection

**Document Owner:** `problem-discoverer` (iQOO Builders Cup 2026 Swarm)  
**Reference Date:** December 14, 2026  
**Cross-Dossier Provenance:** Synthesizes verified hardware/Android 17/OriginOS 7/`HackTracker` boundaries from [`01_hardware_sensors_stack.md`](./01_hardware_sensors_stack.md), verified on-device model benchmarks from [`02_models_and_runtimes.md`](./02_models_and_runtimes.md), iQOO Oct 2026 & global hackathon competitive intelligence from [`03_competitive_intel.md`](./03_competitive_intel.md), and the 36 evidence-backed candidate problems from [`04_tracks_and_problems.md`](./04_tracks_and_problems.md).

---

## Evaluation Context: Official iQOO Builders Cup 2026 Constraints

Per the verified [iQOO Builders Cup Official Terms (Dec 10, 2026)](https://iqoobuilderscup.reskilll.com/terms/) documented in `01` and `03`:
- **Format:** Online Prototype Round (Dec 16–20, 2026) → Top 15 Finalists build on loaned **iQOO 16** units during a **30-hour offline Grand Finale in Bengaluru (Dec 26–27, 2026)**.
- **Final 100-Point Judging Rubric:** **60/100 points** directly measure live on-device phone execution: Working solution on iQOO 16 (`30`), AI & phone utilization (`20`), and **`HackTracker` telemetry** (`10`: battery, temperature, memory, CPU/GPU load, phone capabilities used, AI agent steps; rooting = immediate disqualification), alongside Innovation & track fit (`15`), Business viability (`15`), and Pitch (`10`).
- **Critical Hardware & OS Guardrails Verified on iQOO 16 (`SM8975`):**
  - **Available:** `SM8975` Hexagon NPU (+35% NPU perf, Element Accelerator, Micro Tile Inferencing), Adreno 850 GPU (`18 MB` HPM, OpenCL 3.0 / Vulkan 1.4), Oryon CPU (`5.01 GHz`), `12/16 GB` LPDDR5X Ultra Pro, `256/512 GB` UFS 4.1 (`1 TB` China), `6.85"` 2K 165Hz LTPO AMOLED, **50 MP Main (`OV50Q`, CIPA 5.5 OIS)** + 50 MP UW + 50 MP 3x Periscope (`IMX882`) + 32 MP Front, **Color Temperature Sensor**, **Ambient Light Sensor**, **X+Z Dual-Axis Linear Motor**, **Multi-Mic Array**, **3D Ultrasonic Fingerprint (`BiometricPrompt`)**, **NFC**, **Bluetooth 6.0**, **Wi-Fi 7**, **NavIC L1/L5**, **~8,100–8,400 mAh** regional Si/C battery, **Android 17 (API 37)** + **OriginOS 7**.
  - **Absent / Restricted:** **No Barometer (`TYPE_PRESSURE`)**, **No UWB**, **No physical ToF/LiDAR**, **No Hi-Fi DAC**; OriginOS 7 routinely blocks third-party Camera2 raw access to auxiliary lens IDs (design defensively around main rear camera `ID 0` + front camera `ID 1`) and aggressively kills screen-off background jobs; Android 17 deprecates NNAPI and mandates `<uses-feature android:name="android.hardware.npu"/>` + `ACCESS_LOCAL_NETWORK` + Foreground Service `WIU` enforcement; `LiteRT` public NPU modules currently top out at `v81`/`SM8850`, making an **Adreno 850 OpenCL/Vulkan fallback** mandatory for Dec 26 Day-0 survival!

---

## Section 1: 100-Point Scoring Matrix for ALL 36 Candidate Problems

### Weighted Criteria Key (Sum = 100 Points, Zero Inflation Enforced)
| Code | Criterion | Weight | Strict Scoring Calibration |
| :--- | :--- | :---: | :--- |
| **Sev** | Importance / Severity | **15** | Life-safety / critical livelihood / irreversible loss (`13–15`); major recurring cost/exclusion (`10–12`); convenience/moderate (`≤9`). |
| **Pop** | Underserved Population | **10** | Millions excluded from existing solutions due to cost, disability, literacy, or dead zones (`8–10`); smaller/semi-served (`≤7`). |
| **Inn** | Genuine Innovation *(incl. Non-Overlap)* | **15** | Zero overlap with Oct 2026 iQOO winners & novel cross-modal architecture (`13–15`); partial/adjacent overlap penalized `-2 to -4` (`9–12`); direct clone penalized `-5 to -7` (`≤8`). |
| **Mob** | Smartphone Necessity | **15** | Uniquely exploits 2+ physical iQOO 16 subsystems impossible on desktop/cloud alone (`12–15`); simple camera/text wrapper (`≤9`). |
| **AI** | On-Device AI Suitability | **15** | Fits comfortably inside 12 GB RAM with verified NPU/GPU/CPU models (`02`), real offline necessity, deterministic safety bounds (`12–15`). |
| **Feas** | 30h Hackathon Feasibility | **10** | Buildable + reliably demoable on loaned iQOO 16 in 30 hours without clinical trials or unobtainable training data (`8–10`). |
| **Imp** | Measurable Impact | **10** | Clear, quantifiable time/money/error reduction testable in prototype (`8–10`). |
| **Demo** | Stage Demo Quality | **5** | Unforgettable, instantaneous live physical Bengaluru stage proof in airplane mode (`4–5`). |
| **Sust** | Long-Term Sustainability | **5** | Clear B2G/B2B/CSR/freemium economic path without violating privacy (`4–5`). |

### Complete 36-Problem Scored Matrix

*(Penalties for overlap against Oct 2026 iQOO Hackathon winners/finalists — **The Alchemist**, **ZXRO 77/Mira.ai**, **Tokito**, **SKAY/RIFT**, **Chanakya/Origo**, **Maynards/MeshAI**, **SecondSense**, **Anchor**, **Kavach**, **RightPosture**, **Jugaad Agent**, **Saathi**, **Hush**, **Nazar**, **EdgePPG**, **PhoneOS AI** — are baked strictly into `Inn` and documented explicitly.)*

| ID | Track | Target Niche (Abbrev.) | Sev (15) | Pop (10) | Inn (15) | Mob (15) | AI (15) | Feas (10) | Imp (10) | Demo (5) | Sust (5) | **Total (100)** | iQOO Oct 2026 Non-Overlap Check | Concise Scoring Evidence & Rationale |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- | :--- |
| **EDU-02** | Education | Blind secondary STEM students (diagram/circuit spatial-haptic) | 13 | 9 | 14 | 15 | 13 | 9 | 9 | 5 | 4 | **91** | **PASS (Zero direct overlap):** Distinct from *SecondSense* (walking obstacle cane) & *Chanakya* (ALS eye-gaze); complements *AccessLens* (room memory) without colliding. | Uses Camera + 165Hz Touch `MotionEvent` + X/Z linear haptics + stereo audio + `PP-OCRv5`/`Gemma-4-E2B`; zero CDSCO risk; electric airplane-mode blindfolded judge demo! |
| **EDU-04** | Education | Tier-3 ITI Welding & Electrical trainees (cold-IMU + post-weld macro) | 12 | 9 | 14 | 14 | 13 | 8 | 9 | 5 | 5 | **89** | **PASS (Zero direct overlap):** Distinct from *Tokito* (PCB SMD AR) & *Assemblix* (3D assembly). | Combines 200+ Hz IMU cold-pass torch coaching + 50 MP OIS macro cooled-bead `YOLO26n`/`Adapt-WeldNet` + unpowered wiring check; huge ~15K-ITI India TAM. |
| **FIN-04** | FinTech | DAY-NRLM SHG bookkeepers & *Bank Sakhis* (register auditor) | 13 | 9 | 14 | 12 | 13 | 9 | 9 | 4 | 5 | **88** | **PASS (Zero direct overlap):** No Oct 2026 SHG/microfinance ledger auditor; distinct from *Chakravyuh*/*Kavach*. | `PP-OCRv5` Devanagari/Indic + deterministic reducing-balance math verifier + `Piper` voice audit + KeyStore/SQLCipher; zero hallucinated math; massive NRLM DPI fit. |
| **OPEN-05** | Open Innov. | JJM *Jal Sakhis* colorimetric FTK water-quality reader | 13 | 9 | 14 | 14 | 12 | 8 | 9 | 4 | 4 | **87** | **PASS (Zero direct overlap):** No Oct 2026 WASH/colorimetric reader. | Exploits verified **Color Temperature Sensor** + 50 MP camera + calibration card + `YOLO26n` + `PP-OCRv5` expiry OCR + NavIC; zero CDSCO SaMD barrier; physical test-strip stage demo. |
| **FIN-01** | FinTech | *Kirana* & street-vendor ₹0 soundbox + voice *udhaar* + screen check | 12 | 10 | 11 | 13 | 14 | 9 | 9 | 5 | 4 | **87** | **PARTIAL OVERLAP (-2 Inn):** Merchant checkout fraud is adjacent to *Kavach*/*Nazar* (consumer scam calls/QR), though voice *udhaar* + bank-SMS readout is distinct. | Massive 3+ Cr *kirana* TAM; replaces ₹99–₹125/mo Soundbox via local SMS/NotificationListener + `IndicConformer` + `Piper`; strictly advisory (zero bank control). |
| **PROD-02** | Productivity | Tier-2/3 civil sub-contractors (rebar/crack & offline MB) | 12 | 8 | 11 | 13 | 13 | 8 | 9 | 4 | 5 | **83** | **PARTIAL OVERLAP (-2 Inn):** Adjacent to *ZXRO 77* (physical inspection camera verification); distinct in civil rebar/depth/MB. | Uses `YOLO26n` + `Depth-Anything-V2-Small` + fiducial card + `IndicConformer` PDF MB; **must omit Barometer** (use IMU step/voice floor tag). |
| **LIVE-03** | Smart Living | Smallholder horticulture farm-gate crate ripeness/spoilage grader | 13 | 10 | 12 | 12 | 13 | 8 | 8 | 4 | 3 | **83** | **PASS (Zero direct overlap):** Distinct from *The Alchemist*/*ZXRO 77*; complements *Plantix* gap. | High MoFPI/NABCONS post-harvest loss evidence (54 crops); `YOLO26n`/`MobileNetV4` (`<2 ms`) + cached weather shelf-life; moderate cultivar variance risk. |
| **EDU-03** | Smart Education | Deaf rural adolescents bidirectional ISL-to-STEM classroom tutor | 13 | 8 | 12 | 13 | 12 | 7 | 8 | 5 | 4 | **82** | **PASS (Zero direct overlap):** Distinct from *Chanakya* (ALS eye-gaze) & *The Alchemist* (autistic speech); echoes *KawanIsyarat* (Indonesia). | 32 MP front cam + `MediaPipe Hands/Pose` (>100 FPS) + `IndicConformer` caption + `Gemma-4-E2B` sequential load/unload; regional ISL dialect scarcity caps 30h Feas (`7`). |
| **PROD-01** | Productivity | Rural Anganwadi & ASHA offline register-to-Poshan bridge | 12 | 9 | 11 | 11 | 13 | 8 | 9 | 4 | 4 | **81** | **PASS (Zero direct overlap):** Distinct from *Saathi* (PCOS) & OpenEnv *ASHA Sahayak* (clinical IMNCI triage). | Strong `PubMed 33287800` evidence; `PP-OCRv5` + `IndicConformer` + `Qwen3-1.7B` local deduplication; demo less visually gripping than sensor/haptic apps. |
| **HLTH-05** | HealthTech | Rural PHC diabetic foot ulcer (DFU) metric $\text{cm}^2$ tracker | 14 | 8 | 12 | 12 | 12 | 7 | 8 | 4 | 4 | **81** | **PASS (Zero direct overlap):** No Oct 2026 wound/DFU tracker. | `SAM 2` decoder (`1.94 ms`) + 2 cm paper scale sticker measures $\text{cm}^2$ healing curves cleanly; Class B/C CDSCO & clinic validation keep Feas at `7`. |
| **PROD-05** | Productivity | NALSA PLV / Tele-Law vernacular stamp-paper & notice triage | 12 | 9 | 12 | 10 | 13 | 8 | 8 | 4 | 4 | **80** | **PASS (Zero direct overlap):** No Oct 2026 legal-aid document parser. | Strong privacy moat (`Qwen2.5-VL-3B` / `PP-OCRv5` + `Qwen3-4B`); lower `Mob` (`10`) since tablet/laptop could run similar OCR, and faint stamp watermarks challenge OCR. |
| **FIN-03** | FinTech | Informal migrant construction piece-rate wage & overtime audit | 13 | 10 | 12 | 11 | 11 | 8 | 8 | 3 | 4 | **80** | **PASS (Zero direct overlap):** Distinct from *Anchor* (platform anti-spoof); worker-owned ledger. | Strong ILO wage-theft evidence + NavIC + `IndicConformer` SHA-256 PDF; light AI necessity (`11`) and weaker live stage demo (`3`) / B2C monetization (`4`). |
| **HLTH-01** | HealthTech | ASHA rural COPD/chronic cough acoustic pre-screener | 14 | 9 | 11 | 12 | 11 | 6 | 8 | 4 | 4 | **79** | **MINOR OVERLAP (-1 Inn):** Acoustic respiratory check slightly adjacent to *Nila* (baby cry) & *Swaasa* cloud benchmark. | Strong `SHVASAN` (`PubMed 42494647`) + biomass COPD (`92.9%` women) evidence; noisy courtyard specificity + CDSCO Class B/C validation cap Feas (`6`). |
| **LIVE-02** | Smart Living | Solo urban senior non-wearable IMU + acoustic + routine guard | 14 | 8 | 11 | 13 | 12 | 7 | 8 | 3 | 4 | **80** | **MINOR OVERLAP (-2 Inn):** Bedside acoustic distress echoes *Nila* (baby monitor) + *Chanakya* elder themes. | High severity; `<1 MB` 1D-CNN + `YAMNet` zero-upload; **OriginOS 7 aggressive background killing** + FGS battery drag risk `HackTracker` penalty (`Feas 7`). |
| **HLTH-02** | HealthTech | ASHA/ANM calibrated conjunctival maternal anemia triage aid | 14 | 9 | 11 | 12 | 11 | 6 | 8 | 4 | 4 | **79** | **PASS (Zero direct overlap):** No Oct 2026 anemia camera tool. | Strong `PMC11090339` evidence + color-temp sensor + calibration card; skin-tone/sunlight calibration + CDSCO Class B/C limits Feas (`6`). |
| **FIN-02** | FinTech | Senior "Digital Arrest" & sideloaded APK safety coach | 15 | 9 | 8 | 13 | 12 | 7 | 8 | 4 | 3 | **79** | **HIGH OVERLAP (-5 Inn):** Directly overlaps *Kavach* (BLR #3 Students) & *Nazar* (Chennai #2 Pros) on-device scam call/SMS guard! | Massive MHA 2025 evidence (`₹4,005.12 Cr` across `1,03,488` senior complaints); even with *Genie*/*Chakravyuh* APK + Guardian twist, podium overlap severely caps `Inn`. |
| **EDU-05** | Smart Education | Tier-3 primary teacher oral-reading fluency & handwriting screener | 11 | 8 | 11 | 11 | 13 | 8 | 8 | 4 | 4 | **78** | **PASS (Zero direct overlap):** Distinct from *The Alchemist* (autism articulation). | `PP-OCRv5` textbook aligner + `IndicConformer` ORF scorer + handwriting layout check; non-clinical educational aid; competitive proximity to Google Read Along. |
| **OPEN-03** | Open Innov. | Dead-zone tribal smallholder crop-pest offline micro-lab (`TinyCNN`) | 12 | 9 | 10 | 12 | 13 | 8 | 8 | 3 | 3 | **78** | **PASS (Zero Oct 2026 overlap):** Saturated globally (Plantix), differentiated via OOD abstention. | `TinyCNN` (`193K` params) + blur/OOD gate + cached KVK IPM audio; crowded online app perception caps `Inn` (`10`) & `Sust` (`3`). |
| **EDU-06** | Smart Education | Adult semi-literate women SHG functional numeracy voice tutor | 12 | 9 | 11 | 10 | 13 | 8 | 8 | 3 | 3 | **77** | **PASS (Zero direct overlap):** Unique voice livelihood math niche. | `IndicConformer` + `Qwen3.5-0.8B` + `Kokoro-82M` private home role-play; lower sensor diversity (`10`, mic/camera bill practice only) & softer stage flash (`3`). |
| **FIN-05** | FinTech | Women-SHG & FPO ONDC cataloger + produce quality grader | 11 | 8 | 11 | 11 | 12 | 7 | 8 | 4 | 4 | **76** | **PASS (Zero direct overlap):** Distinct from *ZXRO 77*. | `SAM 2` background cleanup + `YOLO26n` + `Gemma-4-E2B` HSN JSON; live ONDC listing sync still needs internet, and GST/PAN rules complicate onboarding. |
| **PROD-04** | Productivity | Tier-3 HVAC / solar-pump tech offline schematic RAG & GST biller | 11 | 8 | 9 | 11 | 13 | 8 | 8 | 4 | 4 | **76** | **MODERATE OVERLAP (-3 Inn):** Overlaps *Tokito* (offline voice manual Q&A + camera hardware lookup) & *Jugaad Agent*. | Strong `EmbeddingGemma` + `Qwen3-1.7B` RAG fit; manual licensing across 15+ Indian OEM brands creates practical content bottleneck. |
| **PROD-06** | Productivity | Mandi *Arhatiya* & trucker thermal *parchi* & tare OCR logger | 11 | 8 | 10 | 11 | 12 | 8 | 8 | 3 | 4 | **75** | **PASS (Zero direct overlap):** Niche agricultural slip workflow. | `PP-OCRv5` + `Qwen3.5-2B` saves faded thermal slips; narrower sensor usage (`11`) and tricky handwritten regional numerals (`Feas 8`). |
| **LIVE-06** | Smart Living | Informal *Safai Mitra* & RWA offline waste-segregation audio cue | 11 | 8 | 10 | 11 | 13 | 8 | 7 | 4 | 3 | **75** | **PASS (Zero direct overlap):** No Oct 2026 waste classifier. | `YOLO26n` / *DWaste* + `Piper` audio cue; messy wet/crushed Indian MLP packaging gap (`[Hypothesis]`) & low direct worker monetization (`3`). |
| **HLTH-06** | HealthTech | ASHA/RBSK lux-gated cataract & pediatric ocular referral screener | 13 | 9 | 10 | 12 | 11 | 6 | 7 | 4 | 3 | **75** | **PASS (Zero direct overlap):** Distinct from *Chanakya*/*EdgePPG*. | Uses ALS lux check + macro + spoken Tumbling-E (`e-Paarvai` / `PubMed 39539903`); strong existing competitors (Peek/e-Paarvai) & CDSCO/pediatric validation limits. |
| **FIN-06** | FinTech | Tier-3 independent chemist paper challan GST/expiry matcher | 10 | 7 | 10 | 10 | 12 | 8 | 8 | 3 | 5 | **73** | **PASS (Zero direct overlap):** Distinct from *NoCapRX* (pharmacogenomics). | High SaaS willingness-to-pay (`5`), but dense 30-row dot-matrix invoice OCR is hard in 30h and desktop Marg/Tally remain viable alternatives (`Mob 10`). |
| **OPEN-01** | Open Innov. | Disaster blackout BLE/Wi-Fi Direct DTN mesh & crack triage | 15 | 8 | 8 | 14 | 11 | 6 | 7 | 4 | 3 | **76** | **HIGH OVERLAP (-4 Inn):** Overlaps *Hush* (HYD #3 Pros disaster mesh) + *Ridezz* (BLE/Wi-Fi mesh) + *LIKAS* (DEV winner). | Uses 8.1–8.4 Ah Si/C battery + Wi-Fi Direct + NavIC + `arXiv:2412.05042`; **sparse mesh density & multi-phone demo fragility** + *Hush* overlap cap score. |
| **OPEN-04** | Open Innov. | Blind & deaf Tier-2/3 transit & counter bridge | 13 | 9 | 8 | 14 | 12 | 7 | 8 | 4 | 3 | **78** | **HIGH OVERLAP (-5 Inn):** Blind depth obstacle mode directly overlaps *SecondSense* (BLR #1 Students) & *AccessLens*! | **Rejected/penalized from Top 5** solely because *SecondSense* won BLR 1st on pre-cane camera+haptics; better split into pure `EDU-02` + `EDU-03`! |
| **PROD-03** | Productivity | MSME loom/lathe acoustic bearing health & analog gauge OCR | 12 | 8 | 7 | 12 | 12 | 7 | 8 | 4 | 4 | **74** | **SEVERE OVERLAP (-6 Inn):** Directly collides with *Jugaad Agent* (Chennai #2 Students: offline 13-machine/58-fault sensor maintenance)! | Penalized heavily under Rejection Rule 10 (unimproved/overlapping clone of Oct 2026 Chennai winner). |
| **LIVE-05** | Smart Living | RWA apartment non-intrusive acoustic water-leak & pump monitor | 11 | 7 | 8 | 12 | 11 | 7 | 8 | 3 | 4 | **71** | **MODERATE OVERLAP (-4 Inn):** Pump/pipe acoustic vibration overlaps *Jugaad Agent* industrial acoustic maintenance. | Also vulnerable to `[Hypothesis]` behind-masonry hairline leak detectability in noisy apartment shafts. |
| **OPEN-02** | Open Innov. | One-Health rural rabies PEP triage & forest-fringe conflict log | 14 | 9 | 11 | 10 | 9 | 7 | 8 | 2 | 3 | **73** | **PASS (Zero direct overlap):** Unique public-health/wildlife niche. | Critical `PubMed 39362224` rabies stakes, but low on-device AI necessity (`9` — mostly deterministic Day-0/3/7/28 schedule + audio) & weak stage demo (`2`). |
| **HLTH-03** | HealthTech | Primary-care tobacco-chewer oral precancer (OPMD) screener | 15 | 9 | 11 | 11 | 10 | 4 | 7 | 3 | 3 | **73** | **PASS (Zero direct overlap):** No Oct 2026 oral-cancer tool. | Huge NFHS-5 gap (`~1%` screened), **FAILS 30h/Safety Gate** (CDSCO Class C, fatal FN risk on erythroplakia, impossible biopsy/intraoral clinical testing on stage). |
| **HLTH-04** | HealthTech | ASHA HBNC rural neonatal jaundice visual colorimetric triage | 15 | 9 | 11 | 11 | 10 | 4 | 7 | 3 | 3 | **73** | **PASS (Zero direct overlap):** No Oct 2026 neonatal jaundice tool. | Critical kernicterus stakes (`NeoJaundice-AI`), **FAILS 30h/Safety Gate** (CDSCO Class C, DPDP minor data, cannot validate/demo on jaundiced newborns in 30h). |
| **LIVE-04** | Smart Living | Outdoor urban gig-rider heat-strain coach (`getThermalHeadroom`) | 12 | 8 | 9 | 10 | 9 | 7 | 6 | 3 | 4 | **68** | **MINOR OVERLAP (-1 Inn):** Adjacent to *Ridezz* (rider safety). | **Penalized under Gate #4/#6:** Phone battery/SoC thermistor in direct handlebar sunlight reflects screen/charging heat, NOT reliable human wet-bulb strain (`[Hypothesis]`). |
| **EDU-01** | Smart Education | Scheduled-Tribe unscripted mother-tongue-to-state-language FLN bridge | 14 | 10 | 13 | 10 | 8 | 4 | 7 | 3 | 2 | **71** | **PASS (Zero direct overlap):** Deepest social equity gap in India. | **Penalized under Gate #7 (Impossible training data in 30h):** Unscripted Gondi/Kuvi/Ho lack zero-shot ASR corpora (`AI 8`, `Feas 4`), despite huge UNESCO *Bhasha Matters* urgency. |
| **LIVE-01** | Smart Living | Rural women biomass *chulha* $\text{PM}_{2.5}$/CO ventilation coach | 14 | 9 | 10 | 9 | 9 | 5 | 6 | 3 | 2 | **67** | **PASS (Zero direct overlap):** Unique clean-cooking niche. | **Penalized under Gate #4/#6:** Smartphone camera smoke-haze is an uncalibrated optical proxy without an external ₹500 BLE PM sensor (`Mob 9`, `Feas 5`). |
| **OPEN-06** | Open Innov. | Tribal endangered oral heritage & ethno-botanical archivist | 10 | 7 | 12 | 11 | 9 | 5 | 6 | 3 | 2 | **65** | **PASS (Zero direct overlap):** Unique linguistic heritage niche. | **Penalized under Gate #5/#7:** Unseen tribal phonology IPA alignment fails without linguistic ground truth (`Feas 5`) + weak commercial sustainability (`2`). |

---

## Section 2: Mandatory Rejection Conditions Gate (Audit Across All 36 Candidates)

Every candidate problem was stress-tested against all **10 Mandatory Rejection Conditions**. Any violation triggers either **Hard Disqualification from Top 5** (`[EXCLUDED]`) or a **Mandatory Penalty / Scope Lock** (`[PENALIZED / SCOPED]`):

| # | Rejection Condition | Audited Candidate Violations & Final Disposition |
| :--- | :--- | :--- |
| **1** | **Generic AI chatbot** | **0 violations** — all 36 candidates were designed around non-chat sensor/OCR/acoustic/workflow pipelines; however, `PROD-04`, `PROD-05`, and `EDU-06` are guarded against slipping into generic Q&A by enforcing grammar-locked schemas (`GBNF` / RAG). |
| **2** | **Requires cloud/internet to work** | **`[PENALIZED]` `FIN-05` (ONDC cataloger):** Core photo segmentation & HSN/JSON building run offline, but final ONDC catalog publish/logistics booking inherently needs network sync. **`[PENALIZED]` `PROD-01` (Poshan bridge):** Deduplication/entry works offline, yet government Poshan Tracker Aadhaar/MIS sync requires server connectivity. |
| **3** | **No mobile advantage (desktop identical)** | **`[PENALIZED]` `PROD-05` (Legal document triage)** & **`FIN-06` (Pharmacy GST invoice):** Counter/office tasks could run on a cheap laptop with webcam/scanner; retained only because PLVs at taluka camps & solo chemists rely exclusively on handhelds. |
| **4** | **Weak evidence / imaginary problem** | **`[EXCLUDED from Top 5]` `LIVE-01` (Camera-only biomass smoke haze)** & **`LIVE-04` (Phone battery thermistor heat-strain):** While biomass COPD (`92.9%` women) and outdoor heat strain are heavily verified, using *phone camera haze* as a $\text{PM}_{2.5}$ proxy or *phone thermistor* as ambient heat strain lacks calibrated physical validation (`[Hypothesis Requiring Field Validation]`). |
| **5** | **Solves nothing users pay/adopt** | **`[EXCLUDED from Top 5]` `OPEN-06` (Oral heritage archivist):** Cultural value is high, but immediate everyday user frequency & sustainable commercial path (`Sust: 2/5`) are weak outside academic grants. |
| **6** | **Relies on HW missing on iQOO 16 (`01`)** | **`[STRICTLY FIXED/GATED]` `PROD-02` & `LIVE-01`:** Per `01_hardware_sensors_stack.md`, **iQOO 16 omits Barometer (`TYPE_PRESSURE`) and UWB**, and OriginOS 7 may lock third-party Camera2 raw auxiliary lens IDs (`3x Periscope`/`UW`). All barometer assumptions were stripped; `EDU-02`, `OPEN-04`, and `PROD-02` default safely to main rear camera `ID 0` (`OV50Q`) + IMU/touch/mic rather than assuming UWB, barometer, or raw telephoto HAL access. |
| **7** | **Impossible training data in hackathon window** | **`[EXCLUDED from Top 5]` `EDU-01` (Unscripted ST tribal ASR)** & **`OPEN-06` (Zero-shot unseen tribal IPA):** Gondi, Kuvi, Ho, and Tibeto-Burman oral languages lack open paired ASR corpora needed to train accurate phoneme feedback inside a 30-hour sprint. **`[CAPPED]` `EDU-03`:** Standard ISLRTC ISL gesture subsets work, though pan-India regional ISL dialects remain sparse (`Category 2`). |
| **8** | **Exceeds RAM / latency / thermal limits (`02`)** | **`[ARCHITECTURE-GATED]`** On 12 GB iQOO 16 SKUs, running `Qwen3-4B`/`Qwen2.5-VL-3B` + `Whisper-Small` + 60 FPS CameraX simultaneously risks Android 17 `REASON_MEMORY_LIMITER` (`17`) kills and `>6 W` thermal collapse within 2 minutes. Any surviving candidate (e.g., `EDU-02`, `EDU-03`, `FIN-04`) **MUST** use *KawanIsyarat*-style sequential load/unload or compact `Gemma-4-E2B-it` / `PP-OCRv5` + `YOLO26n` + `PowerManager.getThermalHeadroom(10)` throttling. |
| **9** | **Unreliable high-risk predictions** | **`[EXCLUDED from Top 5]` `HLTH-03` (Oral precancer OPMD)** & **`HLTH-04` (Neonatal jaundice)** & **`[CAPPED]` `HLTH-01` / `HLTH-02`:** CDSCO Class C SaMD classification, catastrophic false-negative consequences (missed erythroplakia / kernicterus), and impossibility of collecting ethical biopsy/TSB-validated clinical test data during a 30-hour Bengaluru hackathon disqualify `HLTH-03`/`04` from Top 5. (`HLTH-05` metric $\text{cm}^2$ wound planimetry survives into Category 2 only as a strictly non-diagnostic documentation aid). |
| **10** | **Unimproved clone of Oct 2026 / existing winners** | **`[EXCLUDED from Top 5]` `PROD-03`** (heavy collision with Chennai *Jugaad Agent*), **`OPEN-04` blind obstacle mode** (collides with BLR #1 *SecondSense* & DEV *AccessLens*), **`FIN-02`** (collides with BLR #3 *Kavach* & Chennai #2 *Nazar*), **`OPEN-01`** (collides with HYD #3 *Hush* & DEV *LIKAS*), and **`LIVE-05`** (adjacent to *Jugaad Agent* acoustic vibration). |

---

## Section 3: Three Opportunity Categories Classification

Filtering out the hard-rejected items (`HLTH-03`, `HLTH-04`, `EDU-01`, `LIVE-01`, `LIVE-04`, `OPEN-06`, plus direct overlap clones `PROD-03`, `OPEN-04`, `FIN-02`, `LIVE-05`), the **26 surviving candidates** classify cleanly into three operational risk-return tiers:

### Category 1: High-Impact, Technically Achievable (Zero/Minimal Regulatory Cliff, Verified Edge Models, Ready for 30h Finale)
1. **`EDU-02` (*SparshGraph*) — 91/100:** Blind secondary STEM diagram/circuit spatial-haptic explorer (`PP-OCRv5` + OpenCV vectorization + `Gemma-4-E2B-it` + 165Hz Touch + X+Z Linear Motor).
2. **`EDU-04` (*KushalSetu*) — 89/100:** Tier-3 ITI Welding & Electrical coach (200+ Hz IMU cold-pass trainer + `YOLO26n`/`Adapt-WeldNet` cooled-bead macro + unpowered wiring verifier).
3. **`FIN-04` (*SakhiAudit*) — 88/100:** DAY-NRLM SHG & *Bank Sakhi* offline handwritten register auditor (`PP-OCRv5` + deterministic reducing-balance verifier + `Piper` vernacular audio + KeyStore/SQLCipher).
4. **`OPEN-05` (*JalDrishti*) — 87/100:** JJM *Jal Sakhi* colorimetric FTK water-quality reader (Color Temp Sensor + 50 MP camera + calibration card + `YOLO26n` + `PP-OCRv5` expiry + NavIC).
5. **`FIN-01` (*DhvaniKhata*) — 87/100:** *Kirana* ₹0 soundbox companion + voice *udhaar* + advisory payment-screen verifier (`NotificationListenerService` local SMS + `IndicConformer` + `Qwen3-1.7B` GBNF + `Piper`).
6. **`PROD-02` (*NirmanLog*) — 83/100:** Civil rebar/crack & offline Measurement Book (`YOLO26n` + `Depth-Anything-V2-Small` + fiducial card + `IndicConformer`, zero barometer).
7. **`PROD-01` (*PoshanSetu*) — 81/100:** Anganwadi/ASHA offline register-to-Poshan deduplicating pre-processor.
8. **`PROD-05` (*NyayaDrishti*) — 80/100:** NALSA PLV offline vernacular stamp-paper & notice clause triage (`PP-OCRv5` + `Qwen3-1.7B` + SQLCipher).
9. **`FIN-03` (*ShramSakshi*) — 80/100:** Migrant worker offline vernacular wage/overtime SHA-256 evidentiary ledger.
10. **`EDU-05` — 78/100**, **`EDU-06` — 77/100**, **`PROD-06` — 75/100**, **`PROD-04` — 76/100**, **`FIN-06` — 73/100**.

### Category 2: High-Innovation, Moderate Risk (Requires Careful Clinical Framing, Field Calibration, or OEM OS Tuning)
1. **`LIVE-03` (*KisanGrade*) — 83/100:** Farm-gate produce crate bruise/ripeness grader (`YOLO26n`/`MobileNetV4` + cached weather shelf-life; moderate cultivar lighting generalization risk).
2. **`EDU-03` (*SetuSign*) — 82/100:** Deaf adolescent bidirectional ISL-STEM tutor (`MediaPipe Pose+Hands` + `IndicConformer` + sequential `Gemma-4-E2B`; regional ISL dialect variance risk).
3. **`HLTH-05` (*KshataTrack*) — 81/100:** Rural PHC diabetic foot ulcer metric $\text{cm}^2$ planimetry tracker (`SAM 2` decoder + 2 cm scale sticker; Class B/C CDSCO framing & curved-foot perspective risk).
4. **`HLTH-01` — 79/100** (ASHA COPD acoustic pre-screener; courtyard noise & CDSCO Class B/C), **`HLTH-02` — 79/100** (Conjunctival anemia triage; skin-tone/sunlight calibration & CDSCO), **`LIVE-02` — 80/100** (Solo senior non-wearable fall guard; OriginOS 7 background service kill risk), **`OPEN-01` — 76/100** (Blackout mesh + crack triage; sparse relay density + *Hush* overlap), **`FIN-05` — 76/100** (ONDC cataloger; live sync & GST compliance), **`OPEN-03` — 78/100** (`TinyCNN` OOD crop pest lab), **`LIVE-06` — 75/100** (*Safai Mitra* waste sorter), **`HLTH-06` — 75/100** (Lux-gated cataract/acuity screener), **`OPEN-02` — 73/100** (One-Health rabies PEP + conflict log).

### Category 3: High-Upside, Experimental (Blocked from 30h Finals by Clinical/Data/Hardware Walls, Worth Post-Hackathon R&D)
- **`HLTH-03` (OPMD intraoral triage)** & **`HLTH-04` (Neonatal jaundice scleral triage):** Massive life-saving upside across India, but ethically/legally unshippable without multi-centre biopsy/TSB prospective clinical trials and CDSCO Class C SaMD approval.
- **`EDU-01` (Unscripted tribal FLN speech bridge)** & **`OPEN-06` (Unwritten tribal oral IPA archivist):** Transformative cultural/equity upside requiring multi-year community speech dataset collection before zero-shot models succeed reliably.
- **`LIVE-01` (Standalone phone biomass smoke coach):** High public health impact once paired with open ₹500 BLE laser-PM sensors in field pilots.

---

## Section 4: Top 5 Shortlisted Concepts — Full Section 14 Deep-Dives (Parts A–H)

The top 5 concepts from Section 1–3 (`EDU-02`, `EDU-04`, `FIN-04`, `OPEN-05`, `FIN-01`) span **4 distinct iQOO Builders Cup tracks** (*Smart Education, FinTech & Commerce, Open Innovation*), incur **zero fatal Rejection Gate blocks**, avoid direct cloning of Oct 2026 iQOO podium winners, and run completely offline inside iQOO 16's verified hardware envelope.

---

### Concept #1 (Rank 1 — 91/100): `EDU-02` — **SparshGraph** *(Offline Spatial-Haptic STEM Diagram Explorer)*

#### A. Product Definition
- **Product Name:** **SparshGraph**
- **One-Line Pitch:** Turns any printed NCERT diagram, geometry proof, electrical circuit, or blackboard sketch into a zero-cloud, touch-to-feel spatial-haptic and stereo-audio exploration canvas on Android smartphones for blind STEM learners.
- **Track:** Smart Education
- **Target Population:** Visually impaired high-school and early-undergraduate STEM students (**Classes 8–12 & diploma/B.Sc.**) in residential blind schools, inclusive classrooms, and rural/Tier-2/3 colleges across India (`[Verified Fact]` — IIT Delhi ASSISTECH tactile graphics gap, [assistech.iitd.ac.in](https://assistech.iitd.ac.in/)).
- **Exact Persona:** *Aarav*, a 15-year-old Class 10 student with congenital blindness at a Tier-2 town inclusive school who masters Android TalkBack for literature/history but drops out of Science/Math because physics ray diagrams, Wheatstone bridges, and geometry figures are invisible on screen readers.
- **Concrete Problem:** Blind Indian STEM students cannot independently read or interrogate classroom handouts, exam-paper plots, or blackboard diagrams in real time without sighted human scribes or ₹1.5–₹3 lakh refreshable tactile displays.
- **Why It Matters:** Unlocks STEM career mobility (engineering, medicine-allied, data science) at zero extra hardware cost beyond the student's existing Android phone.
- **Why Underserved:** Cloud VLMs (*Be My AI*) fail inside signal-blocked hostels/exam halls and output passive prose; *Seeing AI*/*Lookout* output vague captions (*"a triangle"*); physical *Raised Lines* tactile books cannot render spontaneous teacher handouts or blackboard drawings.
- **Core Value Proposition:** Snap once -> feel exact geometric lines, graph curves, and circuit junctions under your fingertip via **X+Z dual-axis linear-motor haptics + spatial stereo earcons + instant offline local VLM Q&A**.

#### B. End-to-End User Experience
1. **Launch & Audio-First Alignment (Zero Sighted Help):** Student presses the Volume-Down hardware shortcut (or opens *SparshGraph* via TalkBack). Voice guidance (`Piper` / `Kokoro-82M`) instructs camera aim using periodic haptic pulses as a document-quad boundary locks onto the textbook page or whiteboard.
2. **Instant Capture & Quality Gate:** A deterministic Laplacian blur + glare + page-quad check accepts the crisp 12.5 MP/50 MP frame; if blurred, it speaks *"Tilt slightly up, too blurry"* without wasting VLM compute.
3. **Graph Extraction (1–2s Warm):** On-device `PP-OCRv5` extracts node/axis/component labels while OpenCV vectorizes edges/curves/polygons and `Gemma-4-E2B-it` / `Qwen3.5-2B` validates node-edge topology into a deterministic **2D Spatial Graph JSON** (`nodes[]`, `edges[]`, `labels[]`, `scale_bounds`).
4. **Touch-to-Feel Spatial Exploration Canvas:** The entire 6.85" 165Hz AMOLED canvas enters direct touch-exploration mode:
   - Finger touching empty whitespace: silent.
   - Finger crossing a vector edge/wire/axis: crisp directional **X+Z linear-motor vibration tick** (`VibrationEffect.createPrimitive` / waveform pulse) + subtle pitch-shifted sine earcon (`y`-coordinate mapped to audio pitch, `x`-coordinate panned Left/Right stereo!).
   - Finger dwelling on a vertex, resistor, or intersection node (`<18 ms` response): distinct double-tap haptic bump + immediate spoken label (*"Node B, 60 degrees, connected to Node A and Node C"*).
5. **Voice Interrogation:** Student double-taps with two fingers (avoiding TalkBack conflict) and speaks *"What is total resistance between A and C?"* -> `Moonshine-Base` / `IndicConformer` -> grounded `Gemma-4-E2B-it` answers concisely using **only** the verified Spatial Graph JSON.
6. **Private Study Vault:** Diagrams save locally in encrypted SQLite/SQLCipher so students review before exams offline.

#### C. AI Architecture (Aligned with `02_models_and_runtimes.md`)
| Pipeline Stage | Model / Component | Runtime & Format | Placement (NPU / GPU / CPU) | Input -> Output | Failure & Uncertainty Handling |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Document Quad & Quality Gate** | OpenCV Contour + Laplacian Sharpness + Glare Detector | Native C++ JNI | **Oryon CPU** | YUV frame -> `{blur_score, glare_pct, warped_crop}` | Rejects `<threshold` sharpness before heavy inference; prompts voice repositioning. |
| **2. Text & Symbol Labels** | `PaddleOCR PP-OCRv5 Mobile` (Latin + Devanagari, Apache 2.0, ~16–30 MB) | `ONNX Runtime Mobile` (`XNNPACK` INT8) | **Oryon CPU** (~25–65 ms est.) | Warped diagram -> `[(text, bbox, ocr_conf)]` | Low-confidence labels (`<0.75`) flagged `"uncertain label"` in graph JSON rather than silently hallucinated. |
| **3. Edge / Curve Vectorization** | OpenCV Probabilistic Hough / Skeletonization + Contour Graph | Native C++ JNI | **Oryon CPU** (<15 ms) | Warped crop -> deterministic `edges[]`, `junctions[]` | Preserves true pixel coordinates so haptic geometry never relies on LLM coordinate hallucinations! |
| **4. Semantic Topology & VQA** | `Qwen3.5-2B` (Apache 2.0, 4-bit GGUF `Q4_K_M`, ~1.5 GB) OR `Gemma-4-E2B-it` (Apache 2.0, `.litertlm` Int4, ~2.58 GB) | `LiteRT-LM` (**GPU `ML Drift` / QNN NPU**) or `llama.cpp` Vulkan/OpenCL | **Adreno 850 GPU** (0.3s TTFT / 52.1 tok/s ref on S26U) or **Hexagon NPU** | `[diagram_crop + OCR_boxes + CV_edges]` -> GBNF-locked Spatial Graph JSON & concise Q&A | GBNF grammar forces `{node_id, label, x_norm, y_norm, connections[], confidence}`; answers strictly cite graph nodes or state `"Cannot verify edge—zoom closer."` |
| **5. Voice Query & Readout** | `Silero VAD` + `Moonshine-Base` (EN, ~74 MB) / `IndicConformer` (Indic) + `Piper VITS` (~40 MB) | `sherpa-onnx` (`ORT` ARM64 INT8) | **Oryon CPU** (`RTF < 0.06` est.) | 16 kHz PCM -> transcript -> spatialized stereo PCM + speech | If `Gemma-4-E2B` runs on GPU/NPU, keep `ASR`/`TTS` lightweight on CPU or unload ASR during VLM prefill if RAM tight (`KawanIsyarat` pattern). |

```mermaid
flowchart LR
    CAM["50MP CameraX (ID 0)\n1080p/12.5MP Crop"] --> GATE["CPU Quality Gate\nBlur + Glare Check"]
    GATE -- "Pass" --> OCR["PP-OCRv5 (CPU ORT)\nExact Labels + BBoxes"]
    GATE -- "Pass" --> VEC["OpenCV Vectorizer (CPU)\nExact Pixel Edges & Nodes"]
    OCR --> VLM["Gemma-4-E2B / Qwen3.5-2B\n(Adreno GPU / Hexagon NPU)\nTopology Check + GBNF JSON"]
    VEC --> VLM
    VLM --> MAP["Deterministic Spatial Graph\n(Encrypted Local Vault)"]
    TOUCH["165Hz MotionEvent\nFinger Coordinates"] --> HIT["<6ms Spatial Hit-Test (CPU)"]
    MAP --> HIT
    HIT --> HAP["X+Z Linear Haptic Motor\n+ Stereo Pitch Earcons"]
    MIC["Mic (16kHz) + Moonshine/IndicConformer"] --> QA["VLM Grounded Q&A"]
    MAP --> QA
    QA --> TTS["Piper TTS Readout"]
```

#### D. Sensor Architecture (Aligned with `01_hardware_sensors_stack.md`)
- **Primary Rear Camera (`ID 0`, 50 MP OV50Q OIS):** Defensive 1080p `ImageAnalysis` preview + 12.5 MP binned single-shot still capture (avoiding OriginOS 7 raw 50 MP / telephoto HAL lockout). Runtime permission: `CAMERA`.
- **6.85" Capacitive Touchscreen (`MotionEvent` up to 165 Hz VSYNC):** Reads finger `(x, y)` coordinates via `View.dispatchTouchEvent` + `AccessibilityNodeProvider` custom touch-exploration override so TalkBack does not intercept drag paths. Zero special permission.
- **X+Z Dual-Axis Linear Motor (`VibratorManager` / `VibrationEffect.Composition`):** Verified present on `iqoo.com/my`; renders sharp micro-ticks on line crossings (`PRIMITIVE_TICK`) and distinct thuds on node vertices (`PRIMITIVE_CLICK`). Permission: `VIBRATE` (normal).
- **Microphone & Stereo Speakers:** `RECORD_AUDIO` (only while voice-Q&A button held—zero silent background mic; complies with Android 17 Background Audio Hardening via active foreground UI).
- **Thermal Protection:** Single-shot photo capture means camera ISP sleeps during 95% of study time! Polls `PowerManager.getThermalHeadroom(10)` between VLM queries to cap context length if `headroom >= 0.85`.
- **Fallbacks:** If `LiteRT QNN NPU` delegate fails on Day-0 `SM8975`, automatically executes on **Adreno 850 OpenCL (`ML Drift`)** or `llama.cpp` OpenCL/Vulkan; if haptic primitives aren't supported on older test phones, falls back to `VibrationEffect.createOneShot(18, 200)` + stereo audio cues.

#### E. Offline Architecture
- **100% Airplane-Mode Functional:** All weights (`PP-OCRv5` ~30 MB, `Gemma-4-E2B-it` ~2.58 GB or `Qwen3.5-2B` ~1.5 GB, `Moonshine-Base` ~74 MB, `Piper` ~40 MB) bundled cleanly inside APK/app-private UFS 4.1 storage (`~2.8 GB` total).
- **Zero Account / Cloud APIs:** Opens directly into capture/explore mode without login, internet checks, or telemetry uploads.

#### F. Differentiation
- **Vs. Existing Apps (*Be My Eyes*, *Seeing AI*, *Lookout*):** Works inside zero-signal exam halls/hostels and delivers **interactive touch-and-haptic spatial exploration** instead of flat paragraph captions.
- **Vs. Dedicated Hardware (*Kibo XS*, *Raised Lines*, ₹1.5L Braille displays):** Zero external hardware; works on spontaneous teacher chalkboards and loose handouts in seconds.
- **Vs. Generic/Cloud AI:** Hybrid deterministic CV edges (`OpenCV` + `PP-OCRv5`) prevent VLM coordinate hallucinations and leak zero schoolwork/student voice to external servers.
- **Vs. Oct 2026 iQOO / Global Winners:** Zero overlap with *SecondSense* (walking obstacle avoidance) or *Chanakya* (ALS eye-gaze typing); pioneers **finger-sweep linear-haptic STEM diagram rendering** unaddressed in *Insight* (`arXiv:2605.09803`) and *VisionAId* (`arXiv:2607.02371`).

#### G. Validation Plan
- **Test Dataset:** 50 real Indian NCERT Class 8–12 STEM figures (15 geometry polygons/angles, 15 physics ray/circuit schematics, 10 Cartesian plots, 10 hand-drawn whiteboard sketches).
- **Target Metrics:** Label OCR character accuracy (`>=90%` printed / `>=80%` neat whiteboard), topology edge F1 (`>=0.85`), touch-to-haptic hit latency (`<16 ms` at 165 Hz), VQA factual precision on 100 diagram questions (`<=5%` hallucinated edge claims), end-to-end snap-to-explore time (`<3.5s` warm on iQOO 16 Est.).
- **Human Blindfolded / Low-Vision Pilot:** Blindfolded participants identify triangle vertices, trace circuit branches, and answer 5 comprehension questions faster and with higher accuracy than flat text-caption baseline (*Seeing AI* / unguided VLM caption).

#### H. Product Sustainability
- **Institutional B2G/CSR:** Licensing offline campus packs via state Samagra Shiksha inclusive-education budgets, DEPwD, CSR partners (Vision Empower / NAB / LVPEI), and NCERT DIKSHA digital companion bundles while keeping individual student access permanently free and privacy-preserved.

---

### Concept #2 (Rank 2 — 89/100): `EDU-04` — **KushalSetu** *(ITI Welding & Electrical Hands-On Practical Coach)*

#### A. Product Definition
- **Product Name:** **KushalSetu**
- **One-Line Pitch:** Turns every ITI trainee's smartphone into a zero-hardware cold-pass IMU welding motion trainer, post-weld macro bead-defect inspector, and unpowered electrical panel wiring verifier.
- **Track:** Smart Education
- **Target Population:** **ITI trainees (aged 17–24) and lab instructors in Welder and Electrician CTS trades** across ~15,000 rural/Tier-3 Industrial Training Institutes in India (`[Verified Fact]` — MSDE/DGT/NIMI revised CTS curricula, [msde.gov.in](https://www.msde.gov.in/), [nimi.gov.in](https://www.nimi.gov.in), Aug 2026).
- **Exact Persona:** *Rakesh*, a 19-year-old Welder/Electrician trainee at a semi-urban district ITI where 30 students share 2 aging welding stations, leaving each trainee <10 minutes of actual arc/panel practice per week without individualized defect coaching.
- **Concrete Problem:** Trainees waste scarce metal coupons/electrodes or wire faulty circuits without knowing *why* their hand travel angle/speed caused undercut/porosity or which terminal jumper violates NIMI safety schematics.
- **Why It Matters:** Directly improves blue-collar NCVT practical pass rates and factory job-readiness across millions of skilled youth.
- **Why Underserved:** Industrial VR welding simulators (Fronius/Lincoln) cost ₹10–₹25 lakh per station; BharatSkills/NIMI PDFs offer static reading with zero physical feedback on student coupons or breadboards.
- **Core Value Proposition:** **Zero-arc dry-run IMU muscle-memory training** (saves expensive rods/steel!) + **instant offline macro bead inspection & wiring fault verification** on cooled/unpowered rigs.

#### B. End-to-End User Experience
1. **Strict Workshop Safety Gate:** Before entering any mode, visual + vernacular audio gate confirms: *"Dry practice uses UNPOWERED dummy electrode/panel; Post-weld scan is ONLY on COOLED slag-brushed metal away from arcs!"*
2. **Mode 1 — Cold-Pass IMU Torch Coach (Welder Trade):** Trainee clips or holds the smartphone on a lightweight 3D-printed/cardboard dummy electrode holder (zero live arc!). As they trace a chalk line on scrap plate, 200 Hz `TYPE_GYROSCOPE` + `TYPE_ACCELEROMETER` + `GAME_ROTATION_VECTOR` tracks work angle (target e.g. `45° ± 5°`), travel angle (`10–15°`), and steady angular velocity—delivering **real-time haptic & audio metronome nudges** whenever hand wobble or travel speed drifts!
3. **Mode 2 — Post-Weld Cooled Bead Defect Inspector:** After real instructor-supervised welding and cooling/wire-brushing, trainee captures a macro photo next to a ₹2 printed 2 cm scale marker. `YOLO26n` / `Adapt-WeldNet` classifier flags undercut, porosity clusters, spatter, or uneven bead width, while `Gemma-4-E2B-it` gives actionable vernacular correction (*"Bead too narrow with spatter — slow travel speed 15% and keep closer arc gap"*).
4. **Mode 3 — Unpowered Panel / Breadboard Wiring Checker (Electrician Trade):** Trainee snaps an unpowered starter/DOL/staircase wiring board; `YOLO26n` + `Gemma-4-E2B-it` checks terminal continuity against the selected NIMI CTS schematic before power is ever turned on.

#### C. AI Architecture (Aligned with `02_models_and_runtimes.md`)
| Pipeline Stage | Model / Component | Runtime & Format | Placement | Input -> Output | Failure & Uncertainty Handling |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Cold-Pass Kinematics** | Madgwick/Kalman Orientation Filter + `1D-CNN` Steadiness Scorer (`<0.5M` params) | `LiteRT INT8` / Native Kotlin DSP | **Oryon CPU / Sensing Hub** (`<1 ms` per window) | 200 Hz Accel + Gyro -> `{work_angle, travel_angle, speed_var, score}` | Calibrates zero-offset during 2-second stationary hold before pass starts. |
| **2. Weld-Bead & Component Detection** | `YOLO26n` (`2.4M` params, fine-tuned on public weld/terminal classes, ~3 MB INT8) | `Qualcomm QNN / LiteRT QNN` (Fallback: GPU `ML Drift`) | **Hexagon NPU** (`1.2–1.5 ms` est.) | Macro ROI crop -> `[(defect_class, bbox, conf)]` | Glare/specularity detector (`HSV saturation/highlight %`) rejects shiny unbrushed metal rather than misclassifying reflections as porosity! |
| **3. Trade Coaching Synthesis** | `Gemma-4-E2B-it` (Int4 `.litertlm`, Apache 2.0) | `LiteRT-LM` (**GPU / NPU**) | **Adreno 850 GPU** (or NPU) | `[IMU_stats / YOLO_defects + NIMI_rubric_RAG]` -> concise Hindi/English corrective steps | GBNF schema ensures deterministic corrective bullet points tied to observed defects only. |
| **4. Vernacular Audio Coaching** | `Piper VITS` (`hi_IN` / `en`, ~40 MB) | `sherpa-onnx` CPU | **Oryon CPU** | Correction text -> regional audio guidance | Instant offline feedback in loud workshops via wired/BT earpiece. |

```mermaid
flowchart TD
    M1["Mode 1: Cold-Pass Dry Run\n200Hz Accel + Gyro + GameRotVec"] --> DSP["Madgwick Filter + 1D-CNN (<1ms)\nAngle & Travel Speed Tracker"]
    DSP --> HAPTIC["Real-Time Haptic & Audio Metronome\n(Zero Wasted Electrodes!)"]
    M2["Mode 2/3: Cooled Weld / Unpowered Board\n50MP Macro Crop + Glare Gate"] --> YOLO["YOLO26n INT8 (Hexagon NPU ~1.5ms)\nPorosity / Undercut / Terminal Map"]
    YOLO --> VLM["Gemma-4-E2B-it (Adreno GPU / NPU)\nGrounded NIMI CTS Defect Critique"]
    DSP --> VLM
    VLM --> AUDIO["Piper TTS Vernacular Coaching\n+ Offline Trainee Progress Log"]
```

#### D. Sensor Architecture (Aligned with `01_hardware_sensors_stack.md`)
- **Accelerometer + Gyroscope (`TYPE_GAME_ROTATION_VECTOR` @ 200 Hz):** Uses `200 Hz` ceiling (requiring **no** `HIGH_SAMPLING_RATE_SENSORS` edge case, or declares `HIGH_SAMPLING_RATE_SENSORS` cleanly for optional 400–500 Hz iQOO Q-flex gyro); avoids `TYPE_MAGNETIC_FIELD` near steel welding tables due to severe ferromagnetic distortion!
- **50 MP Main Camera (`ID 0` OV50Q, OIS):** Macro focus capture on cooled metal coupons / wiring boards (`CAMERA` permission; glare-rejected).
- **X+Z Linear Motor + Speaker:** Real-time tactile speed/angle feedback (`VIBRATE`).
- **Thermal & Battery:** IMU mode uses `<0.5 W`; single-shot post-weld photo + VLM runs only between practice runs (`getThermalHeadroom(10)` monitored).

#### E. Offline Architecture
- **100% Airplane-Mode:** All NIMI CTS trade rubrics, `YOLO26n`, `1D-CNN`, `Gemma-4-E2B-it`, and `Piper` run completely offline on UFS 4.1 (`~2.7 GB` total), needing zero accounts or ITI Wi-Fi.

#### F. Differentiation
- **Vs. VR Simulators (₹10L–₹25L):** Zero specialized hardware; every trainee practices cold-pass muscle memory on their own phone.
- **Vs. BharatSkills / NIMI PDFs / YouTube:** Interactive, quantitative feedback on *the student's actual hand motion and physical weld coupon/circuit*.
- **Vs. Oct 2026 Winners:** Zero overlap with *Tokito* (PCB electronics SMD AR), *Assemblix* (3D assembly), or *RightPosture* (human physio squats).

#### G. Validation Plan
- **Benchmarks:** IMU angular error (`<=3°` vs. digital protractor ground truth across 30 cold passes), `YOLO26n` defect mAP on 100 cooled Indian SMAW weld coupons (verified by certified ITI welding instructor), wiring-fault detection recall on 20 intentional miswired DOL/lighting boards, and trainee travel-speed variance reduction over 10 cold trials.

#### H. Product Sustainability
- **B2B / B2G EdTech:** Annual per-ITI institutional seats (MSDE / NSDC / private ITI networks + CSR skilling trusts like Tata Strive / L&T Skilling) + trade-assessment prep bundles, with offline privacy-first student progress logs.

---

### Concept #3 (Rank 3 — 88/100): `FIN-04` — **SakhiAudit** *(DAY-NRLM SHG & Bank Sakhi Offline Register Auditor)*

#### A. Product Definition
- **Product Name:** **SakhiAudit**
- **One-Line Pitch:** Audits physical handwritten Self-Help Group (SHG) Cash Books and Loan Ledgers completely offline via camera OCR and deterministic math rules, speaking discrepancies in local languages before LokOS sync or bank branch submission.
- **Track:** FinTech & Commerce *(Strictly advisory local bookkeeping/reconciliation aid — zero bank CBS control or NPCI switch claims!)*
- **Target Population:** **50,000+ DAY-NRLM `Bank Sakhis` and village SHG e-bookkeepers (`CRP-FI`)** supporting millions of rural SHGs across India ([LokOS Portal](https://lokos.dord.gov.in), Dec 2026; [World Bank SHG Report](https://openknowledge.worldbank.org/server/api/core/bitstreams/48bd0b31-1fd3-5d47-91e7-3b840bb8a9e0/content)).
- **Exact Persona:** *Sunita*, a rural `Bank Sakhi` in Bihar/Odisha managing 18 women's SHGs (12–15 members each) who holds weekly courtyard meetings in low-signal villages and spends evenings manually hunting ₹50–₹200 interest/posting mismatches across physical registers before bank Cash Credit Limit (CCL) appraisal.
- **Concrete Problem:** Handwritten SHG registers accumulate compound/reducing-balance calculation errors and row-sum mismatches that LokOS cannot inspect on paper offline, delaying ₹2–₹10 lakh group bank credit renewals.
- **Why It Matters:** Clean, error-free SHG books directly unlock timely formal bank credit and reduce NPA friction for rural women micro-entrepreneurs.
- **Why Underserved:** LokOS requires online initial login and manual form re-typing (`[Verified Fact]`); spreadsheets are unusable on 6" screens during courtyard meetings; generic OCR tools misread tabular Devanagari/regional handwritten amounts without financial domain verification.
- **Core Value Proposition:** **One photo of the handwritten Cash Book page -> deterministic arithmetic + interest audit in 3 seconds -> local vernacular voice explanation of exact mismatched cells**, safeguarded inside a biometric KeyStore vault.

#### B. End-to-End User Experience
1. **Biometric Privacy Unlock:** `Bank Sakhi` unlocks her encrypted group ledger via Android `BiometricPrompt` (`StrongBox`/KeyStore AES-256-GCM wrapping `SQLCipher`, following *AccessLens* privacy architecture).
2. **Guided Register Snap:** CameraX overlays a subtle lined-ledger alignment rectangle; user snaps the *Monthly Cash Book* or *Member Loan Ledger* page in any offline courtyard.
3. **Table Extraction & Deterministic Verification:** OpenCV deskews the grid -> `PP-OCRv5` extracts Devanagari/Latin member rows and numerical amounts -> a **100% deterministic Kotlin/Python financial rule engine** checks vertical column sums, horizontal member balances, and reducing-balance interest formulas (`I = P × R × T`, zero LLM arithmetic!).
4. **Visual + Voice Discrepancy Highlight:** Amber bounding boxes highlight *only* low-confidence OCR cells (`<0.80`) or arithmetic mismatches, while `Piper`/`Kokoro-82M` speaks gently in Hindi/regional voice: *"Row 5, Geeta Devi: Closing balance shows ₹1,450, expected ₹1,520 — check ₹70 interest entry."*
5. **LokOS-Ready Clean Export:** Once corrected on paper and confirmed by one tap, exports a clean JSON/CSV summary ready for LokOS sync when back in town connectivity.

#### C. AI Architecture (Aligned with `02_models_and_runtimes.md`)
| Pipeline Stage | Model / Component | Runtime & Format | Placement | Input -> Output | Failure & Uncertainty Handling |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Ledger Grid Deskew & Cell Segmentation** | OpenCV Perspective Warp + Line Hough Grid Detector | Native C++ JNI | **Oryon CPU** (<20 ms) | Camera frame -> ordered `cells[row][col]` crops | Rejects heavy fold shadow/blur pre-OCR; prompts flatter page hold. |
| **2. Bilingual Table OCR** | `PaddleOCR PP-OCRv5 Mobile` (`devanagari_PP-OCRv5_mobile_rec` `7.57 MB` + Latin) | `ONNX Runtime Mobile` (`XNNPACK` INT8) | **Oryon CPU** (~25–65 ms est.) | `cells[r][c]` -> `(string_val, ocr_conf)` | Any cell with `ocr_conf < 0.80` triggers mandatory visual crop verification beside numeric box. |
| **3. Semantic Header Normalization** | `Qwen3-1.7B` (Apache 2.0, `W4A16` / `Q4_K_M` GBNF) — *schema mapping ONLY, never arithmetic!* | `ExecuTorch QNN` / `llama.cpp` Vulkan | **Hexagon NPU / Adreno GPU** | Column headers -> canonical `{savings, principal, interest, balance}` | Deterministic fallback dictionary matches standard NRLM Hindi/English register column titles if thermal headroom high. |
| **4. Financial Audit Engine** | Pure Deterministic Arithmetic & Interest Verifier (Kotlin) | Native JVM/C++ | **Oryon CPU** (<1 ms) | Normalized numeric table -> `mismatch_list[]` + exact delta | **Zero AI math hallucination:** every financial check is 100% deterministic. |
| **5. Vernacular Audit Readback** | `Kokoro-82M` (`model.int8.onnx` ~115 MB, Hindi/EN) or `Piper VITS` (~40 MB) | `sherpa-onnx` CPU | **Oryon CPU** | `mismatch_list[]` -> spoken audit alert | Reads row name + cell photo zoom so non-technical bookkeepers spot fixes fast. |

```mermaid
flowchart LR
    BIO["BiometricPrompt + KeyStore\nAES-256 SQLCipher Vault"] --> CAM["50MP CameraX Ledger Snap"]
    CAM --> GRID["OpenCV Table Grid Cropper (CPU)"]
    GRID --> OCR["PP-OCRv5 Devanagari/Latin (CPU ORT)\nPer-Cell Confidence Scores"]
    OCR --> MAP["Qwen3-1.7B GBNF Header Mapper\n(NPU/GPU - Schema Only)"]
    MAP --> MATH["Deterministic Kotlin Math Auditor\n(Row/Col Sums & Interest Rules)"]
    MATH --> UI["Amber Visual Cell Highlight\n+ One-Tap Manual Fix"]
    MATH --> TTS["Kokoro-82M / Piper Voice Readback"]
    UI --> EXP["Clean LokOS-Ready Offline JSON/CSV"]
```

#### D. Sensor Architecture (Aligned with `01_hardware_sensors_stack.md`)
- **50 MP Main Camera (`ID 0` OV50Q OIS):** High-resolution crisp capture of wide double-page handwritten registers under dim courtyard lighting (`CAMERA`).
- **3D Ultrasonic Fingerprint (`BiometricPrompt` `BIOMETRIC_STRONG`):** Secures multi-group village savings/loan data inside hardware KeyStore (`USE_BIOMETRIC`), defeating shared-phone snooping (*Saathi* gap).
- **Microphone / Speaker:** Optional `IndicConformer` voice search (*"Geeta Devi balance?"*) and vernacular audio readout.
- **No Cloud/Network Sensors Required:** Zero background location or continuous mic polling -> exceptional `HackTracker` battery/thermal score.

#### E. Offline Architecture
- **100% Airplane-Mode Native:** All models (`~1.4 GB` total including `PP-OCRv5`, `Qwen3-1.7B` Q4, `Piper`/`Kokoro`), SHG historical ledgers, and deterministic audit rules live locally in encrypted SQLCipher. Zero bank CBS integration or network call required during courtyard meetings.

#### F. Differentiation
- **Vs. LokOS DAY-NRLM:** LokOS handles online central MIS submission; *SakhiAudit* intelligently **audits physical paper books offline before data entry**.
- **Vs. Handwritten Paper + Calculator / Excel:** Eliminates multi-step re-keying errors and highlights exact row discrepancies visually and aurally in regional language.
- **Vs. Oct 2026 / OpenEnv Winners:** Zero Oct 2026 SHG overlap; explicitly separates *LLM schema understanding* from *deterministic math auditing*, guaranteeing 0% LLM arithmetic error.

#### G. Validation Plan
- **Benchmarks:** Cell digit CER/WER on 50 mock + real-format Hindi/English SHG Cash Book sheets (pen-on-paper cursive & printed grids), 100% precision/recall of planted arithmetic & interest discrepancies (`₹10–₹500` errors), end-to-end snap-to-audit time (`<3.0s` est. on iQOO 16), and zero-plaintext DB encryption check (`SelfTest`).

#### H. Product Sustainability
- **B2G / Institutional FinTech:** State Rural Livelihood Missions (SRLMs), NABARD SHG-bank linkage digitization grants, and partner MFI/cooperative banks sponsoring `Bank Sakhi` companions to lower CCL appraisal turnaround and NPA rates while preserving local SHG data ownership.

---

### Concept #4 (Rank 4 — 87/100): `OPEN-05` — **JalDrishti** *(JJM Jal Sakhi Colorimetric FTK Water-Quality Reader)*

#### A. Product Definition
- **Product Name:** **JalDrishti**
- **One-Line Pitch:** Eliminates naked-eye color-matching errors in Jal Jeevan Mission village water Field Test Kits (FTKs) using smartphone camera + ambient white-balance calibration + NavIC geotagging offline.
- **Track:** Open Innovation
- **Target Population:** **Village *Paani Samiti* women testers (`Jal Sakhis`)** across ~6 lakh Indian villages conducting routine handpump/tap surveillance for fluoride, iron, nitrate, and residual chlorine ([Jal Jeevan Mission](https://jaljeevanmission.gov.in/)).
- **Exact Persona:** *Kavita*, a `Jal Sakhi` in rural Rajasthan/Telangana testing 12 village handpumps monthly with chemical FTK vials/strips under harsh noon glare or dim indoor kitchens, logging results into WQMIS without knowing if faint color shifts breach BIS IS 10500 safe limits.
- **Concrete Problem:** Subjective human color matching under variable sunlight corrupts rural contamination records and delays district NABL lab confirmation for fluoride/nitrate hazards (`[Verified Fact]` — JJM WQMIS human-error & `PMC7542846` colorimetric quantification evidence).
- **Why It Matters:** Prevents silent chronic fluorosis and infant methemoglobinemia by flagging contaminated sources accurately at the handpump.
- **Why Underserved:** Digital photometers (Hach/LaMotte) cost ₹35,000–₹1,00,000 per kit; WQMIS accepts unverified manual dropdown entries with zero optical check or reagent-expiry verification.
- **Core Value Proposition:** **₹5 laminated reference color card + existing smartphone** -> objective CIELAB colorimetric reading, automatic reagent-expiry OCR check, and NavIC-pinned WQMIS sync queue offline. *(Strictly an FTK screening aid prioritizing district lab confirmation—not a regulatory lab assay.)*

#### B. End-to-End User Experience
1. **Reagent Bottle Expiry Gate:** `Jal Sakhi` briefly scans the FTK reagent vial/strip pouch; `PP-OCRv5` flags expired reagents immediately (`"Expired 08/2026 — do not test!"`).
2. **Guided Card-Calibrated Capture:** She places the reacted test strip/vial onto the ₹5 printed white/grey-and-scale calibration sleeve. CameraX checks ambient lux (`TYPE_LIGHT`) and **Color Temperature Sensor** / white-patch reference, rejecting direct specular glare.
3. **ROI Detection & CIELAB Regression:** `YOLO26n` crops the exact reagent pad/vial meniscus + white-balance patches -> deterministic CIELAB ($\Delta E$) polynomial/SVR regression maps normalized color to ppm band (*Safe / Borderline / Exceeds BIS Limit — Prioritize Lab Test*).
4. **NavIC Pin & Vernacular Voice Result:** Locks **NavIC L1/L5** handpump coordinates offline, speaks the result in regional voice (`Piper`), and queues a cryptographically signed local record for WQMIS sync.

#### C. AI Architecture (Aligned with `02_models_and_runtimes.md`)
| Pipeline Stage | Model / Component | Runtime & Format | Placement | Input -> Output | Failure & Uncertainty Handling |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Reagent Expiry & Label OCR** | `PaddleOCR PP-OCRv5 Mobile` (~16–30 MB) | `ONNX Runtime Mobile` (`XNNPACK`) | **Oryon CPU** (~25–65 ms est.) | Bottle label -> `{reagent_type, expiry_date}` | Refuses test if expired or illegible. |
| **2. Vial / Strip & Calibration Patch ROI** | `YOLO26n` (`2.4M` params, ~3 MB INT8) | `Qualcomm QNN / LiteRT QNN` (Fallback: GPU `ML Drift`) | **Hexagon NPU** (`1.2–1.5 ms` est.) | Camera frame -> `[(reagent_pad_bbox, white_patch_bbox, conf)]` | Prompts re-alignment if calibration card occluded or shadow crosses pad. |
| **3. White-Balance & CIELAB Estimator** | Chromatic Adaptation (Bradford/Von Kries) + Ridge/MLP Regressor | Native Kotlin/C++ / `LiteRT` | **Oryon CPU** (<2 ms) | `[RGB_pad, RGB_white_ref, CCT]` -> `{ppm_est, risk_tier, deltaE_err}` | Flags `"High Ambient Glare / Out-of-Range"` if white-patch clipping >245 or lux outside calibrated bounds. |
| **4. Vernacular Audio Guidance** | `Piper VITS` (~40 MB) | `sherpa-onnx` CPU | **Oryon CPU** | Risk tier -> spoken instruction | Never claims lab certification; instructs confirmatory district PHED sample collection on breaches. |

```mermaid
flowchart LR
    EXP["Step 1: Reagent Bottle\nPP-OCRv5 Expiry Gate"] --> CARD["Step 2: FTK Vial/Strip on Card\n50MP Cam + ALS + Color Temp"]
    CARD --> YOLO["YOLO26n INT8 (Hexagon NPU)\nPad + Reference Patch Crop"]
    YOLO --> LAB["Bradford White-Balance +\nCIELAB Regression (CPU <2ms)"]
    LAB --> NAV["NavIC L1/L5 Pin + Offline Queue\n+ Piper Vernacular Audio Alert"]
```

#### D. Sensor Architecture (Aligned with `01_hardware_sensors_stack.md`)
- **50 MP Main Camera (`ID 0` OV50Q, YUV/manual AE lock):** Captures consistent colorimetric frames without heavy beauty/HDR distortion (`CAMERA`).
- **Ambient Light Sensor (`TYPE_LIGHT`) + Color Temperature Sensor:** Verified present on iQOO 16 (`iqoo.com/my`); `TYPE_LIGHT` enforces shaded-capture bounds (e.g., `200–2,500 lux`), while physical reference card handles ISP white-balance normalization cleanly even if vendor CCT sensor is HAL-private!
- **GNSS / NavIC (`CONSTELLATION_IRNSS` L1+L5):** Logs exact rural handpump coordinates offline (`ACCESS_FINE_LOCATION`).

#### E. Offline Architecture
- **100% Airplane-Mode Functional:** All calibration curves, `YOLO26n`, `PP-OCRv5`, `Piper`, and SQLite contamination logs run without cellular signal, syncing to WQMIS only when the *Jal Sakhi* reaches town.

#### F. Differentiation
- **Vs. JJM WQMIS App:** Adds objective optical reading + expiry verification where WQMIS currently trusts unverified manual dropdowns.
- **Vs. Hach/LaMotte Photometers (₹35K–₹1L):** Achieves standardized colorimetric screening at ₹5 card cost per village.
- **Vs. Oct 2026 Winners:** Zero overlap across all 16 iQOO Oct 2026 podium projects.

#### G. Validation Plan
- **Benchmarks:** Mean absolute ppm error (`MAE`) across 5 standard fluoride/iron/chlorine concentration solutions (`0.5, 1.0, 1.5, 2.0, 3.0 ppm`) tested under indoor LED, outdoor shade, and overcast light against laboratory spectrophotometry, plus 100% expired-reagent rejection rate.

#### H. Product Sustainability
- **B2G WASH DPI Integration:** State PHED / Jal Jeevan Mission open SDK plugin for WQMIS + rural WASH NGOs (WaterAid, Arghyam) + FPO/aquaculture water-testing SaaS extensions.

---

### Concept #5 (Rank 5 — 87/100): `FIN-01` — **DhvaniKhata** *(Kirana Zero-Rental Bank-Alert Readout + Voice Udhaar + Advisory Screen Verifier)*

#### A. Product Definition
- **Product Name:** **DhvaniKhata**
- **One-Line Pitch:** Replaces ₹99–₹125/month merchant Soundboxes with a zero-fee, offline-capable local bank-SMS/notification voice readout paired with hands-free vernacular *udhaar* logging and an advisory spoofed-screen check.
- **Track:** FinTech & Commerce *(Strict Non-Control / Non-Guarantee Rule: Operates purely on merchant-consented device notifications/SMS and local camera/mic; NEVER accesses NPCI switch, core banking, or guarantees fraud prevention.)*
- **Target Population:** **Semi-urban and rural *kirana* shopkeepers, tea stalls, and pushcart vendors** (3+ crore micro-merchants) skipping ₹1,200–₹1,500/year Soundbox rentals (`[Verified Fact]` — RBI FY 2024–26 UPI volume & Soundbox fee structure).
- **Exact Persona:** *Mahesh*, a Tier-3 neighborhood *kirana* owner handling 90+ small UPI/cash sales during 6–9 PM rush hours who cannot afford two PSP Soundboxes, loses ₹500+ occasionally to fake screenshot tricks, and forgets handwritten *udhaar* entries while bagging groceries.
- **Concrete Problem:** Micro-merchants bleed thin margins to recurring Soundbox rentals, fake customer payment-confirmation screens, and unlogged credit (*udhaar*) during peak rush.
- **Why It Matters:** Saves ₹1,200–₹1,500/year per shop and stops silent daily revenue leakage across India's largest informal retail workforce.
- **Why Underserved:** Proprietary Soundboxes lock merchants into monthly rentals & lag on poor 2G/4G SIMs; Khatabook requires manual screen tapping; SMS credit alerts sit unread in cluttered inboxes.
- **Core Value Proposition:** **Zero-rental local voice readout of the merchant's own bank/UPI alerts + instant hands-free voice *udhaar* + advisory customer-screen sanity check**, running 100% locally.

#### B. End-to-End User Experience
1. **Consented Local Alert Listener:** Merchant grants Android `NotificationListenerService` (and optional local SMS filter) strictly on-device—zero SMS/financial data ever leaves the phone.
2. **Instant Regional Voice Broadcast (`<400 ms`):** When the merchant's own bank/PSP pushes a genuine credit notification (`"Credited ₹240..."`), deterministic regex + `Qwen3.5-0.8B` extracts exact amount/sender and speaks loudly via `Kokoro-82M`/`Piper`: *"₹240 prapt hue — Rajesh se."*
3. **Hands-Free Voice *Udhaar*:** While packing bags, merchant taps or speaks *"Ramesh ke khate mein 180 rupaye likh do"* -> `IndicConformer` + `Qwen3-1.7B` GBNF logs structured `{customer, amount, timestamp}` into local SQLite.
4. **Advisory Screen Cross-Check:** If a rushing buyer flashes a green payment screenshot while bank SMS is delayed, merchant snaps it -> `PP-OCRv5` checks font/timestamp/UTR against local incoming alerts and displays an **advisory amber warning** (*"No matching bank credit alert received yet — check your bank balance before releasing goods"*).

#### C. AI Architecture (Aligned with `02_models_and_runtimes.md`)
| Pipeline Stage | Model / Component | Runtime & Format | Placement | Input -> Output | Failure & Uncertainty Handling |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Bank Alert & SMS Parser** | Deterministic Bank-Template Regex + `Qwen3.5-0.8B` (`Q4_0`/NPU, ~75–100 tok/s est.) | `Qualcomm AI Hub (GenieX)` / `llama.cpp` | **Hexagon NPU / Oryon CPU** | Notification/SMS text -> `{type: credit/debit, amount, utr}` | **Zero silent credit claims:** if regex/SLM disagree or text is promo/OTP spam, remains silent rather than announcing false credit! |
| **2. Hands-Free Voice *Udhaar*** | `Silero VAD` + `IndicConformer` (INT8) + `Qwen3-1.7B` GBNF | `sherpa-onnx` + `ExecuTorch QNN` / `llama.cpp` | **Oryon CPU + NPU/GPU** | 16 kHz PCM -> `{action, customer, amount}` | Speaks back `"Added ₹180 to Ramesh—confirm?"` when ASR confidence `<0.85`. |
| **3. Advisory Screenshot Check** | `PaddleOCR PP-OCRv5 Mobile` (~25–65 ms est.) | `ONNX Runtime Mobile` | **Oryon CPU** | Customer screen photo -> `{shown_amt, utr, time}` | Cross-checks local SQLite `received_alerts`; explicitly labels *"Advisory Only — Verify in Bank App."* |
| **4. Loud Regional Readout** | `Kokoro-82M` / `Piper VITS` (`hi_IN`) | `sherpa-onnx` CPU | **Oryon CPU** | Confirmation text -> crisp audio | Boosts media/speaker stream safely in active Foreground Service (Android 17 WIU compliant). |

```mermaid
flowchart LR
    NOTIF["Consented Bank Push / SMS\n(Local NotificationListener)"] --> PARSE["Deterministic Regex + Qwen3.5-0.8B\n(NPU/CPU - Strict Credit Filter)"]
    PARSE --> DB["Encrypted Local SQLite Ledger"]
    PARSE --> TTS["Kokoro-82M / Piper Loud Readout\n('₹240 received from Rajesh')"]
    MIC["Mic: IndicConformer + Qwen3-1.7B\nHands-Free Voice Udhaar"] --> DB
    CAM["50MP Cam: PP-OCRv5\nAdvisory UTR/Screen Cross-Check"] --> COMP["Compare vs. Local Alert Log\n(Advisory Warning Only)"]
    DB --> COMP
```

#### D. Sensor Architecture (Aligned with `01_hardware_sensors_stack.md`)
- **Microphone & Speaker (`RECORD_AUDIO` + `FOREGROUND_SERVICE_MICROPHONE`):** Push-to-talk or wake-gated voice *udhaar*; active foreground mode complies with Android 17 Background Audio Hardening.
- **50 MP Rear Camera (`ID 0`):** Occasional screenshot/paper-bill verification (`CAMERA`).
- **OS APIs:** `NotificationListenerService` + optional `READ_SMS` (note: Google Play restricts `READ_SMS` unless core financial/default handler—`NotificationListenerService` on bank/UPI app notifications works cleanly without `READ_SMS` policy rejection!).

#### E. Offline Architecture
- **100% Local Processing:** All ASR, SLM, OCR, TTS, and SQLite *udhaar* ledgers execute purely on-device with zero external server dependency (only telecom carrier SMS/PSP push delivery is external).

#### F. Differentiation
- **Vs. Paytm/PhonePe Soundbox:** ₹0 monthly fee, works across *all* banks/UPI apps unified, and adds voice *udhaar* + advisory screen checks.
- **Vs. Khatabook / Vyapar:** Zero typing required during rush-hour checkout.
- **Vs. Oct 2026 Winners (*Kavach*/*Nazar*):** Targets **micro-merchant checkout revenue & *udhaar* ledger**, not consumer incoming scam-call blocking.

#### G. Validation Plan
- **Benchmarks:** `>=99%` precision rejecting bank OTP/promo/debit SMS spoofs (0% false credit announcements across 100 tricky spam/debit test messages), `<500 ms` notification-to-voice-readout latency, `<10%` WER on noisy market Hindi *udhaar* commands, and 100% UTR mismatch flagging on spoofed test screenshots.

#### H. Product Sustainability
- **B2C Freemium + Embedded MSME Commerce:** Free core voice-readout + local *udhaar*; optional paid cloud encrypted backup, GST export pack (₹49/month), and wholesale distributor credit-scoring opt-in.

---

## Section 5: Adversarial Self-Challenge (Rule 17) & Single #1 Winner Selection

Before locking our final recommendation for the **30-hour Bengaluru Grand Finale on iQOO 16**, we ruthlessly attack our **Top 2 candidates (`EDU-02` *SparshGraph* vs. `EDU-04` *KushalSetu*)**—plus cross-check **`OPEN-05` *JalDrishti***—to expose every potential failure mode.

### 5.1 Adversarial Stress-Test of Top 2 Candidates

#### Attacking #1 Candidate: `EDU-02` (*SparshGraph* — Blind STEM Spatial-Haptic Diagram Explorer)
1. **Attack 1 — VLM Spatial Coordinate Hallucination:** *Can a 2B–4B quantized VLM (`Gemma-4-E2B-it` / `Qwen3.5-2B`) reliably output exact pixel coordinates of triangle vertices, circuit resistors, and curve intersections?*
   - **Adversarial Verdict:** **NO — pure end-to-end VLMs fail on exact pixel coordinates!** If a blind student drags a finger across `(x=420, y=680)` and the VLM hallucinated the vertex at `(x=510, y=620)`, the haptic feedback teaches *wrong* geometry!
   - **Architectural Countermeasure:** *SparshGraph* **NEVER** trusts VLM pixel coordinates! OpenCV deterministic edge/line/junction vectorization (`HoughLinesP`, contour/skeleton graph) + `PP-OCRv5` exact bounding boxes supply **100% pixel-accurate geometry**, while the VLM only maps *semantic labels and logical topology* onto those real detected primitives!
2. **Attack 2 — TalkBack Touch-Exploration Hijack on Android 17:** *When TalkBack is active for a blind user, Android intercepts single-finger drags for linear item navigation—won't that break finger-sweep haptic tracing?*
   - **Adversarial Verdict:** **CRITICAL UX TRAP** if ignored!
   - **Architectural Countermeasure:** Standard Android `AccessibilityDelegate` + `requestDisallowInterceptTouchEvent` inside a dedicated custom `DiagramExploreView` (modeled on Android's native Explore-by-Touch override / custom `AccessibilityNodeProvider`) cleanly yields direct raw `MotionEvent` `(x, y)` coordinates while preserving TalkBack double-tap exit controls!
3. **Attack 3 — Day-0 `SM8975` Hexagon NPU Toolchain Mismatch (`01`):** *What if `LiteRT` prebuilt NPU modules (currently documented up to `v81`/`SM8850`) fail to initialize on Dec 26 loaned iQOO 16 (`SM8975`)?*
   - **Architectural Countermeasure:** Build and verify **Adreno 850 OpenCL (`LiteRT ML Drift`)** and `llama.cpp` Vulkan/OpenCL as primary/instant-fallback paths alongside QNN HTP (`01` Builder Takeaway #3)—requiring zero NPU panic during the 30-hour sprint.
4. **Attack 4 — HackTracker Battery & Thermal Scoring (10/100 pts):** *Won't VLM + OCR + TTS overheat the phone?*
   - **Adversarial Verdict:** **Low risk** because *SparshGraph* uses **single-shot capture** (camera ISP sleeps 95% of the time!) and runs `OpenCV` + `X+Z linear haptics` at `<1 W` during exploration, avoiding the continuous-camera thermal cliff (`5–8 W`) that hurts *SecondSense*-style video streamers!

#### Attacking #2 Candidate: `EDU-04` (*KushalSetu* — ITI Welding & Electrical Coach)
1. **Attack 1 — Specular Metal Glare & Domain Shift on Cooled Welds:** *Will a `YOLO26n` model trained on public maritime/lab weld datasets (`Adapt-WeldNet`) generalize to messy beginner SMAW stick welds on rusty scrap steel under Bengaluru hall fluorescent lights?*
   - **Adversarial Verdict:** **HIGH RISK in 30 hours!** Public datasets (*WeldPrompt*/*Adapt-WeldNet*) feature clean studio/maritime TIG/MIG plates; handheld smartphone photos of wire-brushed mild-steel SMAW beads suffer severe metallic specular glare that mimics porosity!
2. **Attack 2 — Physical Workshop Safety & Liability:** *Clip-mounting a loaned ₹60K+ iQOO 16 onto an electrode holder or bringing it near electrical panels creates real-world liability confusion.* Even with "cold-pass only" disclaimers, judges may question physical practicality of strapping a flagship phone to a dummy stinger vs. a ₹1,000 clip-on IMU puck.
3. **Attack 3 — Stage Prop Logistics in 30 Hours:** Requires bringing welded metal coupons, dummy electrode holder, and breadboards to Bengaluru finale tables—higher physical demo fragility than drawing/printing any NCERT STEM diagram on paper!

#### Cross-Checking #4 Candidate: `OPEN-05` (*JalDrishti* — JJM Water FTK Reader)
- **Strengths:** Zero CDSCO medical-device risk, physical water strips + Color Temp Sensor + NavIC demo is crisp.
- **Weakness vs. `EDU-02`:** Requires carrying physical chemical FTK reagents/calibrated fluoride/iron solutions onto the Bengaluru stage, and CIELAB calibration curves vary slightly across different commercial FTK reagent brands if not pre-calibrated in advance.

---

### 5.2 Final Decision: Single #1 Overall Recommendation

> **🏆 RECOMMENDED #1 WINNER FOR iQOO BUILDERS CUP 2026:**  
> **`EDU-02` — *SparshGraph* (Track: Smart Education | Score: 91/100)**  
> *(Strongest Backup / Runner-Up if team prefers FinTech DPI: `FIN-04` **SakhiAudit** — 88/100, or `EDU-04` **KushalSetu** — 89/100 if physical weld coupons are prepared beforehand.)*

#### Why *SparshGraph* Wins the Dec 26–27 Bengaluru Grand Finale:
1. **Maximizes All 60/100 On-Phone & `HackTracker` Points Safely:** Exercises **5 distinct iQOO 16 subsystems** simultaneously (**50 MP OV50Q Camera + 165 Hz Capacitive Touch + X+Z Dual-Axis Linear Motor + Mic/Stereo Speakers + Hexagon NPU/Adreno 850 GPU**), yet **avoids continuous camera thermal throttling** because capture is single-shot!
2. **Zero Overlap with Oct 2026 iQOO Winners:** Completely distinct from *SecondSense* (walking obstacle cane), *Chanakya* (ALS eye-gaze), *The Alchemist* (autistic speech), and *AccessLens* (lanyard object memory).
3. **Zero Clinical/Regulatory/Impossible-Data Blockers:** Unlike HealthTech (`HLTH-01..06`, CDSCO Class B/C SaMD) or unscripted tribal ASR (`EDU-01`), *SparshGraph* uses 100% available, Apache-2.0 / open models (`PP-OCRv5` + `OpenCV` + `Gemma-4-E2B-it` / `Qwen3.5-2B` + `Moonshine-Base` + `Piper`), requires zero clinical trials, and leaks zero data.
4. **Unforgettable Blindfolded Judge Stage Demo:** Hand a blindfolded judge any fresh hand-drawn geometry triangle or electrical circuit on paper -> 1 shutter snap in **100% airplane mode** -> watch them **trace the exact lines via X+Z haptic ticks**, hear vertex stereo coordinates, and ask *"What is the resistance between A and C?"* aloud.
5. **Clear 30-Hour Bengaluru Buildability Blueprint:**
   - *Hours 0–8 (Round 2 / Day 1):* OpenCV edge/junction vectorizer + `PP-OCRv5` ONNX CPU + custom `DiagramExploreView` (`MotionEvent` -> `VibrationEffect` + stereo sine earcon).
   - *Hours 8–18:* Integrate `Gemma-4-E2B-it` (`LiteRT-LM` GPU `ML Drift` primary + QNN NPU check) with GBNF topology validator + `Moonshine-Base` / `Piper` voice Q&A.
   - *Hours 18–26:* TalkBack accessibility passthrough polish, `getThermalHeadroom(10)` throttling, SQLCipher vault, and latency tuning (`<3.5s` snap-to-explore).
   - *Hours 26–30:* Stress-test on 20 NCERT geometry/circuit/graph sheets in airplane mode + verify clean `HackTracker` thermal/battery telemetry.
