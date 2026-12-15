import React, { useState } from 'react';
import {
  Activity,
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  PhoneCall,
  Pill,
  ShieldAlert,
  TrendingUp,
} from 'lucide-react';
import { PaeoraAppState } from '../types/paeora';
import { todayIsoDate } from '../services/storageVault';

interface HomeDashboardProps {
  state: PaeoraAppState;
  onLogMedication: (
    prescriptionId: string,
    medName: string,
    dosageLabel: string,
    scheduledTime: string,
    status: 'TAKEN' | 'SKIPPED' | 'SNOOZED',
    skipReason?: string,
  ) => void;
  onOpenCheckIn: () => void;
  onOpenModule: (moduleId: 'M1' | 'M2' | 'M3' | 'M4' | 'M5' | 'M6') => void;
  onOpenReports: () => void;
  onOpenCareTab: () => void;
  onOpenProfileTab: () => void;
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  state,
  onLogMedication,
  onOpenCheckIn,
  onOpenModule,
  onOpenReports,
  onOpenCareTab,
  onOpenProfileTab,
}) => {
  const [showEmergencySheet, setShowEmergencySheet] = useState(false);
  const [missedDoseInfoOpen, setMissedDoseInfoOpen] = useState(false);

  const today = todayIsoDate();
  const todayEvents = state.medicationEvents.filter((e) => e.scheduledDate === today);
  const todayCheckIn = state.checkIns.find((c) => c.date === today);
  const todaySessions = state.sessions.filter((s) => s.sessionDate === today);

  // Build chronological dose slots for today from active confirmed prescriptions
  const doseSlots = state.prescriptions
    .filter((rx) => rx.active && rx.confirmedByUser)
    .flatMap((rx) =>
      rx.scheduledTimes.map((t) => {
        const logged = todayEvents.find(
          (ev) => ev.prescriptionId === rx.prescriptionId && ev.scheduledTime === t,
        );
        return {
          prescriptionId: rx.prescriptionId,
          medName: rx.medicationName,
          dosageLabel: `${rx.dosageValue} ${rx.dosageUnit}`,
          instructions: rx.specialInstructions,
          scheduledTime: t,
          loggedStatus: logged?.status ?? null,
        };
      }),
    )
    .sort((a, b) => a.scheduledTime.localeCompare(b.scheduledTime));

  const nextPendingDose = doseSlots.find((d) => !d.loggedStatus || d.loggedStatus === 'SNOOZED');

  // Adherence calculation across logged events
  const validDoseEvents = state.medicationEvents.filter((e) => e.status !== 'SNOOZED');
  const takenCount = validDoseEvents.filter((e) => e.status === 'TAKEN').length;
  const adherencePct =
    validDoseEvents.length > 0 ? Math.round((takenCount / validDoseEvents.length) * 100) : null;

  // Daily completion count (meds + check-in + 1 planned activity)
  const totalPlannedToday = doseSlots.length + 2;
  const completedToday =
    doseSlots.filter((d) => d.loggedStatus === 'TAKEN').length +
    (todayCheckIn ? 1 : 0) +
    (todaySessions.length > 0 ? 1 : 0);

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  const latestSessionFor = (modId: string) =>
    state.sessions.find((s) => s.moduleId === modId) ?? null;

  const nextAppointment = state.appointments[0] ?? null;

  const moduleCards: {
    group: string;
    items: { id: 'M1' | 'M2' | 'M3' | 'M4' | 'M5' | 'M6'; name: string; purpose: string }[];
  }[] = [
    {
      group: 'Movement & Motor Monitoring',
      items: [
        {
          id: 'M3',
          name: 'Digital Handwriting',
          purpose: 'Spiral & sentence smoothness, pause ratio, and tremor spectrum.',
        },
        {
          id: 'M4',
          name: 'Motor & Voice Assessment',
          purpose: 'Seated finger-tapping agility and sustained /a/ vocal loudness.',
        },
        {
          id: 'M5',
          name: 'Gait & Balance',
          purpose: 'Guarded walking cadence or seated ankle-tap alternative.',
        },
      ],
    },
    {
      group: 'Rehabilitation',
      items: [
        {
          id: 'M1',
          name: 'Rhythmic Stimulation',
          purpose: 'Personalized beat cues and tactile pulse pacing.',
        },
        {
          id: 'M2',
          name: 'Environment-Aware Rehab',
          purpose: 'Safety-checked guided reaching and upper-limb coordination.',
        },
      ],
    },
    {
      group: 'Cognitive & Non-Motor Care',
      items: [
        {
          id: 'M6',
          name: 'Cognitive & Symptom Diary',
          purpose: 'Adaptive memory/reaction tasks, sleep, and GI symptom log.',
        },
      ],
    },
  ];

  return (
    <div className="space-y-6">
      {/* SECTION 1: GREETING AND DAILY STATUS */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-medium text-slate-500">
            {new Date().toLocaleDateString(undefined, {
              weekday: 'long',
              month: 'long',
              day: 'numeric',
            })}
            {state.medicalProfile.seatedOnlyRequired
              ? ' · Seated-Only Safety Posture Active'
              : ''}
          </p>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-slate-900">
            {greeting}, {state.profile.preferredName || 'Friend'}
          </h1>
          <p className="text-sm text-slate-600">
            Follow your medications and today’s gentle care check-in at your own pace.
          </p>
        </div>

        <div className="flex items-center gap-6">
          <div className="text-right">
            <p className="text-xs text-slate-500">Today’s Care Progress</p>
            <p className="font-mono-tabular text-2xl font-bold text-slate-900">
              {completedToday} / {totalPlannedToday}
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenCheckIn}
            className="min-h-[56px] px-5 rounded-xl bg-teal-700 text-white text-sm font-semibold hover:bg-teal-800 transition-colors whitespace-nowrap"
          >
            {todayCheckIn ? `Check-In: ${todayCheckIn.motorState}` : 'Start Daily Check-In'}
          </button>
        </div>
      </section>

      {/* SECTION 2 & 3: MEDICATION CARD + TODAY'S CARE PLAN */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Section 2: Next Medication Card */}
        <section className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
              <Pill className="h-5 w-5 text-blue-700" />
              Next Scheduled Medication
            </h2>
            <button
              type="button"
              onClick={onOpenCareTab}
              className="text-xs font-semibold text-blue-700 hover:underline"
            >
              Full Schedule
            </button>
          </div>

          {nextPendingDose ? (
            <div className="space-y-4">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-lg font-bold text-slate-900">
                    {nextPendingDose.medName}
                  </span>
                  <span className="font-mono-tabular text-sm font-semibold text-amber-800">
                    {nextPendingDose.loggedStatus === 'SNOOZED' ? 'Snoozed' : 'Pending'}
                  </span>
                </div>
                <p className="font-mono-tabular text-sm text-slate-700">
                  {nextPendingDose.dosageLabel} · Scheduled {nextPendingDose.scheduledTime}
                </p>
                {nextPendingDose.instructions && (
                  <p className="text-xs text-slate-600 pt-1">{nextPendingDose.instructions}</p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    onLogMedication(
                      nextPendingDose.prescriptionId,
                      nextPendingDose.medName,
                      nextPendingDose.dosageLabel,
                      nextPendingDose.scheduledTime,
                      'TAKEN',
                    )
                  }
                  className="w-full min-h-[60px] rounded-xl bg-blue-700 text-white font-semibold text-base hover:bg-blue-800 transition-colors flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="h-5 w-5" />
                  <span>Confirm Dose Taken</span>
                </button>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      onLogMedication(
                        nextPendingDose.prescriptionId,
                        nextPendingDose.medName,
                        nextPendingDose.dosageLabel,
                        nextPendingDose.scheduledTime,
                        'SNOOZED',
                      )
                    }
                    className="min-h-[52px] rounded-xl border border-slate-300 bg-white text-slate-800 text-sm font-semibold hover:bg-slate-50"
                  >
                    Snooze 15 min
                  </button>
                  <button
                    type="button"
                    onClick={() => setMissedDoseInfoOpen(true)}
                    className="min-h-[52px] rounded-xl border border-slate-300 bg-white text-slate-800 text-sm font-semibold hover:bg-slate-50"
                  >
                    Skip / Missed Help
                  </button>
                </div>
              </div>
            </div>
          ) : doseSlots.length > 0 ? (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 space-y-1">
              <p className="font-semibold text-emerald-950 flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-emerald-700" />
                All scheduled doses recorded today
              </p>
              <p className="text-xs text-emerald-800">
                View your medication event ledger in Care anytime.
              </p>
            </div>
          ) : (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
              <p className="text-sm text-slate-700">No active prescriptions added yet.</p>
              <button
                type="button"
                onClick={onOpenCareTab}
                className="min-h-[48px] px-4 rounded-xl bg-blue-700 text-white text-sm font-semibold"
              >
                Add Prescribed Medication
              </button>
            </div>
          )}

          {missedDoseInfoOpen && nextPendingDose && (
            <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 space-y-3 text-xs text-amber-950">
              <p className="font-bold flex items-center gap-1.5">
                <ShieldAlert className="h-4 w-4 shrink-0" />
                Missed or Skipped Dose Guidance
              </p>
              <p className="leading-relaxed">
                Never double your next dose to make up for a missed dose. Follow your prescriber’s written instructions or contact your neurologist/pharmacist.
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onLogMedication(
                      nextPendingDose.prescriptionId,
                      nextPendingDose.medName,
                      nextPendingDose.dosageLabel,
                      nextPendingDose.scheduledTime,
                      'SKIPPED',
                      'Skipped by patient confirmation',
                    );
                    setMissedDoseInfoOpen(false);
                  }}
                  className="min-h-[44px] px-3.5 rounded-lg bg-amber-900 text-white font-semibold"
                >
                  Record Dose as Skipped
                </button>
                <button
                  type="button"
                  onClick={() => setMissedDoseInfoOpen(false)}
                  className="min-h-[44px] px-3.5 rounded-lg border border-amber-400 bg-white font-semibold"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </section>

        {/* Section 3: Today's Care Plan Timeline */}
        <section className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
              <Clock className="h-5 w-5 text-teal-700" />
              Today’s Care Plan Timeline
            </h2>
            <span className="text-xs text-slate-500">Personalized rotation</span>
          </div>

          <div className="divide-y divide-slate-100">
            {doseSlots.map((slot) => (
              <div
                key={`${slot.prescriptionId}-${slot.scheduledTime}`}
                className="py-3 flex items-center justify-between gap-4 text-sm"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono-tabular text-xs font-semibold text-slate-500 w-12">
                    {slot.scheduledTime}
                  </span>
                  <div>
                    <p className="font-semibold text-slate-900">{slot.medName}</p>
                    <p className="text-xs text-slate-500">{slot.dosageLabel}</p>
                  </div>
                </div>
                <span
                  className={`text-xs font-semibold ${
                    slot.loggedStatus === 'TAKEN'
                      ? 'text-emerald-700'
                      : slot.loggedStatus === 'SKIPPED'
                        ? 'text-slate-500'
                        : 'text-amber-700'
                  }`}
                >
                  {slot.loggedStatus ?? 'Upcoming'}
                </span>
              </div>
            ))}

            <div className="py-3 flex items-center justify-between gap-4 text-sm">
              <div className="flex items-center gap-3">
                <span className="font-mono-tabular text-xs font-semibold text-slate-500 w-12">
                  Daily
                </span>
                <div>
                  <p className="font-semibold text-slate-900">Lightweight Health Check-In</p>
                  <p className="text-xs text-slate-500">Motor state (ON/OFF/Dyskinesia) &amp; well-being</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onOpenCheckIn}
                className="min-h-[40px] px-3 rounded-lg border border-slate-300 text-xs font-semibold text-slate-800 hover:bg-slate-50"
              >
                {todayCheckIn ? `Logged (${todayCheckIn.motorState})` : 'Log Now'}
              </button>
            </div>

            {state.lastDailyPlanModules.slice(0, 2).map((modId) => {
              const done = todaySessions.some((s) => s.moduleId === modId);
              const label =
                modId === 'M1'
                  ? 'Rhythmic Stimulation Session'
                  : modId === 'M2'
                    ? 'Environment-Aware Safe Rehab'
                    : modId === 'M3'
                      ? '165 Hz Handwriting Baseline'
                      : modId === 'M4'
                        ? 'Seated Motor & Voice Check'
                        : modId === 'M5'
                          ? 'Gait & Balance Check'
                          : 'Cognitive & Non-Motor Care';
              return (
                <div
                  key={modId}
                  className="py-3 flex items-center justify-between gap-4 text-sm"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono-tabular text-xs font-semibold text-slate-500 w-12">
                      Plan
                    </span>
                    <div>
                      <p className="font-semibold text-slate-900">{label}</p>
                      <p className="text-xs text-slate-500">Scheduled module · 1–5 min</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenModule(modId)}
                    className={`min-h-[40px] px-3 rounded-lg text-xs font-semibold ${
                      done
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        : 'bg-blue-700 text-white hover:bg-blue-800'
                    }`}
                  >
                    {done ? 'Completed (Redo)' : 'Start'}
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* SECTION 4: QUICK HEALTH INDICATORS (Never invents an overall severity score) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="font-display text-base font-bold text-slate-900 mb-4">
          Quick Health Indicators
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl border border-slate-200 p-4">
            <p className="text-xs text-slate-500">Medication Adherence</p>
            <p className="font-mono-tabular text-2xl font-bold text-slate-900 mt-1">
              {adherencePct !== null ? `${adherencePct}%` : 'No logs yet'}
            </p>
            <p className="text-xs text-slate-500 mt-1">Patient-confirmed events</p>
          </div>
          <div className="rounded-xl border border-slate-200 p-4">
            <p className="text-xs text-slate-500">Today’s Activity Progress</p>
            <p className="font-mono-tabular text-2xl font-bold text-slate-900 mt-1">
              {todaySessions.length} done
            </p>
            <p className="text-xs text-slate-500 mt-1">
              {state.sessions.length} total recorded
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 p-4">
            <p className="text-xs text-slate-500">Recent Assessment</p>
            <p className="font-mono-tabular text-lg font-bold text-slate-900 mt-1 truncate">
              {state.sessions[0] ? state.sessions[0].moduleName.split(' ')[0] : 'Pending'}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              {state.sessions[0] ? state.sessions[0].sessionDate : 'Ready when you are'}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 p-4">
            <p className="text-xs text-slate-500">Daily Symptom Check-In</p>
            <p className="font-mono-tabular text-xl font-bold text-slate-900 mt-1">
              {todayCheckIn ? todayCheckIn.motorState : 'Not Logged'}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              {todayCheckIn ? 'Recorded today' : 'Takes under 30 seconds'}
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 5: SIX-MODULE ACTIVITY CARDS IN 3 CATEGORIES */}
      <section className="space-y-4">
        <h2 className="font-display text-lg font-bold text-slate-900">
          Monitoring &amp; Rehabilitation Modules
        </h2>
        <div className="space-y-5">
          {moduleCards.map((cat) => (
            <div key={cat.group} className="space-y-2.5">
              <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                {cat.group}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {cat.items.map((mod) => {
                  const last = latestSessionFor(mod.id);
                  const isDue = state.lastDailyPlanModules.includes(mod.id);
                  return (
                    <div
                      key={mod.id}
                      className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                          <span>Module {mod.id.slice(1)}</span>
                          <span>{isDue ? 'Scheduled Today' : 'Optional Anytime'}</span>
                        </div>
                        <p className="font-display text-base font-bold text-slate-900">
                          {mod.name}
                        </p>
                        <p className="text-xs text-slate-600 leading-relaxed">{mod.purpose}</p>
                        <p className="font-mono-tabular text-xs text-slate-500 pt-1">
                          Last session: {last ? last.sessionDate : 'None recorded'}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onOpenModule(mod.id)}
                          className="flex-1 min-h-[48px] rounded-xl bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 transition-colors flex items-center justify-center gap-1.5"
                        >
                          <Activity className="h-4 w-4" />
                          <span>Start</span>
                        </button>
                        {last && (
                          <button
                            type="button"
                            onClick={onOpenReports}
                            className="min-h-[48px] px-3.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                          >
                            Results
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 6 & 7: PROGRESS SNAPSHOT + SUPPORT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-teal-700" />
              Progress Snapshot
            </h2>
            <button
              type="button"
              onClick={onOpenReports}
              className="text-xs font-semibold text-blue-700 hover:underline"
            >
              Detailed Reports
            </button>
          </div>
          {state.sessions.length > 0 ? (
            <div className="divide-y divide-slate-100">
              {state.sessions.slice(0, 3).map((s) => (
                <div key={s.sessionId} className="py-3 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {s.moduleName}
                      {s.isSimulatedDemo ? ' (Simulated Demo)' : ''}
                    </p>
                    <p className="text-xs text-slate-500">
                      {s.sessionDate} · State: {s.motorStateContext} · Quality: {s.measurementQuality}
                    </p>
                  </div>
                  <span className="font-mono-tabular text-xs font-semibold text-slate-700">
                    {s.measurements[0]
                      ? `${s.measurements[0].value} ${s.measurements[0].unit}`
                      : s.resultStatus}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-600">
              Complete any assessment or activity above to build your longitudinal baseline.
            </p>
          )}
        </section>

        <section className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Care Network &amp; Support
          </h2>
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-slate-600">Caregiver Access</span>
              <button
                type="button"
                onClick={onOpenProfileTab}
                className="font-semibold text-blue-700 hover:underline"
              >
                {state.caregivers.some((c) => c.active)
                  ? `${state.caregivers.find((c) => c.active)?.name} (Active)`
                  : 'Configure Sharing'}
              </button>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-600">Next Appointment</span>
              <span className="font-mono-tabular text-xs font-semibold text-slate-800 flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {nextAppointment
                  ? `${nextAppointment.clinicianName} (${nextAppointment.scheduledDateTime.slice(0, 10)})`
                  : 'None scheduled'}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowEmergencySheet((v) => !v)}
            className="w-full min-h-[52px] rounded-xl border border-red-300 bg-red-50 text-red-900 text-sm font-semibold hover:bg-red-100 flex items-center justify-center gap-2"
          >
            <PhoneCall className="h-4 w-4" />
            <span>Emergency Contact &amp; Fall Support</span>
          </button>

          {showEmergencySheet && (
            <div className="rounded-xl border border-red-200 bg-white p-4 space-y-2 text-xs text-slate-700">
              <p className="font-bold text-red-900 flex items-center gap-1.5">
                <AlertCircle className="h-4 w-4" />
                Explicit Action Required (Never Calls Silently)
              </p>
              <p>
                Emergency Contact:{' '}
                <span className="font-semibold text-slate-900">
                  {state.profile.emergencyContactName || 'Not set'} —{' '}
                  {state.profile.emergencyContactPhone || 'Add phone in Profile'}
                </span>
              </p>
              <p>
                If you experienced a fall, dizziness, or chest pain, sit or lie safely and contact emergency services or your listed caregiver directly.
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
