import React, { useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  HeartHandshake,
  Pill,
  ShieldCheck,
  User,
} from 'lucide-react';
import {
  CohortTag,
  LanguageCode,
  PaeoraAppState,
  Prescription,
  UserRole,
} from '../types/paeora';

interface OnboardingFlowProps {
  state: PaeoraAppState;
  onComplete: (nextState: PaeoraAppState, startModuleId?: 'M3' | 'M1') => void;
  onLoadDemo: () => void;
}

const LANGUAGES: { code: LanguageCode; label: string }[] = [
  { code: 'EN', label: 'English' },
  { code: 'HI', label: 'हिन्दी (Hindi)' },
  { code: 'KN', label: 'ಕನ್ನಡ (Kannada)' },
  { code: 'TE', label: 'తెలుగు (Telugu)' },
  { code: 'TA', label: 'தமிழ் (Tamil)' },
];

export const OnboardingFlow: React.FC<OnboardingFlowProps> = ({
  state,
  onComplete,
  onLoadDemo,
}) => {
  const [step, setStep] = useState<number>(1);

  // Local draft state for guided onboarding
  const [role, setRole] = useState<UserRole>(state.profile.role);
  const [fullName, setFullName] = useState(state.profile.fullName);
  const [preferredName, setPreferredName] = useState(state.profile.preferredName);
  const [age, setAge] = useState(state.profile.age ? String(state.profile.age) : '');
  const [language, setLanguage] = useState<LanguageCode>(state.profile.preferredLanguage);
  const [emergencyName, setEmergencyName] = useState(state.profile.emergencyContactName);
  const [emergencyPhone, setEmergencyPhone] = useState(state.profile.emergencyContactPhone);
  const [highContrast, setHighContrast] = useState(state.profile.accessibility.highContrast);
  const [voiceGuidance, setVoiceGuidance] = useState(state.profile.accessibility.voiceGuidance);
  const [reducedMotion, setReducedMotion] = useState(state.profile.accessibility.reducedMotion);

  // Screen 4: Medical Profile
  const [cohortTag, setCohortTag] = useState<CohortTag>(state.medicalProfile.cohortTag);
  const [diagnosisDate, setDiagnosisDate] = useState(state.medicalProfile.diagnosisDate);
  const [neurologist, setNeurologist] = useState(state.medicalProfile.treatingNeurologist);
  const [clinicianStage, setClinicianStage] = useState(
    state.medicalProfile.clinicianDocumentedStage,
  );
  const [seatedOnly, setSeatedOnly] = useState(state.medicalProfile.seatedOnlyRequired);
  const [symptomsText, setSymptomsText] = useState(
    state.medicalProfile.existingSymptoms.join(', '),
  );
  const [assistiveText, setAssistiveText] = useState(
    state.medicalProfile.assistiveDevices.join(', '),
  );
  const [allergies, setAllergies] = useState(state.medicalProfile.allergies);

  // Screen 5: Prescription draft
  const [medName, setMedName] = useState('Levodopa / Carbidopa');
  const [dosageVal, setDosageVal] = useState('100');
  const [dosageUnit, setDosageUnit] = useState('mg / 25 mg');
  const [medTime, setMedTime] = useState('08:00');
  const [medFreq, setMedFreq] = useState('Three times daily');
  const [medInstructions, setMedInstructions] = useState('Take 30 minutes before meals.');
  const [rxConfirmed, setRxConfirmed] = useState(false);
  const [rxAddedList, setRxAddedList] = useState<Prescription[]>(state.prescriptions);
  const [rxError, setRxError] = useState('');

  // Screen 6: Caregiver
  const [cgName, setCgName] = useState('');
  const [cgRelation, setCgRelation] = useState('Family Caregiver');
  const [cgContact, setCgContact] = useState('');
  const [shareAdherence, setShareAdherence] = useState(true);
  const [shareReports, setShareReports] = useState(false);
  const [missedAlerts, setMissedAlerts] = useState(true);

  // Screen 8: Plan
  const [planModules, setPlanModules] = useState<('M1' | 'M2' | 'M3' | 'M4' | 'M5' | 'M6')[]>([
    'M3',
    'M1',
  ]);

  const handleAddPrescription = () => {
    if (!medName.trim() || !dosageVal.trim() || !rxConfirmed) {
      setRxError(
        'Please confirm the medication name, dosage, and check the manual confirmation box.',
      );
      return;
    }
    setRxError('');
    const newRx: Prescription = {
      prescriptionId: `rx-${Date.now()}`,
      version: 1,
      medicationName: medName.trim(),
      dosageValue: Number(dosageVal) || 0,
      dosageUnit: dosageUnit.trim() || 'mg',
      route: 'Oral',
      scheduledTimes: [medTime],
      frequencyLabel: medFreq,
      startDate: new Date().toISOString().slice(0, 10),
      endDate: '',
      prescribingClinician: neurologist || 'Clinician Recorded',
      specialInstructions: medInstructions.trim(),
      confirmedByUser: true,
      active: true,
      createdAtUtc: new Date().toISOString(),
    };
    setRxAddedList((prev) => [...prev, newRx]);
    setMedName('');
    setRxConfirmed(false);
  };

  const finishOnboarding = (startModuleId?: 'M3' | 'M1') => {
    const now = new Date().toISOString();
    const safeSeated =
      seatedOnly ||
      cohortTag === 'PSP_MSA_CBS' ||
      clinicianStage.includes('IV') ||
      clinicianStage.includes('V');

    const caregivers =
      cgName.trim() !== ''
        ? [
            {
              caregiverId: `cg-${Date.now()}`,
              name: cgName.trim(),
              relation: cgRelation.trim() || 'Caregiver',
              contact: cgContact.trim(),
              shareAdherence,
              shareReports,
              missedDoseAlerts: missedAlerts,
              safetyAbortAlerts: true,
              active: true,
              grantedAtUtc: now,
            },
          ]
        : state.caregivers;

    const updated: PaeoraAppState = {
      ...state,
      profile: {
        ...state.profile,
        role,
        fullName: fullName.trim() || preferredName.trim() || 'Patient',
        preferredName: preferredName.trim() || fullName.trim() || 'Friend',
        age: age ? Number(age) : null,
        preferredLanguage: language,
        emergencyContactName: emergencyName.trim(),
        emergencyContactPhone: emergencyPhone.trim(),
        accessibility: {
          ...state.profile.accessibility,
          highContrast,
          voiceGuidance,
          reducedMotion,
        },
        onboardingComplete: true,
      },
      medicalProfile: {
        cohortTag,
        diagnosisDate,
        treatingNeurologist: neurologist.trim(),
        clinicianDocumentedStage: clinicianStage,
        seatedOnlyRequired: safeSeated,
        existingSymptoms: symptomsText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        mobilityLimitations: safeSeated ? ['Seated-only safety posture enabled'] : [],
        assistiveDevices: assistiveText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        allergies: allergies.trim(),
        conditions: [],
      },
      prescriptions: rxAddedList,
      caregivers,
      consents: state.consents.map((c) => {
        if (c.scope === 'CAREGIVER_ADHERENCE') {
          return { ...c, granted: cgName.trim() !== '' && shareAdherence, updatedAtUtc: now };
        }
        if (c.scope === 'CAREGIVER_REPORTS') {
          return { ...c, granted: cgName.trim() !== '' && shareReports, updatedAtUtc: now };
        }
        return c;
      }),
      lastDailyPlanModules: planModules,
      auditLog: [
        {
          auditId: `audit-onb-${Date.now()}`,
          timestampUtc: now,
          action: 'ONBOARDING_COMPLETED',
          detail: `Profile initialized (${role}, cohort=${cohortTag}, seatedLock=${safeSeated}).`,
        },
        ...state.auditLog,
      ],
    };
    onComplete(updated, startModuleId);
  };

  const togglePlanModule = (id: 'M1' | 'M2' | 'M3' | 'M4' | 'M5' | 'M6') => {
    setPlanModules((prev) =>
      prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id],
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col justify-center px-4 py-8">
      <div className="mx-auto w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 md:p-8 space-y-6">
        {/* Progress Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <span className="font-display text-lg font-bold text-slate-900">PAEORA</span>
          <span className="font-mono-tabular text-xs font-medium text-slate-500">
            Step {step} of 8
          </span>
        </div>

        {/* SCREEN 1: WELCOME */}
        {step === 1 && (
          <div className="space-y-6">
            <div className="space-y-3">
              <h1 className="font-display text-2xl md:text-3xl font-bold text-slate-900 text-balance">
                A calm daily companion for Parkinson’s care and movement tracking.
              </h1>
              <p className="text-base text-slate-600 leading-relaxed">
                PAEORA helps you stay on schedule with prescribed medications, log daily symptoms in under 90 seconds, practice guided rehabilitation, and share structured progress summaries with your neurologist.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700 space-y-1.5">
              <p className="font-semibold text-slate-900 flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-teal-700" />
                Supportive Companion — Not a Diagnostic Substitute
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                PAEORA never diagnoses Parkinson’s, assigns disease stages automatically, or alters your prescribed medications. Your raw camera and voice buffers stay strictly in temporary memory and are never saved to disk.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="min-h-[56px] px-5 rounded-xl bg-blue-700 text-white font-semibold text-base hover:bg-blue-800 transition-colors flex items-center justify-center gap-2"
              >
                <span>Create Patient Profile</span>
                <ArrowRight className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={onLoadDemo}
                className="min-h-[56px] px-5 rounded-xl border border-slate-300 bg-white text-slate-800 font-semibold text-sm hover:bg-slate-50 transition-colors"
              >
                Explore Simulated Demo Patient
              </button>
            </div>
          </div>
        )}

        {/* SCREEN 2: USER TYPE */}
        {step === 2 && (
          <div className="space-y-6">
            <div className="space-y-1">
              <h2 className="font-display text-2xl font-bold text-slate-900">
                Who will use this device primarily?
              </h2>
              <p className="text-sm text-slate-600">
                Choose the role that fits today’s setup. Caregivers can also assist patients on the same phone.
              </p>
            </div>

            <div className="space-y-3">
              {[
                {
                  id: 'PATIENT' as UserRole,
                  title: 'Patient',
                  desc: 'Managing daily medications, check-ins, and rehabilitation sessions.',
                  icon: User,
                },
                {
                  id: 'CAREGIVER' as UserRole,
                  title: 'Family Caregiver',
                  desc: 'Helping set up schedules, supervise safe exercises, or view shared updates.',
                  icon: HeartHandshake,
                },
                {
                  id: 'CLINICIAN' as UserRole,
                  title: 'Authorized Healthcare Professional',
                  desc: 'Reviewing longitudinal summaries and configuring safe rehabilitation boundaries.',
                  icon: Activity,
                },
              ].map((item) => {
                const Icon = item.icon;
                const active = role === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setRole(item.id)}
                    className={`w-full min-h-[72px] p-4 rounded-xl border text-left flex items-start gap-4 transition-colors ${
                      active
                        ? 'border-blue-700 bg-blue-50 text-blue-950'
                        : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <Icon className="h-6 w-6 shrink-0 mt-0.5 text-blue-700" />
                    <div>
                      <p className="font-display text-base font-bold">{item.title}</p>
                      <p className="text-sm text-slate-600 mt-0.5">{item.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* SCREEN 3: PATIENT PROFILE & ACCESSIBILITY */}
        {step === 3 && (
          <div className="space-y-5">
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900">
                Personal &amp; Accessibility Preferences
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                We collect only minimal personal details needed for a comfortable experience.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1.5 text-sm">
                <span className="font-semibold text-slate-800">Preferred Name</span>
                <input
                  type="text"
                  value={preferredName}
                  onChange={(e) => setPreferredName(e.target.value)}
                  placeholder="e.g., Ramesh"
                  className="w-full min-h-[48px] px-3.5 rounded-xl border border-slate-300 text-base"
                />
              </label>
              <label className="block space-y-1.5 text-sm">
                <span className="font-semibold text-slate-800">Age (Optional)</span>
                <input
                  type="number"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="e.g., 64"
                  className="w-full min-h-[48px] px-3.5 rounded-xl border border-slate-300 text-base font-mono-tabular"
                />
              </label>
            </div>

            <div className="space-y-2">
              <span className="text-sm font-semibold text-slate-800 block">Preferred Language</span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {LANGUAGES.map((l) => (
                  <button
                    key={l.code}
                    type="button"
                    onClick={() => setLanguage(l.code)}
                    className={`min-h-[48px] px-3 rounded-xl border text-sm font-medium transition-colors ${
                      language === l.code
                        ? 'border-blue-700 bg-blue-50 text-blue-900 font-semibold'
                        : 'border-slate-300 bg-white text-slate-700'
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1.5 text-sm">
                <span className="font-semibold text-slate-800">Emergency Contact Name</span>
                <input
                  type="text"
                  value={emergencyName}
                  onChange={(e) => setEmergencyName(e.target.value)}
                  placeholder="e.g., Priya (Daughter)"
                  className="w-full min-h-[48px] px-3.5 rounded-xl border border-slate-300 text-base"
                />
              </label>
              <label className="block space-y-1.5 text-sm">
                <span className="font-semibold text-slate-800">Emergency Phone</span>
                <input
                  type="tel"
                  value={emergencyPhone}
                  onChange={(e) => setEmergencyPhone(e.target.value)}
                  placeholder="+91 ..."
                  className="w-full min-h-[48px] px-3.5 rounded-xl border border-slate-300 text-base font-mono-tabular"
                />
              </label>
            </div>

            <div className="space-y-2 pt-1">
              <span className="text-sm font-semibold text-slate-800 block">
                Accessibility Options
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setHighContrast((v) => !v)}
                  className={`min-h-[52px] px-3 rounded-xl border text-sm font-medium ${
                    highContrast
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-300'
                  }`}
                >
                  High Contrast: {highContrast ? 'On' : 'Off'}
                </button>
                <button
                  type="button"
                  onClick={() => setVoiceGuidance((v) => !v)}
                  className={`min-h-[52px] px-3 rounded-xl border text-sm font-medium ${
                    voiceGuidance
                      ? 'bg-blue-700 text-white border-blue-700'
                      : 'bg-white text-slate-700 border-slate-300'
                  }`}
                >
                  Voice Cues: {voiceGuidance ? 'On' : 'Off'}
                </button>
                <button
                  type="button"
                  onClick={() => setReducedMotion((v) => !v)}
                  className={`min-h-[52px] px-3 rounded-xl border text-sm font-medium ${
                    reducedMotion
                      ? 'bg-teal-700 text-white border-teal-700'
                      : 'bg-white text-slate-700 border-slate-300'
                  }`}
                >
                  Reduced Motion: {reducedMotion ? 'On' : 'Off'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* SCREEN 4: MEDICAL PROFILE */}
        {step === 4 && (
          <div className="space-y-5">
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900">
                Parkinson’s Medical Context
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Enter details provided by your clinician. PAEORA never automatically assigns a disease stage.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1.5 text-sm">
                <span className="font-semibold text-slate-800">Treating Neurologist</span>
                <input
                  type="text"
                  value={neurologist}
                  onChange={(e) => setNeurologist(e.target.value)}
                  placeholder="Dr. ..."
                  className="w-full min-h-[48px] px-3.5 rounded-xl border border-slate-300"
                />
              </label>
              <label className="block space-y-1.5 text-sm">
                <span className="font-semibold text-slate-800">Diagnosis Date (If known)</span>
                <input
                  type="date"
                  value={diagnosisDate}
                  onChange={(e) => setDiagnosisDate(e.target.value)}
                  className="w-full min-h-[48px] px-3.5 rounded-xl border border-slate-300"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1.5 text-sm">
                <span className="font-semibold text-slate-800">Clinician-Documented Stage</span>
                <select
                  value={clinicianStage}
                  onChange={(e) => setClinicianStage(e.target.value)}
                  className="w-full min-h-[48px] px-3.5 rounded-xl border border-slate-300 bg-white"
                >
                  <option value="Not Recorded">Not Recorded / Unknown</option>
                  <option value="Hoehn & Yahr I (Clinician Entered)">Hoehn &amp; Yahr I</option>
                  <option value="Hoehn & Yahr II (Clinician Entered)">Hoehn &amp; Yahr II</option>
                  <option value="Hoehn & Yahr III (Clinician Entered)">Hoehn &amp; Yahr III</option>
                  <option value="Hoehn & Yahr IV (Clinician Entered)">Hoehn &amp; Yahr IV (Seated Lock)</option>
                  <option value="Hoehn & Yahr V (Clinician Entered)">Hoehn &amp; Yahr V (Seated Lock)</option>
                </select>
              </label>
              <label className="block space-y-1.5 text-sm">
                <span className="font-semibold text-slate-800">Primary Care Profile</span>
                <select
                  value={cohortTag}
                  onChange={(e) => setCohortTag(e.target.value as CohortTag)}
                  className="w-full min-h-[48px] px-3.5 rounded-xl border border-slate-300 bg-white"
                >
                  <option value="PD">Parkinson’s Disease (PD)</option>
                  <option value="ET">Essential Tremor (ET)</option>
                  <option value="PSP_MSA_CBS">Atypical Parkinsonism (PSP / MSA / CBS)</option>
                  <option value="POST_STROKE">Post-Stroke Rehabilitation</option>
                  <option value="ATAXIA">Cerebellar Ataxia</option>
                </select>
              </label>
            </div>

            <button
              type="button"
              onClick={() => setSeatedOnly((v) => !v)}
              className={`w-full min-h-[56px] px-4 rounded-xl border text-left flex items-center justify-between ${
                seatedOnly
                  ? 'border-amber-600 bg-amber-50 text-amber-950'
                  : 'border-slate-300 bg-white text-slate-800'
              }`}
            >
              <div>
                <p className="text-sm font-semibold">Require Seated-Only Activities</p>
                <p className="text-xs text-slate-600">
                  Locks standing balance and walking challenges for fall protection.
                </p>
              </div>
              <span className="font-mono-tabular text-xs font-bold">
                {seatedOnly ? 'LOCKED SEATED' : 'STANDARD'}
              </span>
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1.5 text-sm">
                <span className="font-semibold text-slate-800">Existing Symptoms</span>
                <input
                  type="text"
                  value={symptomsText}
                  onChange={(e) => setSymptomsText(e.target.value)}
                  placeholder="e.g., hand tremor, stiffness"
                  className="w-full min-h-[48px] px-3.5 rounded-xl border border-slate-300"
                />
              </label>
              <label className="block space-y-1.5 text-sm">
                <span className="font-semibold text-slate-800">Assistive Devices / Allergies</span>
                <input
                  type="text"
                  value={assistiveText || allergies}
                  onChange={(e) => {
                    setAssistiveText(e.target.value);
                    setAllergies(e.target.value);
                  }}
                  placeholder="e.g., cane, none"
                  className="w-full min-h-[48px] px-3.5 rounded-xl border border-slate-300"
                />
              </label>
            </div>
          </div>
        )}

        {/* SCREEN 5: PRESCRIPTION SETUP */}
        {step === 5 && (
          <div className="space-y-5">
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900 flex items-center gap-2">
                <Pill className="h-5 w-5 text-blue-700" />
                Prescribed Medication Schedule
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Enter your prescribed medicines. Every entry requires your direct confirmation—PAEORA never alters doses.
              </p>
            </div>

            {rxAddedList.length > 0 && (
              <div className="space-y-2">
                {rxAddedList.map((rx) => (
                  <div
                    key={rx.prescriptionId}
                    className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 flex items-center justify-between text-sm"
                  >
                    <div>
                      <p className="font-semibold text-emerald-950">
                        {rx.medicationName} · {rx.dosageValue} {rx.dosageUnit}
                      </p>
                      <p className="font-mono-tabular text-xs text-emerald-800">
                        {rx.scheduledTimes.join(', ')} · {rx.frequencyLabel}
                      </p>
                    </div>
                    <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0" />
                  </div>
                ))}
              </div>
            )}

            <div className="rounded-xl border border-slate-200 p-4 space-y-4 bg-slate-50/70">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <label className="sm:col-span-2 block space-y-1 text-xs">
                  <span className="font-semibold text-slate-700">Medication Name</span>
                  <input
                    type="text"
                    value={medName}
                    onChange={(e) => setMedName(e.target.value)}
                    placeholder="e.g., Levodopa / Carbidopa"
                    className="w-full min-h-[44px] px-3 rounded-lg border border-slate-300 bg-white text-sm"
                  />
                </label>
                <label className="block space-y-1 text-xs">
                  <span className="font-semibold text-slate-700">Dosage &amp; Unit</span>
                  <div className="flex gap-1.5">
                    <input
                      type="number"
                      value={dosageVal}
                      onChange={(e) => setDosageVal(e.target.value)}
                      className="w-20 min-h-[44px] px-2.5 rounded-lg border border-slate-300 bg-white text-sm font-mono-tabular"
                    />
                    <input
                      type="text"
                      value={dosageUnit}
                      onChange={(e) => setDosageUnit(e.target.value)}
                      className="flex-1 min-h-[44px] px-2.5 rounded-lg border border-slate-300 bg-white text-sm"
                    />
                  </div>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block space-y-1 text-xs">
                  <span className="font-semibold text-slate-700">Scheduled Time</span>
                  <input
                    type="time"
                    value={medTime}
                    onChange={(e) => setMedTime(e.target.value)}
                    className="w-full min-h-[44px] px-3 rounded-lg border border-slate-300 bg-white text-sm font-mono-tabular"
                  />
                </label>
                <label className="block space-y-1 text-xs">
                  <span className="font-semibold text-slate-700">Frequency</span>
                  <input
                    type="text"
                    value={medFreq}
                    onChange={(e) => setMedFreq(e.target.value)}
                    className="w-full min-h-[44px] px-3 rounded-lg border border-slate-300 bg-white text-sm"
                  />
                </label>
              </div>

              <label className="block space-y-1 text-xs">
                <span className="font-semibold text-slate-700">Special Instructions</span>
                <input
                  type="text"
                  value={medInstructions}
                  onChange={(e) => setMedInstructions(e.target.value)}
                  className="w-full min-h-[44px] px-3 rounded-lg border border-slate-300 bg-white text-sm"
                />
              </label>

              <label className="flex items-start gap-3 cursor-pointer p-2 rounded-lg bg-white border border-slate-200">
                <input
                  type="checkbox"
                  checked={rxConfirmed}
                  onChange={(e) => setRxConfirmed(e.target.checked)}
                  className="mt-1 h-5 w-5 rounded border-slate-300 text-blue-700"
                />
                <span className="text-xs text-slate-700 leading-relaxed">
                  I confirm these medication details match my clinician’s written prescription.
                </span>
              </label>

              {rxError && (
                <p className="text-xs text-red-700 font-medium flex items-center gap-1.5">
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                  <span>{rxError}</span>
                </p>
              )}

              <button
                type="button"
                onClick={handleAddPrescription}
                className="w-full min-h-[48px] rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800"
              >
                Confirm &amp; Add Medication
              </button>
            </div>
          </div>
        )}

        {/* SCREEN 6: CAREGIVER SETUP */}
        {step === 6 && (
          <div className="space-y-5">
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900">
                Caregiver Sharing (Optional)
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Caregiver access is strictly consent-based and can be revoked anytime in Profile.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1.5 text-sm">
                <span className="font-semibold text-slate-800">Caregiver Name</span>
                <input
                  type="text"
                  value={cgName}
                  onChange={(e) => setCgName(e.target.value)}
                  placeholder="Optional"
                  className="w-full min-h-[48px] px-3.5 rounded-xl border border-slate-300"
                />
              </label>
              <label className="block space-y-1.5 text-sm">
                <span className="font-semibold text-slate-800">Contact Phone / Email</span>
                <input
                  type="text"
                  value={cgContact}
                  onChange={(e) => setCgContact(e.target.value)}
                  placeholder="Optional"
                  className="w-full min-h-[48px] px-3.5 rounded-xl border border-slate-300"
                />
              </label>
            </div>

            <div className="space-y-2.5">
              {[
                {
                  label: 'Share medication adherence updates',
                  val: shareAdherence,
                  set: setShareAdherence,
                },
                {
                  label: 'Share weekly summary reports',
                  val: shareReports,
                  set: setShareReports,
                },
                {
                  label: 'Send missed-medication alerts',
                  val: missedAlerts,
                  set: setMissedAlerts,
                },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => item.set((v) => !v)}
                  className={`w-full min-h-[54px] px-4 rounded-xl border text-left flex items-center justify-between text-sm font-medium ${
                    item.val
                      ? 'border-teal-700 bg-teal-50 text-teal-950'
                      : 'border-slate-200 bg-white text-slate-700'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-mono-tabular text-xs font-bold">
                    {item.val ? 'ENABLED' : 'OFF'}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* SCREEN 7: BASELINE ASSESSMENT INTRO */}
        {step === 7 && (
          <div className="space-y-5">
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900">
                Six Modules — At Your Own Pace
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                You do not need to finish every module today. Each focuses on one helpful area of care.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              {[
                { id: 'M1', name: '1. Rhythm Therapy', desc: 'Beat-cued walking or seated tapping.' },
                { id: 'M2', name: '2. Environment Rehab', desc: 'Safety-checked gentle reaching exercises.' },
                { id: 'M3', name: '3. Digital Handwriting', desc: '30-second spiral & sentence smoothness.' },
                { id: 'M4', name: '4. Motor & Voice', desc: 'Seated finger tapping & sustained vowel hold.' },
                { id: 'M5', name: '5. Gait & Balance', desc: 'Guarded walking or seated ankle alternative.' },
                { id: 'M6', name: '6. Cognitive & Diary', desc: 'Short brain games, sleep & GI symptom log.' },
              ].map((m) => (
                <div key={m.id} className="rounded-xl border border-slate-200 p-3.5 bg-slate-50/70">
                  <p className="font-semibold text-slate-900">{m.name}</p>
                  <p className="text-xs text-slate-600 mt-0.5">{m.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SCREEN 8: PERSONALIZED DAILY PLAN */}
        {step === 8 && (
          <div className="space-y-5">
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900">
                Your Personalized Daily Plan
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                We rotate 1–2 short activities per day alongside your medications so tracking stays under 90 seconds.
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-500">
                Select focus modules for your weekly rotation:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {(
                  [
                    { id: 'M3', label: 'Handwriting' },
                    { id: 'M1', label: 'Rhythm Cueing' },
                    { id: 'M4', label: 'Tap & Voice' },
                    { id: 'M2', label: 'Seated Rehab' },
                    { id: 'M5', label: 'Gait / Balance' },
                    { id: 'M6', label: 'Cognitive & GI' },
                  ] as const
                ).map((m) => {
                  const active = planModules.includes(m.id);
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => togglePlanModule(m.id)}
                      className={`min-h-[52px] px-3 rounded-xl border text-sm font-semibold ${
                        active
                          ? 'border-blue-700 bg-blue-50 text-blue-900'
                          : 'border-slate-200 bg-white text-slate-700'
                      }`}
                    >
                      {m.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={() => finishOnboarding()}
                className="min-h-[56px] px-5 rounded-xl bg-blue-700 text-white font-semibold text-base hover:bg-blue-800"
              >
                Go to Home Dashboard
              </button>
              <button
                type="button"
                onClick={() => finishOnboarding('M3')}
                className="min-h-[56px] px-5 rounded-xl border border-teal-700 text-teal-800 font-semibold text-sm hover:bg-teal-50"
              >
                Try 30s Handwriting Baseline Now
              </button>
            </div>
          </div>
        )}

        {/* Navigation Footer */}
        {step > 1 && (
          <div className="flex items-center justify-between border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              className="min-h-[48px] px-4 rounded-xl border border-slate-300 text-sm font-semibold text-slate-700 flex items-center gap-1.5 hover:bg-slate-50"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back</span>
            </button>
            {step < 8 && (
              <button
                type="button"
                onClick={() => setStep((s) => Math.min(8, s + 1))}
                className="min-h-[48px] px-5 rounded-xl bg-blue-700 text-white text-sm font-semibold flex items-center gap-1.5 hover:bg-blue-800"
              >
                <span>{step === 5 || step === 6 ? 'Continue' : 'Next'}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
