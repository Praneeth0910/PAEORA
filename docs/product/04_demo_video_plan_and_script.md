# PAEORA Demo Video: Storyboard, Runtime, and Speaker Script

**Purpose:** A concise product demonstration for a hackathon submission or judging panel.  
**Recommended runtime:** 3 minutes 30 seconds to 4 minutes 30 seconds.  
**Default target:** Approximately 4 minutes.  
**Important:** Show only functionality that genuinely works in the current build. Use a labelled prototype walkthrough for screens that are not yet functional.

## 1. What the video must prove

The video should answer five questions:

1. What problem is PAEORA addressing?
2. What does a patient actually do in the app?
3. What does the phone capture or record?
4. How do those events become useful longitudinal information?
5. Why is the product safe, practical, and worth developing further?

The video is a product demo, not a long technical lecture or a slideshow of feature names.

## 2. Recommended runtime and sequence

| Time | Segment | What viewers should see |
|---|---|---|
| 0:00–0:20 | Hook and problem | Patient-care context and the between-visit information gap |
| 0:20–0:40 | Introduce PAEORA | Logo, app opening, one-sentence product description |
| 0:40–1:10 | Home and care workflow | Dashboard, patient profile, daily plan, next medication |
| 1:10–1:40 | Medication and check-in | Reminder interaction, Taken / Skipped / Snoozed event, symptom check-in |
| 1:40–2:30 | Assessment / activity demo | One or two strongest working modules, with actual sensor interaction |
| 2:30–3:05 | Longitudinal report | Show how events appear in history and a progress summary |
| 3:05–3:30 | Clinician / caregiver view | Show report sharing or clinician view only if implemented; otherwise show a clearly labelled concept |
| 3:30–3:50 | Safety and privacy | Explain support role, consent, and clinician oversight |
| 3:50–4:05 | Close | Roadmap / value proposition / team or call to action |

Adjust to event requirements. If the submission has a strict time limit, follow that limit rather than this default.

## 3. Full speaker script

The script below is a baseline. Replace bracketed notes with the real implementation and do not narrate features that are not present.

### 0:00–0:20 — Hook

**Visual:** A patient using a phone between clinical appointments. Brief overlays: medication, symptoms, daily function, rehabilitation.

**Speaker:**

“Neurological care does not happen only during a clinic visit. Symptoms, medication routines, mobility, and daily functioning change between appointments. But much of that experience can remain scattered across memory, notes, and disconnected tools.”

### 0:20–0:40 — Introduce PAEORA

**Visual:** PAEORA logo, then the actual app home screen.

**Speaker:**

“PAEORA is a digital care-support platform designed to connect everyday monitoring, medication routines, guided rehabilitation, and longitudinal patient records. We are beginning with Parkinson's disease.”

### 0:40–1:10 — Home dashboard

**Visual:** Open app. Show patient home screen, today's plan, medication card, check-in, activity cards.

**Speaker:**

“From the home screen, the patient can see the next scheduled medication, today's care activities, and the daily check-in. The experience is designed to make the next step clear without overwhelming the user.”

### 1:10–1:40 — Medication and symptom check-in

**Visual:** Open a medication reminder. Demonstrate the actual event options. Then open a symptom check-in.

**Speaker:**

“Medication support records reminder events and the patient's response. A reminder being dismissed is not treated as proof that a dose was taken. The patient can also record symptoms and daily context, creating a timeline that can be reviewed later.”

**Production note:** Do not show or imply automatic dose changes, dose recommendations, or doubling a missed dose.

### 1:40–2:30 — Functional assessment and rehabilitation

**Visual:** Demonstrate the strongest working assessment. Prefer one complete, real interaction over several rushed mockups. Show task instructions, capture, completion, and result.

**Speaker:**

“PAEORA also explores smartphone-based functional assessments. In this demonstration, the user completes [name the actual task]. The phone captures [name only the signals actually captured], from which we calculate [name the actual features]. These observations can contribute to a longitudinal record; they are not a standalone diagnosis.”

If demonstrating handwriting:

“The user traces a guided pattern. The app can analyse task features such as timing, pauses, and trajectory, subject to validation.”

If demonstrating finger tapping:

“The user completes a guided tapping task. We extract task-specific timing and movement features, rather than claiming to measure clinical rigidity.”

If demonstrating gait:

“The user follows a safe, approved protocol. Gait-related measures are only collected when the user is suitable for the task and the environment is safe.”

If demonstrating rhythmic cueing:

“The user follows a selected audio or haptic rhythm during an approved activity. This is a cueing feature, not a claim that the app treats or reverses the disease.”

### 2:30–3:05 — Longitudinal record and report

**Visual:** Open history/report. Show dates, medication events, check-ins, assessment records, and activity history.

**Speaker:**

“The important part is how these events connect. Medication logs, symptom check-ins, and functional observations can be viewed over time. Instead of isolated interactions, PAEORA aims to create a clearer record for the patient and, with permission, the care team.”

### 3:05–3:30 — Care team

**Visual:** Show an actual clinician or caregiver view if it exists. Otherwise show a labelled design prototype, not a fake live dashboard.

**Speaker:**

“With appropriate consent, these records can support conversations between patients, caregivers, and clinicians. The goal is to provide useful context for a clinical review, while leaving diagnosis and treatment decisions to qualified professionals.”

### 3:30–3:50 — Safety and privacy

**Visual:** Show consent or privacy settings if implemented; otherwise use a simple safety statement slide.

**Speaker:**

“PAEORA is designed as a care-support tool. It does not diagnose Parkinson's, replace prescribed treatment, or change medication doses. Activities must follow appropriate clinical guidance, and health information must remain protected and shared only with permission.”

### 3:50–4:05 — Close

**Visual:** Return to logo and one clear product statement.

**Speaker:**

“PAEORA connects the moments between clinical visits into a clearer picture of everyday care. Our next step is to validate the experience and its measurements with patients and clinical partners.”

## 4. What to show on screen

### Must show
- Real app launch.
- Home dashboard.
- One medication workflow.
- One symptom check-in.
- At least one working functional assessment or rehabilitation activity.
- A stored result or history entry.
- A clear close with product name and value proposition.

### Show if implemented
- Caregiver permission flow.
- Clinician dashboard.
- Offline use and later sync.
- Accessibility or seated activity variant.
- Exportable report.

### Do not fake
- Real-time AI inference that is not implemented.
- Clinical diagnosis or disease severity.
- Clinical-grade scores without validation.
- Clinician dashboards that are only static mockups.
- Sensor capture that is actually pre-recorded.
- Integrations, cloud sync, or device-specific acceleration that has not been tested.

If a planned screen is essential to explain the vision, label it visibly as **Concept UI** or **Planned workflow**.

## 5. Recording and editing guidelines

- Record in the target phone's native resolution and frame rate where possible.
- Use a clean device with notifications, personal messages, and private data hidden.
- Use a demo account and synthetic patient data.
- Increase font size and screen brightness for legibility.
- Keep taps deliberate; avoid long pauses and accidental navigation.
- Use screen recording for app actions and a separate camera shot only when it adds value.
- Record narration in a quiet room with a consistent microphone distance.
- Use subtitles for all spoken content.
- Use light background music only if it does not compete with narration.
- Use simple cuts and short labels; avoid excessive transitions.
- Export in 16:9, 1080p, MP4 unless the submission portal specifies otherwise.
- Keep the file size within the submission limit.

## 6. Demo data and safety

Use fictional demo data. Never expose a real patient's name, diagnosis record, prescription, phone number, or medical document.

Do not demonstrate a balance or gait task in an unsafe environment. Do not ask a participant to perform a task that could cause a fall or fatigue. Use a seated alternative where appropriate.

For medication demonstration, use a fictional schedule and show only event logging. Do not present medication instructions as medical advice.

## 7. Production checklist

### Before recording
- [ ] Confirm the build opens reliably.
- [ ] Reset to a clean demo account.
- [ ] Populate fictional, internally consistent demo data.
- [ ] Test every screen in the intended recording order.
- [ ] Confirm all demonstrated sensor permissions and capture paths.
- [ ] Check screen recording does not hide important UI.
- [ ] Prepare a backup recording or static fallback for unstable features.
- [ ] Rehearse the narration against the runtime.

### During recording
- [ ] Capture each screen action cleanly.
- [ ] Avoid showing debug menus or personal notifications.
- [ ] Keep narration aligned with what is on screen.
- [ ] Do not claim more than the visible build demonstrates.

### Before submission
- [ ] Verify audio clarity and subtitle accuracy.
- [ ] Check the video from beginning to end.
- [ ] Confirm all claims match the actual product status.
- [ ] Confirm the runtime and file format meet event rules.
- [ ] Obtain consent from anyone appearing in the video.
- [ ] Remove private information and credentials.

## 8. Short version if the event allows only 2 minutes

1. 0:00–0:15 — Problem.
2. 0:15–0:30 — PAEORA introduction.
3. 0:30–0:55 — Dashboard and medication.
4. 0:55–1:25 — One working assessment.
5. 1:25–1:45 — Longitudinal record.
6. 1:45–2:00 — Safety and closing value proposition.

Choose one assessment to demonstrate properly. Do not try to squeeze all six modules into a two-minute video.
