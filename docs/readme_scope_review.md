# README Scope and Evidence Review

This note records material scope and evidence boundaries encountered while preparing the project README. It is an editorial aid, not a replacement for the source research. The underlying research files were not changed as part of this review.

## Scope distinctions

1. **Parkinson's focus versus five-cohort scope:** Several documents emphasize Parkinson's disease, while the architecture and cross-condition compendium describe PD, essential tremor, atypical parkinsonism, post-stroke rehabilitation, and cerebellar ataxia. These conditions do not share identical module suitability or safety requirements. The README therefore describes all five as research cohorts and avoids implying that every proposed module applies to every cohort.
2. **Medication context versus medication management:** The UX specification describes recording `ON`, `OFF`, and `DYSKINESIA` context. It does not define a medication-management system with prescriptions, schedules, dose reminders, refills, adherence escalation, or caregiver notifications. Those features should not be presented as implemented or specified. PAEORA must not recommend or alter medication.
3. **Separate hackathon selection:** `docs/hackathon_details/06_winning_architecture_and_demo.md` describes a selected STEM-education solution, not a PAEORA implementation or demonstration. The README labels the hackathon dossiers as supporting source material and calls out this distinction.
4. **Research blueprint versus product:** The repository contains research documents, scripts, figures, and a proposed engineering plan, but no Android app code or app tests. Proposed UI, encryption, consent, model, privacy, and safety behavior must remain identified as unimplemented.

## Evidence and platform caveats

- Published clinical outcomes and model benchmarks come from external studies, devices, populations, and tasks. They do not establish PAEORA efficacy or performance.
- The target-device architecture and performance projections are not validated on production iQOO 16 hardware. Regional specifications, OS/API behavior, OEM camera and background restrictions, and accelerator compatibility require direct verification.
- Mathematical derivations and generated figures are analytical work, not clinical or real-world safety validation. In particular, sequential vision gates cannot alone guarantee a safe standing environment.
- Describing a design as intended to align with privacy or regulatory frameworks is not evidence of compliance, approval, or certification. Any future product claims require appropriate specialist review.

## README treatment

The root README distinguishes proposed design from completed work, labels external findings and estimates, notes the app and clinical-validation gaps, describes the limited medication-state check-in, and avoids treating the unrelated hackathon winning solution as a PAEORA demo. This review should be revisited if the project's intended use or source specifications change.
