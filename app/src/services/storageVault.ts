import { PaeoraAppState } from '../types/paeora';

const STORAGE_KEY = 'paeora_vault_v1';

export function todayIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}

export function createInitialEmptyState(): PaeoraAppState {
  const now = new Date().toISOString();
  return {
    profile: {
      patientId: 'patient-local-01',
      role: 'PATIENT',
      fullName: '',
      preferredName: '',
      age: null,
      preferredLanguage: 'EN',
      emergencyContactName: '',
      emergencyContactPhone: '',
      accessibility: {
        highContrast: false,
        largeTypography: true,
        reducedMotion: false,
        voiceGuidance: false,
        handedness: 'RIGHT',
        aphasiaTouchOnly: false,
      },
      onboardingComplete: false,
      createdAtUtc: now,
    },
    medicalProfile: {
      cohortTag: 'PD',
      diagnosisDate: '',
      treatingNeurologist: '',
      clinicianDocumentedStage: 'Not Recorded',
      seatedOnlyRequired: false,
      existingSymptoms: [],
      mobilityLimitations: [],
      assistiveDevices: [],
      allergies: '',
      conditions: [],
    },
    prescriptions: [],
    medicationEvents: [],
    checkIns: [],
    appointments: [],
    documents: [],
    caregivers: [],
    consents: [
      {
        consentId: 'c-vault',
        scope: 'LOCAL_VAULT',
        label: 'Encrypted Local Health Vault',
        granted: true,
        updatedAtUtc: now,
      },
      {
        consentId: 'c-cg-meds',
        scope: 'CAREGIVER_ADHERENCE',
        label: 'Share Medication Adherence with Caregiver',
        granted: false,
        updatedAtUtc: now,
      },
      {
        consentId: 'c-cg-rep',
        scope: 'CAREGIVER_REPORTS',
        label: 'Share Weekly Summary Reports with Caregiver',
        granted: false,
        updatedAtUtc: now,
      },
      {
        consentId: 'c-cam',
        scope: 'CAMERA_VOLATILE_CV',
        label: 'Volatile-RAM Camera Processing (Zero Media Saved)',
        granted: false,
        updatedAtUtc: now,
      },
      {
        consentId: 'c-mic',
        scope: 'MICROPHONE_VOLATILE_DSP',
        label: 'Volatile-RAM Microphone Voice Analysis',
        granted: false,
        updatedAtUtc: now,
      },
      {
        consentId: 'c-hc',
        scope: 'HEALTH_CONNECT_READ',
        label: 'Wearable Sleep & Heart Rate Sync',
        granted: false,
        updatedAtUtc: now,
      },
    ],
    sessions: [],
    nonMotorEntries: [],
    notifications: {
      medicationReminders: true,
      missedDoseCaregiverAlert: false,
      rehabReminders: true,
      dailyCheckInReminders: true,
      weeklyReportReminder: true,
      appointmentReminders: true,
      quietHoursStart: '22:00',
      quietHoursEnd: '07:00',
      defaultSnoozeMinutes: 15,
    },
    auditLog: [
      {
        auditId: 'audit-init',
        timestampUtc: now,
        action: 'VAULT_INITIALIZED',
        detail: 'Initialized local offline-first PAEORA workspace.',
      },
    ],
    lastDailyPlanModules: ['M3', 'M1'],
    isDemoModeActive: false,
  };
}

/**
 * Explicitly tagged Simulated Demonstration Data (Rule 12).
 * Never loaded automatically as real patient records.
 */
export function createSimulatedDemoState(): PaeoraAppState {
  const now = new Date();
  const today = todayIsoDate();
  const yesterday = new Date(now.getTime() - 86400000).toISOString().slice(0, 10);
  const twoDaysAgo = new Date(now.getTime() - 2 * 86400000).toISOString().slice(0, 10);
  const nowIso = now.toISOString();

  const base = createInitialEmptyState();
  return {
    ...base,
    isDemoModeActive: true,
    profile: {
      ...base.profile,
      fullName: 'Ramesh Kulkarni (Demo)',
      preferredName: 'Ramesh',
      age: 64,
      preferredLanguage: 'EN',
      emergencyContactName: 'Priya Kulkarni (Daughter)',
      emergencyContactPhone: '+91 98000 00000',
      onboardingComplete: true,
    },
    medicalProfile: {
      cohortTag: 'PD',
      diagnosisDate: '2022-04-10',
      treatingNeurologist: 'Dr. Ananya Nair, MD (Neurology)',
      clinicianDocumentedStage: 'Hoehn & Yahr II (Clinician Entered)',
      seatedOnlyRequired: false,
      existingSymptoms: ['Right-hand resting tremor', 'Morning bradykinesia', 'Mild hypophonia'],
      mobilityLimitations: ['Occasional hesitation on turns'],
      assistiveDevices: ['None'],
      allergies: 'None reported',
      conditions: ['Hypertension (controlled)'],
    },
    prescriptions: [
      {
        prescriptionId: 'rx-demo-1',
        version: 1,
        medicationName: 'Levodopa / Carbidopa',
        dosageValue: 100,
        dosageUnit: 'mg / 25 mg',
        route: 'Oral',
        scheduledTimes: ['08:00', '14:00', '20:00'],
        frequencyLabel: 'Three times daily (30 min before meals)',
        startDate: '2026-10-01',
        endDate: '',
        prescribingClinician: 'Dr. Ananya Nair',
        specialInstructions: 'Take with a full glass of water 30 minutes before meals.',
        confirmedByUser: true,
        active: true,
        createdAtUtc: twoDaysAgo + 'T07:00:00.000Z',
      },
      {
        prescriptionId: 'rx-demo-2',
        version: 1,
        medicationName: 'Rasagiline',
        dosageValue: 1,
        dosageUnit: 'mg',
        route: 'Oral',
        scheduledTimes: ['09:00'],
        frequencyLabel: 'Once daily morning',
        startDate: '2026-10-01',
        endDate: '',
        prescribingClinician: 'Dr. Ananya Nair',
        specialInstructions: 'Once daily in the morning.',
        confirmedByUser: true,
        active: true,
        createdAtUtc: twoDaysAgo + 'T07:00:00.000Z',
      },
    ],
    medicationEvents: [
      {
        eventId: 'me-demo-1',
        prescriptionId: 'rx-demo-1',
        medicationName: 'Levodopa / Carbidopa',
        dosageLabel: '100 mg / 25 mg',
        scheduledDate: yesterday,
        scheduledTime: '08:00',
        status: 'TAKEN',
        notificationDeliveredAtUtc: yesterday + 'T08:00:02.000Z',
        userConfirmedAtUtc: yesterday + 'T08:04:15.000Z',
        isSimulatedDemo: true,
      },
      {
        eventId: 'me-demo-2',
        prescriptionId: 'rx-demo-1',
        medicationName: 'Levodopa / Carbidopa',
        dosageLabel: '100 mg / 25 mg',
        scheduledDate: yesterday,
        scheduledTime: '14:00',
        status: 'TAKEN',
        notificationDeliveredAtUtc: yesterday + 'T14:00:01.000Z',
        userConfirmedAtUtc: yesterday + 'T14:12:00.000Z',
        isSimulatedDemo: true,
      },
      {
        eventId: 'me-demo-3',
        prescriptionId: 'rx-demo-1',
        medicationName: 'Levodopa / Carbidopa',
        dosageLabel: '100 mg / 25 mg',
        scheduledDate: yesterday,
        scheduledTime: '20:00',
        status: 'SKIPPED',
        userConfirmedAtUtc: yesterday + 'T20:30:00.000Z',
        skipReason: 'Late dinner — consulted clinician instruction',
        isSimulatedDemo: true,
      },
    ],
    checkIns: [
      {
        checkInId: 'ci-demo-1',
        date: yesterday,
        recordedAtUtc: yesterday + 'T09:15:00.000Z',
        motorState: 'ON',
        wellbeing: 4,
        energy: 4,
        sleepQuality: 4,
        mood: 4,
        tremorSeverity: 2,
        movementDifficulty: 2,
        stiffness: 2,
        fallOrNearFall: false,
        medConcern: '',
        notes: 'Steady walking after morning dose.',
        isSimulatedDemo: true,
      },
    ],
    appointments: [
      {
        appointmentId: 'apt-demo-1',
        clinicianName: 'Dr. Ananya Nair',
        specialty: 'NEUROLOGY',
        scheduledDateTime: new Date(now.getTime() + 7 * 86400000).toISOString().slice(0, 16),
        location: 'Neurology Outpatient Clinic, Block B',
        reminderEnabled: true,
        notes: 'Bring Weekly PAEORA Trend Summary.',
        isSimulatedDemo: true,
      },
      {
        appointmentId: 'apt-demo-2',
        clinicianName: 'Karthik Rao, MPT',
        specialty: 'PHYSIOTHERAPY',
        scheduledDateTime: new Date(now.getTime() + 3 * 86400000).toISOString().slice(0, 16),
        location: 'Rehab & Gait Unit',
        reminderEnabled: true,
        notes: 'Review RAS tempo progression.',
        isSimulatedDemo: true,
      },
    ],
    documents: [
      {
        documentId: 'doc-demo-1',
        title: 'Neurology Prescription Summary (Oct 2026)',
        category: 'PRESCRIPTION',
        uploadedAtUtc: twoDaysAgo + 'T10:00:00.000Z',
        fileName: 'rx_dr_nair_oct2026.pdf',
        fileSizeLabel: '420 KB',
        summaryText: 'Manually confirmed schedule for Levodopa/Carbidopa and Rasagiline.',
        reviewedByUser: true,
        isSimulatedDemo: true,
      },
    ],
    caregivers: [
      {
        caregiverId: 'cg-demo-1',
        name: 'Priya Kulkarni',
        relation: 'Daughter',
        contact: '+91 98000 00000',
        shareAdherence: true,
        shareReports: true,
        missedDoseAlerts: true,
        safetyAbortAlerts: true,
        active: true,
        grantedAtUtc: twoDaysAgo + 'T08:00:00.000Z',
      },
    ],
    consents: base.consents.map((c) =>
      c.scope === 'CAREGIVER_ADHERENCE' || c.scope === 'CAREGIVER_REPORTS'
        ? { ...c, granted: true, updatedAtUtc: nowIso }
        : c,
    ),
    sessions: [
      {
        sessionId: 'sess-demo-m3',
        moduleId: 'M3',
        moduleName: 'Digital Handwriting & Micrographia',
        activityType: 'Archimedean Spiral (Demo)',
        definitionId: 'DEF_M3_SPIRAL_V1',
        algorithmVersion: '1.0.0',
        sessionDate: yesterday,
        startTimestampUtc: yesterday + 'T09:20:00.000Z',
        endTimestampUtc: yesterday + 'T09:20:32.000Z',
        motorStateContext: 'ON',
        deviceInfo: 'Demo Browser / Calibrated Canvas',
        rawMediaRetained: false,
        measurementQuality: 'HIGH',
        resultStatus: 'COMPLETED',
        measurements: [
          { key: 'mean_velocity', label: 'Mean Drawing Speed', value: '38.4', numericValue: 38.4, unit: 'mm/s', provenance: 'SENSOR_DIRECT' },
          { key: 'pause_ratio', label: 'Pause Ratio (<2 mm/s)', value: '6.2', numericValue: 6.2, unit: '%', provenance: 'ALGORITHM_DERIVED' },
          { key: 'tremor_peak_hz', label: 'Peak Band Frequency', value: '4.5', numericValue: 4.5, unit: 'Hz', provenance: 'ALGORITHM_DERIVED' },
        ],
        patientFeedback: 'Felt comfortable (Demo)',
        safetyFlags: [],
        syncStatus: 'LOCAL_ONLY',
        isSimulatedDemo: true,
      },
      {
        sessionId: 'sess-demo-m1',
        moduleId: 'M1',
        moduleName: 'Rhythmic Auditory Stimulation',
        activityType: 'Seated Rhythm Pacing (Demo)',
        definitionId: 'DEF_M1_RAS_V1',
        algorithmVersion: '1.0.0',
        sessionDate: today,
        startTimestampUtc: today + 'T07:30:00.000Z',
        endTimestampUtc: today + 'T07:35:00.000Z',
        motorStateContext: 'ON',
        deviceInfo: 'WebAudio Deterministic Clock',
        rawMediaRetained: false,
        measurementQuality: 'HIGH',
        resultStatus: 'COMPLETED',
        measurements: [
          { key: 'target_bpm', label: 'Target Cue Tempo', value: '104', numericValue: 104, unit: 'BPM', provenance: 'ALGORITHM_DERIVED' },
          { key: 'measured_cadence', label: 'Measured Tap Cadence', value: '102.5', numericValue: 102.5, unit: 'SPM', provenance: 'SENSOR_DIRECT' },
          { key: 'comfort', label: 'Comfort Rating', value: '5 / 5', numericValue: 5, unit: 'score', provenance: 'PATIENT_REPORTED' },
        ],
        patientFeedback: 'Clear beat cues (Demo)',
        safetyFlags: [],
        syncStatus: 'LOCAL_ONLY',
        isSimulatedDemo: true,
      },
    ],
    nonMotorEntries: [
      {
        entryId: 'nm-demo-1',
        date: yesterday,
        recordedAtUtc: yesterday + 'T21:00:00.000Z',
        sleepSource: 'SELF_REPORTED',
        sleepHours: 6.5,
        sleepQuality: 4,
        bristolStoolType: 4,
        bowelMovementToday: true,
        giDiscomfort: 1,
        fatigue: 2,
        mood: 4,
        pain: 1,
        notes: 'No discomfort (Demo)',
        isSimulatedDemo: true,
      },
    ],
    lastDailyPlanModules: ['M3', 'M1'],
  };
}

export function loadVaultState(): PaeoraAppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialEmptyState();
    const parsed = JSON.parse(raw) as PaeoraAppState;
    if (!parsed || !parsed.profile) return createInitialEmptyState();
    return parsed;
  } catch {
    return createInitialEmptyState();
  }
}

export function saveVaultState(state: PaeoraAppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Graceful degradation if quota exceeded
  }
}

export function eraseVaultState(): PaeoraAppState {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
  return createInitialEmptyState();
}
