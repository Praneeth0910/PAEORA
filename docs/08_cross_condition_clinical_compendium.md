# 08 — Cross-Condition Clinical Compendium (5 Neurological Cohorts)

**Epistemic Tagging Legend:** `[Established Clinical Evidence]` · `[Preliminary Research]` · `[Technical Benchmark]` · `[Engineering Estimate]` · `[Regulatory Framework]`

> **Clinical Scope & Regulatory Posture:** NEUROSYNC is a **non-diagnostic physiotherapy-adjunct and longitudinal self-tracking companion**. Cohort tags (PD, ET, PSP/MSA/CBS, Post-Stroke, Cerebellar Ataxia) are **clinician-entered or caregiver-selected at onboarding**—the application never diagnoses or differentially assigns clinical labels autonomously.

---

## 1. Cross-Condition Applicability Matrix (`fig11` Locked Contract)

The matrix below enforces a 1:1 mapping with [fig11_cross_condition_biomarker_heatmap.png](../research_proofs/fig11_cross_condition_biomarker_heatmap.png) across **5 Neurological Conditions × 6 NEUROSYNC Modules** using the exact five-tier applicability taxonomy:
1. **`Primary / Established`** — Core intended indication backed by RCTs/meta-analyses or validated digital benchmarks.
2. **`Validated Extension`** — Supported by primary digital/clinical studies in that cohort with condition-specific calibration.
3. **`Seated-Only / Guarded`** — Permitted strictly in seated posture or under direct caregiver/wall-adjacent gating.
4. **`Adjunct / Non-Motor`** — Longitudinal non-motor, cognitive, sleep, GI, or autonomic cardiovascular context tracking.
5. **`Not Indicated / Contraindicated Standing`** — Either clinically non-applicable or unsafe due to severe fall/orthostatic hazard.

| Condition | Mod 1: Adaptive RAS | Mod 2: Support-Gated Rehab | Mod 3: 165 Hz Spiral / Tremor | Mod 4: Bradykinesia & Voice | Mod 5: Gait / FOG / Wall Balance | Mod 6: Cognitive / GI / Sleep / PPG |
|---|---|---|---|---|---|---|
| **Parkinson's Disease (PD)** | `Primary / Established` | `Primary / Established` *(Seated-Only H&Y IV–V)* | `Primary / Established` | `Primary / Established` | `Primary / Established` *(Seated-Only H&Y IV–V)* | `Primary / Established` |
| **Essential Tremor (ET)** | `Not Indicated / Contraindicated Standing` | `Seated-Only / Guarded` | `Primary / Established` | `Validated Extension` | `Seated-Only / Guarded` | `Adjunct / Non-Motor` |
| **Atypical Parkinsonism (PSP/MSA/CBS)** | `Seated-Only / Guarded` | `Seated-Only / Guarded` *(Standing locked; eye-level & OH gate)* | `Validated Extension` | `Validated Extension` | `Not Indicated / Contraindicated Standing` | `Adjunct / Non-Motor` |
| **Post-Stroke Rehab** | `Primary / Established` | `Seated-Only / Guarded` | `Validated Extension` | `Validated Extension` | `Validated Extension` | `Adjunct / Non-Motor` |
| **Cerebellar Ataxia** | `Seated-Only / Guarded` | `Seated-Only / Guarded` | `Validated Extension` | `Validated Extension` | `Seated-Only / Guarded` | `Adjunct / Non-Motor` |

![Cross-Condition Clinical Applicability & Biomarker Heatmap](../research_proofs/fig11_cross_condition_biomarker_heatmap.png)

---

## 2. Detailed Cohort-by-Cohort Clinical Reviews

### 2.1 Parkinson's Disease (PD — Idiopathic & Early-Onset PD)
- **Core Phenotype:** Asymmetric onset bradykinesia (`MDS-UPDRS 3.4` decrement and velocity halts), **4–6 Hz resting / re-emergent tremor**, progressive micrographia (`β_micro < 0`), hypophonia / hypokinetic dysarthria (`Ramig et al., 2018, PMID: 30264896`), Freezing of Gait (3–8 Hz trembling band over 0.5–3 Hz locomotor power; `Moore et al., 2008, PMID: 17928063`), and prodromal/autonomic non-motor features (constipation `OR = 2.27`, `Adams-Carr et al., 2016, PMID: 26345189`; sleep fragmentation `Mijnsbergen et al., 2026, PMID: 42425997`) `[Established Clinical Evidence]`.
- **Indian EOPD Relevance:** `40–45%` of Indian PD patients experience onset between ages 22–49 (`Prasad et al., 2022, PMID: 36410307`), requiring discreet, workplace-viable `X+Z` haptic RAS and `<90 s/day` self-tracking `[Established Clinical Evidence]`.
- **NEUROSYNC Protocol:** Full 6-module workflow for H&Y I–II.5; caregiver-assisted wall-adjacent Mode 5A and Mod 2 support gating for H&Y III; **hard seated-only lock for H&Y IV–V or recurrent unexplained fallers** (`Allen et al., 2013, PMID: 23533953`).

### 2.2 Essential Tremor (ET)
- **Verified Evidence Base (6 Studies):**
  1. **Bhatia et al. (2018)**, *Mov. Disord.*, 33(1):75–87 (`PMID: 29193359` / `DOI: 10.1002/mds.27121`) `[Established Clinical Evidence]`: MDS Consensus Tremor Classification defining ET as isolated bilateral upper-limb **action tremor (postural & kinetic, 4–12 Hz)** of ≥3 years duration without bradykinesia, rigidity, or dystonia.
  2. **Romero et al. (2018)** (*NetMD*), *J. Neurosci. Methods*, 303:95–102 (`PMID: 29481820` / `DOI: 10.1016/j.jneumeth.2018.02.015`) `[Preliminary Research]`: `n = 34` ET (`82` sessions) using smartphone + smartwatch gyroscope correlated strongly with clinical FTM-TRS (`ρ = 0.738`, 1-year test-retest `ICC = 0.95`).
  3. **Barrantes et al. (2017)**, *PLoS ONE*, 12(8):e0183843 (`PMID: 28841694` / `PMC5571972` / `DOI: 10.1371/journal.pone.0183843`) `[Preliminary Research]`: Hand-dorsum smartphone accelerometry (30 s rest + outstretched posture) separated tremor vs. non-tremor with **`97.96%` sensitivity / `83.3%` specificity**, and differentiated PD vs. ET at **`84.38%` accuracy**.
  4. **Elble & Ellenbogen (2017)**, *Tremor Other Hyperkinet. Mov.*, 7:481 (`PMID: 28966878` / `PMC5618112` / `DOI: 10.7916/D89S20H7`) `[Preliminary Research]`: Digitizing tablet Archimedes spiral spectral/spatial metrics correlated with clinical FTM-TRS ratings at **`r = 0.94`** with comparable minimum detectable change.
  5. **Wang et al. (2025)**, *Mov. Disord. Clin. Pract.*, 12(11):1742–1755 (`PMID: 40776580` / `DOI: 10.1002/mdc3.70278`) `[Established Clinical Evidence]`: Scoping review of **120 studies** confirming reliability and clinical responsiveness of Digitized Archimedes Spiral Drawing Tests (DAST) in ET and PD.
  6. **Calvo & Ferrara (2021)**, *BMC Neurol.*, 21:444 (`PMID: 34809610`) `[Preliminary Research]`: `n = 59` cohort demonstrating smartphone accelerometry cleanly separates 13–18 Hz primary orthostatic tremor from lower-frequency ET/PD/Ataxia (`83%` sens / `100%` spec).
- **NEUROSYNC Adaptations:** Mod 3 measures **6–10 Hz kinetic spectral peak + directional spiral axis** (unidirectional oscillation axis typical of ET vs. progressive radial shrinkage in PD); Mod 4 tracks seated vocal tremor (`F0` oscillation) and confirms **absence of finger-tap amplitude decrement**; Mod 1 gait RAS is disabled (`Not Indicated`).

### 2.3 Atypical Parkinsonism (PSP, MSA, CBS/CBD)
- **Verified Evidence Base (11 Studies across PSP, MSA & CBS):**
  1. **Höglinger et al. (2017)**, *Mov. Disord.*, 32(6):853–864 (`PMID: 28467028` / `DOI: 10.1002/mds.26987`) `[Established Clinical Evidence]`: MDS-PSP criteria highlighting **postural instability with repeated unprovoked falls within 3 years** and **vertical supranuclear gaze palsy**.
  2. **Sharma et al. (2023)**, *BMC Neurol.*, 23:434 (`PMID: 38082255` / `DOI: 10.1186/s12883-023-03466-2`) `[Preliminary Research]`: Remote at-home wearable inertial gait assessments successfully quantified distinct mobility impairments in **PSP vs. PD**.
  3. **Slade et al. (2020)**, *Clin. Rehabil.*, 34(1):23–33 (`PMID: 31559853` / `DOI: 10.1177/0269215519877235`) `[Established Clinical Evidence]`: Systematic review of exercise/PT in PSP noting early fall vulnerability requires structured safety modifications.
  4. **Clerici et al. (2017)**, *PLoS ONE*, 12(2):e0170927 (`PMID: 28158197` / `DOI: 10.1371/journal.pone.0170927`) `[Preliminary Research]`: Multidisciplinary rehabilitation in PSP improved gait/balance metrics under close supervision.
  5. **Wittwer et al. (2019)**, *Front. Neurol.*, 10:116 (`PMID: 30837939` / `PMC6389624` / `DOI: 10.3389/fneur.2019.00116`) `[Preliminary Research]`: Feasibility trial of a **home-based music-cued movement program** in PSP supporting guarded auditory cueing.
  6. **Wenning et al. (2022)**, *Mov. Disord.*, 37(6):1131–1148 (`PMID: 35445419` / `DOI: 10.1002/mds.29005`) `[Established Clinical Evidence]`: MDS-MSA diagnostic criteria codifying **neurogenic orthostatic hypotension (≥20/10 mmHg BP drop)** and early autonomic/cerebellar-parkinsonian overlap.
  7. **Fanciulli & Wenning (2015)**, *N. Engl. J. Med.*, 372(3):249–263 (`PMID: 25587949` / `DOI: 10.1056/NEJMra1311488`) & **Poewe et al. (2022)**, *Nat. Rev. Dis. Primers*, 8(1):56 (`PMID: 36008429` / `DOI: 10.1038/s41572-022-00382-6`) `[Established Clinical Evidence]`: Reviews detailing MSA **stridor, dysarthria, RBD, and severe syncopal fall risk** from orthostatic hypotension.
  8. **Raccagni et al. (2021)**, *J. Neurol.*, 268(7):2441–2449 (`PMID: 33382439` / `DOI: 10.1007/s00415-020-10355-y`) `[Preliminary Research]`: Instrumented gait analysis proving **MSA exhibits significantly higher gait variability** than PD, linked directly to fall risk.
  9. **Armstrong et al. (2013)**, *Neurology*, 80(5):496–503 (`PMID: 23359374` / `DOI: 10.1212/WNL.0b013e31827f0fd1`) & **Fusco et al. (2018)**, *Neurocase*, 24(3):156–160 (`PMID: 30015554` / `DOI: 10.1080/13554794.2018.1499938`) `[Established / Preliminary]`: CBD/CBS criteria (markedly asymmetric **limb apraxia, cortical myoclonus, alien limb**) and feasibility of seated videogame-feedback bilateral upper-limb training.
- **Mandatory Cohort Safety Rules:**
  - **Standing Contraindicated by Default:** Mod 2 *standing reach* is hard-locked (permitting only Mod 2 *seated eye-level* upper-limb tasks under `Seated-Only / Guarded`, `Fusco et al., 2018`), and Mod 5 standing balance is `Not Indicated / Contraindicated Standing` due to early unprovoked backward falls in PSP and syncopal OH in MSA.
  - **PSP Eye-Level UI Rule:** All visual prompts and targets render in the **upper eye-level display region**; downward floor/gaze-shift prompts are forbidden due to vertical supranuclear gaze palsy.
  - **MSA Orthostatic Gate:** Every session opens with a mandatory **2-tap orthostatic symptom check** (*"Dizzy, lightheaded, or coat-hanger neck pain right now?"*) before even seated postural transitions; positive answers trigger rest + clinician/caregiver alert.

### 2.4 Post-Stroke Rehabilitation
- **Verified Evidence Base (5 Studies):**
  1. **Wang et al. (2022)**, *Front. Neurosci.*, 16:1043575 (`PMID: 36466174` / `DOI: 10.3389/fnins.2022.1043575`) `[Established Clinical Evidence]`: Systematic review and meta-analysis of RCTs demonstrating **RAS significantly improves gait velocity, stride/step length, cadence, and balance** after stroke.
  2. **Sun et al. (2024)**, *Annu. Int. Conf. IEEE Eng. Med. Biol. Soc. (EMBC)* (`PMID: 40039724` / `DOI: 10.1109/EMBC53108.2024.10782193`) `[Preliminary Research]`: `n = 19` post-stroke unsupervised smartphone gait ML validated against gold-standard Vicon motion capture (**`R² = 0.99`, `100%` abnormal-gait classification accuracy**) and strongly correlated with Lower-Limb Fugl-Meyer (FMA-LE) scores.
  3. **Austin et al. (2023)**, *J. NeuroEng. Rehabil.*, 20(1):115 (`PMID: 37658432` / `DOI: 10.1186/s12984-023-01240-6`) `[Preliminary Research]`: Validated consumer touchscreen tablet measurement of upper-limb sensorimotor behavior in chronic stroke vs. controls.
  4. **Austin et al. (2024)**, *PLoS ONE*, 19(11):e0311773 (`PMID: 39556594` / `PMC11573164` / `DOI: 10.1371/journal.pone.0311773`) `[Preliminary Research]`: Demonstrated tablet-based spatial/temporal tracking quantifies complex upper-limb deficits and motor recovery trajectories in chronic stroke.
  5. **Mollà-Casanova et al. (2021)**, *J. NeuroEng. Rehabil.*, 18(1):54 (`PMID: 33892763` / `PMC8066975` / `DOI: 10.1186/s12984-021-00865-9`) `[Preliminary Research]`: Demonstrated validity, reliability, and severity sensitivity of a multi-touch mobile app for **hand mobility and finger-tapping coordination** after stroke.
- **Mandatory Cohort Adaptations:**
  - **Unilateral Paretic-vs-Nonparetic Calibration:** Modules 3, 4, and 5 compute intra-individual asymmetry indices normalizing the **paretic limb against the patient's own non-paretic baseline** rather than symmetric PD normative thresholds.
  - **Aphasia Voice-Command Fallback:** Expressive/receptive aphasia must never block usage; all Mod 4 / UX voice prompts auto-enable **parallel large-pill touch icons (`≥64 dp`)** so speech is optional.

### 2.5 Cerebellar Ataxia
- **Verified Evidence Base (6 Studies):**
  1. **Calvo & Ferrara (2021)**, *BMC Neurol.*, 21:444 (`PMID: 34809610`) `[Preliminary Research]`: `n = 59` cohort (including spinocerebellar and sensory ataxia) showing smartphone accelerometry separates 13–18 Hz OT from lower-frequency ataxia/PD/ET sway (`83%` sens / `100%` spec).
  2. **Shah et al. (2021)**, *Mov. Disord.*, 36(12):2922–2931 (`PMID: 34424581` / `DOI: 10.1002/mds.28740`) `[Preliminary Research]`: Wearable inertial sensors quantified **double-support time variability and toe-out angle variability** in spinocerebellar ataxia (SCA), tracking disease severity.
  3. **Winser et al. (2023)**, *Physiother. Theory Pract.*, 39(7):1355–1375 (`PMID: 35212247` / `DOI: 10.1080/09593985.2022.2037115`) `[Established Clinical Evidence]`: Meta-analysis confirming therapeutic exercise significantly improves **SARA disease severity, balance, and functional independence** in cerebellar ataxia.
  4. **Marquer et al. (2014)**, *Ann. Phys. Rehabil. Med.*, 57(2):67–78 (`PMID: 24582474` / `DOI: 10.1016/j.rehab.2014.01.002`) `[Established Clinical Evidence]`: Systematic review showing SARA scores load heavily on gait and postural stability, supporting targeted balance/coordination rehabilitation.
  5. **Milne et al. (2017)**, *Neurorehabil. Neural Repair*, 31(7):609–622 (`PMID: 28595509` / `DOI: 10.1177/1545968317711917`) `[Established Clinical Evidence]`: Systematic review demonstrating intensive coordination, biofeedback, and gait rehabilitation benefits in genetic degenerative ataxias.
  6. **Leonardi et al. (2017)**, *Neurol. Sci.*, 38(3):459–463 (`PMID: 28039539` / `DOI: 10.1007/s10072-016-2800-x`) `[Preliminary Research]`: Pilot open-label study using wearable proprioceptive mechanical vibrations + inertial gait evaluation in hereditary cerebellar ataxia.
- **Mandatory Cohort Adaptations:**
  - **Irregular-Cadence False-FOG Mitigation:** Ataxic gait exhibits wide step-to-step timing variance that can inflate high-frequency energy ratios. Under the Cerebellar Ataxia profile, NEUROSYNC **disables standard PD Moore Freeze-Index false triggers** unless *both* a narrowband `3–8 Hz` trembling-in-place peak *and* concurrent locomotor (`0.5–3 Hz`) forward-power collapse occur; primary tracking instead logs **stride-time CV, double-support variability, and 165 Hz spiral radial overshoot / normalized jerk $J_{\text{norm}}$** (`Teulings et al., 1997, PMID: 9225749`).
  - **Guarded Pacing & Wall-Adjacent Mode:** Aggressive `+10–20%` RAS speed-ups are disabled; Mode 5A/5B standing sway operates strictly **wall-adjacent with caregiver oversight**.

---

## 3. Differential Biomarker Signatures & Clinician Red-Flag Triggers

| Biomarker Domain | Parkinson's Disease (PD) | Essential Tremor (ET) | Atypical (PSP/MSA/CBS) | Post-Stroke | Cerebellar Ataxia |
|---|---|---|---|---|---|
| **Tremor / Oscillation (`Mod 3/4/5`)** | `4–6 Hz` resting / re-emergent (`SNR ≥ 12 dB`) | `6–10 Hz` kinetic/postural; directional spiral axis | Irregular action/postural or cortical **myoclonus** (CBS) | Usually absent (spastic clonus if upper motor) | `3–5 Hz` **intention tremor** peaking at target approach |
| **165 Hz Spiral & Jerk (`Mod 3`)** | Progressive negative radial slope ($\beta_{\text{micro}} < 0$), elevated $J_{\text{norm}}$ | Preserved size; high-frequency sinusoidal radial oscillation | Asymmetric **apraxic** stroke fragmentation (CBS) or small rigid loops (PSP) | Unilateral paretic trajectory slowing vs. intact side | **Radial overshoot / dysmetria** (`e_k` spikes) & very high $J_{\text{norm}}$ |
| **Gait & Balance (`Mod 5`)** | Shuffling, reduced stride, `3–8 Hz` FOG, ML/AP sway | Near-normal gait (mild tandem ataxia in late ET) | Severe early backward retropulsion (PSP), high stride variability (MSA) | Hemiparetic **step asymmetry** & circumduction | Wide-based, erratic stride-time CV & multi-directional trunk sway |
| **Voice (`Mod 4`)** | Monopitch, monoloudness (**hypophonia** at 30 cm), low HNR | **Vocal tremor** (`4–8 Hz` $F_0$ modulation) | Severe strained/stridor dysarthria (MSA) or palilalia (PSP) | Dysarthria or **aphasia** (use touch fallback) | **Scanning dysarthria** (irregular syllable/amplitude intervals) |

### Red-Flag Clinician Escalation Triggers (Non-Diagnostic Safety Prompts)
NEUROSYNC surfaces a calm *"Share This Trend With Your Neurologist"* card (never diagnostic) when longitudinal logs cross any safety boundary:
- **Repeated Mode 5A/5B Auto-Aborts** (`≥2` wobble/wall-reach events in 7 days) → Prompt seated-only lock + caregiver/clinician fall-risk review.
- **New Orthostatic Symptoms (MSA/PD):** Repeated dizziness/lightheadedness check-ins → Prompt seated hydration/BP check with physician.
- **Acute Unilateral Motor Drop (`Post-Stroke / General`):** Sudden `>30%` abrupt session-to-session paretic decline or new slurred speech → Prompt urgent medical evaluation (`FAST` safety reminder).
- **Inspiratory Stridor / Severe Dysphonia Trend (MSA):** Rapid HNR/loudness collapse → Recommend ENT/neurology airway & swallow review.

---

## References

1. Adams-Carr KL, Bestwick JP, Shribman S, Lees AJ, Schrag A, Noyce AJ (2016). Constipation preceding Parkinson's disease: a systematic review and meta-analysis. *Journal of Neurology, Neurosurgery & Psychiatry*, 87(7):710–716. [PMID: 26345189 | DOI: 10.1136/jnnp-2015-311680]
2. Allen NE, Schwarzel AK, Canning CG (2013). Recurrent falls in Parkinson's disease: a systematic review. *Parkinson's Disease*, 2013:906274. [PMID: 23533953]
3. Armstrong MJ, Litvan I, Lang AE, Bak TH, Bhatia KP, Borroni B, et al. (2013). Criteria for the diagnosis of corticobasal degeneration. *Neurology*, 80(5):496–503. [PMID: 23359374 | DOI: 10.1212/WNL.0b013e31827f0fd1]
4. Austin DS, Dixon MJ, Tulimieri DT, Cashaback JGA, Semrau JA (2023). Validating the measurement of upper limb sensorimotor behavior utilizing a tablet in neurologically intact controls and individuals with chronic stroke. *Journal of NeuroEngineering and Rehabilitation*, 20(1):115. [PMID: 37658432 | DOI: 10.1186/s12984-023-01240-6]
5. Austin DS, Dixon MJ, Hoh JE, Tulimieri DT, Cashaback JGA, Semrau JA (2024). Using a tablet to understand the spatial and temporal characteristics of complex upper limb movements in chronic stroke. *PLoS ONE*, 19(11):e0311773. [PMID: 39556594 | PMCID: PMC11573164 | DOI: 10.1371/journal.pone.0311773]
6. Barrantes S, Sánchez Egea AJ, Morales HA, Martí MJ, Compta Y, Valldeoriola F, et al. (2017). Differential diagnosis between Parkinson's disease and essential tremor using the smartphone's accelerometer. *PLoS ONE*, 12(8):e0183843. [PMID: 28841694 | PMCID: PMC5571972 | DOI: 10.1371/journal.pone.0183843]
7. Bhatia KP, Bain P, Bajaj N, Elble RJ, Hallett M, Louis ED, et al. (2018). Consensus Statement on the classification of tremors. From the task force on tremor of the International Parkinson and Movement Disorder Society. *Movement Disorders*, 33(1):75–87. [PMID: 29193359 | DOI: 10.1002/mds.27121]
8. Calvo NE, Ferrara JM (2021). Diagnosis of orthostatic tremor using smartphone accelerometry. *BMC Neurology*, 21:444. [PMID: 34809610]
9. Clerici I, Ferrazzoli D, Maestri R, Bossio F, Zivi I, Canesi M, Pezzoli G, Frazzitta G (2017). Rehabilitation in progressive supranuclear palsy: Effectiveness of two multidisciplinary treatments. *PLoS ONE*, 12(2):e0170927. [PMID: 28158197 | DOI: 10.1371/journal.pone.0170927]
10. Elble RJ, Ellenbogen A (2017). Digitizing Tablet and Fahn-Tolosa-Marín Ratings of Archimedes Spirals have Comparable Minimum Detectable Change in Essential Tremor. *Tremor and Other Hyperkinetic Movements*, 7:481. [PMID: 28966878 | PMCID: PMC5618112 | DOI: 10.7916/D89S20H7]
11. Fanciulli A, Wenning GK (2015). Multiple-system atrophy. *The New England Journal of Medicine*, 372(3):249–263. [PMID: 25587949 | DOI: 10.1056/NEJMra1311488]
12. Fusco FR, Iosa M, Fusco A, Paolucci S, Morone G (2018). Bilateral upper limb rehabilitation with videogame-based feedback in corticobasal degeneration: a case reports study. *Neurocase*, 24(3):156–160. [PMID: 30015554 | DOI: 10.1080/13554794.2018.1499938]
13. Höglinger GU, Respondek G, Stamelou M, Kurz C, Josephs KA, Lang AE, et al. (2017). Clinical diagnosis of progressive supranuclear palsy: The movement disorder society criteria. *Movement Disorders*, 32(6):853–864. [PMID: 28467028 | DOI: 10.1002/mds.26987]
14. Leonardi L, Aceto MG, Marcotulli C, Arcuria G, Serrao M, Pierelli F, et al. (2017). A wearable proprioceptive stabilizer for rehabilitation of limb and gait ataxia in hereditary cerebellar ataxias: a pilot open-labeled study. *Neurological Sciences*, 38(3):459–463. [PMID: 28039539 | DOI: 10.1007/s10072-016-2800-x]
15. Marquer A, Barbieri G, Pérennou D (2014). The assessment and treatment of postural disorders in cerebellar ataxia: A systematic review. *Annals of Physical and Rehabilitation Medicine*, 57(2):67–78. [PMID: 24582474 | DOI: 10.1016/j.rehab.2014.01.002]
16. Mijnsbergen MD, et al. (2026). Monitoring nocturnal movement and sleep in Parkinson's disease: a systematic review of movement sensors. *npj Parkinson's Disease*, 12(1):268. [PMID: 42425997 | PMCID: PMC13724711 | DOI: 10.1038/s41531-026-01431-7]
17. Milne SC, Corben LA, Georgiou-Karistianis N, Delatycki MB, Yiu EM (2017). Rehabilitation for Individuals With Genetic Degenerative Ataxia: A Systematic Review. *Neurorehabilitation and Neural Repair*, 31(7):609–622. [PMID: 28595509 | DOI: 10.1177/1545968317711917]
18. Mollà-Casanova S, Llorens R, Borrego A, Salinas-Martínez B, Serra-Añó P (2021). Validity, reliability, and sensitivity to motor impairment severity of a multi-touch app designed to assess hand mobility, coordination, and function after stroke. *Journal of NeuroEngineering and Rehabilitation*, 18(1):54. [PMID: 33892763 | PMCID: PMC8066975 | DOI: 10.1186/s12984-021-00865-9]
19. Moore ST, MacDougall HG, Ondo WG (2008). Ambulatory monitoring of freezing of gait in Parkinson's disease. *Journal of Neuroscience Methods*, 167(2):340–348. [PMID: 17928063]
20. Poewe W, Stankovic I, Halliday G, Meissner WG, Wenning GK, Pellecchia MT, et al. (2022). Multiple system atrophy. *Nature Reviews Disease Primers*, 8(1):56. [PMID: 36008429 | DOI: 10.1038/s41572-022-00382-6]
21. Prasad S, Rakesh K, Kamble N, Holla VV, Mailankody P, Lenka A, et al. (2022). Early onset of Parkinson's disease in India: Complicating the conundrum. *Parkinsonism & Related Disorders*, 105:111–113. [PMID: 36410307 | DOI: 10.1016/j.parkreldis.2022.11.017]
22. Raccagni C, Pirpamer M, Kiechl S, Willeit J, Knoflach M, Krismer F, et al. (2021). Characterization of gait variability in multiple system atrophy and Parkinson's disease. *Journal of Neurology*, 268(7):2441–2449. [PMID: 33382439 | DOI: 10.1007/s00415-020-10355-y]
23. Ramig L, Halpern A, Spielman J, Fox C, Freeman K (2018). Speech treatment in Parkinson's disease: Randomized controlled trial (RCT). *Movement Disorders*, 33(11):1777–1791. [PMID: 30264896]
24. Romero JP, Benito-León J, Bermejo-Pareja F, et al. (2018). Essential tremor quantification based on the combined use of a smartphone and a smartwatch: The NetMD study. *Journal of Neuroscience Methods*, 303:95–102. [PMID: 29481820 | DOI: 10.1016/j.jneumeth.2018.02.015]
25. Shah VV, Rodriguez-Labrada R, Horak FB, McNames J, Casey H, Floyd KH, et al. (2021). Gait Variability in Spinocerebellar Ataxia Assessed Using Wearable Inertial Sensors. *Movement Disorders*, 36(12):2922–2931. [PMID: 34424581 | DOI: 10.1002/mds.28740]
26. Sharma M, Mishra RK, Hall AJ, Casado J, Cole R, Nunes AS, et al. (2023). Remote at-home wearable-based gait assessments in Progressive Supranuclear Palsy compared to Parkinson's Disease. *BMC Neurology*, 23:434. [PMID: 38082255 | DOI: 10.1186/s12883-023-03466-2]
27. Slade SC, Finkelstein DI, McGinley JL, Morris ME (2020). Exercise and physical activity for people with Progressive Supranuclear Palsy: a systematic review. *Clinical Rehabilitation*, 34(1):23–33. [PMID: 31559853 | DOI: 10.1177/0269215519877235]
28. Sun J, Jia T, Lim K, Mo L, Ji L, Li C (2024). Unsupervised Gait Assessments of Stroke Patients Using a Smartphone and Machine Learning. *Annual International Conference of the IEEE Engineering in Medicine and Biology Society (EMBC)*, 2024. [PMID: 40039724 | DOI: 10.1109/EMBC53108.2024.10782193]
29. Teulings HL, Contreras-Vidal JL, Stelmach GE, Adler CH (1997). Parkinsonism reduces coordination of fingers, wrist, and arm in fine motor control. *Experimental Neurology*, 146(1):159–170. [PMID: 9225749 | DOI: 10.1006/exnr.1997.6507]
30. Wang L, Peng JL, Xiang W, Huang YJ, Chen AL (2022). Effects of rhythmic auditory stimulation on motor function and balance ability in stroke: A systematic review and meta-analysis of clinical randomized controlled studies. *Frontiers in Neuroscience*, 16:1043575. [PMID: 36466174 | DOI: 10.3389/fnins.2022.1043575]
31. Wang S, et al. (2025). Clinical Applications and Measurement Properties of the Digitized Archimedes Spiral Drawing Test: A Scoping Review. *Movement Disorders Clinical Practice*, 12(11):1742–1755. [PMID: 40776580 | DOI: 10.1002/mdc3.70278]
32. Wenning GK, Stankovic I, Vignatelli L, Fanciulli A, Calandra-Buonaura G, Seppi K, et al. (2022). The Movement Disorder Society Criteria for the Diagnosis of Multiple System Atrophy. *Movement Disorders*, 37(6):1131–1148. [PMID: 35445419 | DOI: 10.1002/mds.29005]
33. Winser S, Chan HK, Chen WK, Hau CY, Leung SH, Leung YH, Bello UM (2023). Effects of therapeutic exercise on disease severity, balance, and functional independence among individuals with cerebellar ataxia: A systematic review with meta-analysis. *Physiotherapy Theory and Practice*, 39(7):1355–1375. [PMID: 35212247 | DOI: 10.1080/09593985.2022.2037115]
34. Wittwer JE, Winbolt M, Morris ME (2019). A Home-Based, Music-Cued Movement Program Is Feasible and May Improve Gait in Progressive Supranuclear Palsy. *Frontiers in Neurology*, 10:116. [PMID: 30837939 | PMCID: PMC6389624 | DOI: 10.3389/fneur.2019.00116]
