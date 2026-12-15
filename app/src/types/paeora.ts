export type UserRole = 'PATIENT' | 'CAREGIVER' | 'CLINICIAN';
export type CohortTag = 'PD' | 'ET' | 'PSP_MSA_CBS' | 'POST_STROKE' | 'ATAXIA';
export type MotorState = 'ON' | 'OFF' | 'DYSKINESIA';
export type MeasurementProvenance =
  | 'PATIENT_REPORTED'
  | 'SENSOR_DIRECT'
  | 'ALGORITHM_DERIVED'
  | 'AI_SUMMARY';
export type LanguageCode = 'EN' | 'HI' | 'KN' | 'TE' | 'TA';

export interface AccessibilityPrefs {
  highContrast: boolean;
  largeTypography: boolean;
  reducedMotion: boolean;
  voiceGuidance: boolean;
  handedness: 'RIGHT' | 'LEFT';
  aphasiaTouchOnly: boolean;
}

export interface PatientProfile {
  patientId: string;
  role: UserRole;
  fullName: string;
  preferredName: string;
  age: number | null;
  preferredLanguage: LanguageCode;
  emergencyContactName: string;
  emergencyContactPhone: string;
  accessibility: AccessibilityPrefs;
  onboardingComplete: boolean;
  createdAtUtc: string;
}

export interface MedicalProfile {
  cohortTag: CohortTag;
  diagnosisDate: string;
  treatingNeurologist: string;
  clinicianDocumentedStage: string; // e.g., "H&Y II" or "Not Recorded" — never auto-assigned
  seatedOnlyRequired: boolean;
  existingSymptoms: string[];
  mobilityLimitations: string[];
  assistiveDevices: string[];
  allergies: string;
  conditions: string[];
}

export interface Prescription {
  prescriptionId: string;
  version: number;
  medicationName: string;
  dosageValue: number;
  dosageUnit: string;
  route: string;
  scheduledTimes: string[]; // HH:mm
  frequencyLabel: string;
  startDate: string;
  endDate: string;
  prescribingClinician: string;
  specialInstructions: string;
  ocrDraftNote?: string;
  confirmedByUser: boolean;
  active: boolean;
  createdAtUtc: string;
  supersededById?: string;
}

export interface MedicationEvent {
  eventId: string;
  prescriptionId: string;
  medicationName: string;
  dosageLabel: string;
  scheduledDate: string; // YYYY-MM-DD
  scheduledTime: string; // HH:mm
  status: 'TAKEN' | 'SKIPPED' | 'SNOOZED' | 'MISSED';
  notificationDeliveredAtUtc?: string;
  userConfirmedAtUtc: string;
  skipReason?: string;
  isSimulatedDemo?: boolean;
}

export interface DailyCheckIn {
  checkInId: string;
  date: string; // YYYY-MM-DD
  recordedAtUtc: string;
  motorState: MotorState;
  wellbeing: number | null; // 1-5
  energy: number | null; // 1-5
  sleepQuality: number | null; // 1-5
  mood: number | null; // 1-5
  tremorSeverity: number | null; // 1-5
  movementDifficulty: number | null; // 1-5
  stiffness: number | null; // 1-5
  fallOrNearFall: boolean;
  medConcern: string;
  notes: string;
  isSimulatedDemo?: boolean;
}

export interface Appointment {
  appointmentId: string;
  clinicianName: string;
  specialty: 'NEUROLOGY' | 'PHYSIOTHERAPY' | 'SPEECH_THERAPY' | 'OTHER';
  scheduledDateTime: string;
  location: string;
  reminderEnabled: boolean;
  notes: string;
  isSimulatedDemo?: boolean;
}

export interface MedicalDocument {
  documentId: string;
  title: string;
  category: 'PRESCRIPTION' | 'LAB_REPORT' | 'CLINICIAN_NOTE' | 'OTHER';
  uploadedAtUtc: string;
  fileName: string;
  fileSizeLabel: string;
  summaryText: string;
  reviewedByUser: boolean;
  isSimulatedDemo?: boolean;
}

export interface CaregiverConnection {
  caregiverId: string;
  name: string;
  relation: string;
  contact: string;
  shareAdherence: boolean;
  shareReports: boolean;
  missedDoseAlerts: boolean;
  safetyAbortAlerts: boolean;
  active: boolean;
  grantedAtUtc: string;
  revokedAtUtc?: string;
}

export interface ConsentRecord {
  consentId: string;
  scope:
    | 'LOCAL_VAULT'
    | 'CAREGIVER_ADHERENCE'
    | 'CAREGIVER_REPORTS'
    | 'CAMERA_VOLATILE_CV'
    | 'MICROPHONE_VOLATILE_DSP'
    | 'HEALTH_CONNECT_READ';
  label: string;
  granted: boolean;
  updatedAtUtc: string;
}

export interface AssessmentMeasurement {
  key: string;
  label: string;
  value: string;
  numericValue?: number;
  unit: string;
  provenance: MeasurementProvenance;
}

export interface AssessmentSession {
  sessionId: string;
  moduleId: 'M1' | 'M2' | 'M3' | 'M4' | 'M5' | 'M6';
  moduleName: string;
  activityType: string;
  definitionId: string;
  algorithmVersion: string;
  sessionDate: string; // YYYY-MM-DD
  startTimestampUtc: string;
  endTimestampUtc: string;
  motorStateContext: MotorState;
  deviceInfo: string;
  rawMediaRetained: false; // Strictly volatile RAM only
  measurementQuality: 'HIGH' | 'MODERATE' | 'LOW';
  resultStatus: 'COMPLETED' | 'ABORTED_SAFETY' | 'INCOMPLETE';
  measurements: AssessmentMeasurement[];
  patientFeedback: string;
  safetyFlags: string[];
  syncStatus: 'LOCAL_ONLY' | 'PENDING_SYNC' | 'SYNCED';
  isSimulatedDemo?: boolean;
}

export interface NonMotorEntry {
  entryId: string;
  date: string;
  recordedAtUtc: string;
  sleepSource: 'SELF_REPORTED' | 'WEARABLE_SYNCED';
  sleepHours: number | null;
  sleepQuality: number | null; // 1-5
  bristolStoolType: number | null; // 1-7
  bowelMovementToday: boolean | null;
  giDiscomfort: number | null; // 1-5
  fatigue: number | null; // 1-5
  mood: number | null; // 1-5
  pain: number | null; // 1-5
  notes: string;
  isSimulatedDemo?: boolean;
}

export interface NotificationSettings {
  medicationReminders: boolean;
  missedDoseCaregiverAlert: boolean;
  rehabReminders: boolean;
  dailyCheckInReminders: boolean;
  weeklyReportReminder: boolean;
  appointmentReminders: boolean;
  quietHoursStart: string;
  quietHoursEnd: string;
  defaultSnoozeMinutes: number;
}

export interface AuditLogEntry {
  auditId: string;
  timestampUtc: string;
  action: string;
  detail: string;
}

export interface PaeoraAppState {
  profile: PatientProfile;
  medicalProfile: MedicalProfile;
  prescriptions: Prescription[];
  medicationEvents: MedicationEvent[];
  checkIns: DailyCheckIn[];
  appointments: Appointment[];
  documents: MedicalDocument[];
  caregivers: CaregiverConnection[];
  consents: ConsentRecord[];
  sessions: AssessmentSession[];
  nonMotorEntries: NonMotorEntry[];
  notifications: NotificationSettings;
  auditLog: AuditLogEntry[];
  lastDailyPlanModules: ('M1' | 'M2' | 'M3' | 'M4' | 'M5' | 'M6')[];
  isDemoModeActive: boolean;
}
