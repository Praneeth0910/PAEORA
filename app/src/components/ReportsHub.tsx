import React, { useState } from 'react';
import {
  Activity,
  Calendar,
  Download,
  Eye,
  FileSpreadsheet,
  Lock,
  Printer,
  ShieldAlert,
  TrendingUp,
} from 'lucide-react';
import {
  AssessmentSession,
  MeasurementProvenance,
  PaeoraAppState,
} from '../types/paeora';
import { todayIsoDate } from '../services/storageVault';

interface ReportsHubProps {
  state: PaeoraAppState;
  onOpenCaregiverConsent: () => void;
}

type ReportTab = 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'MODULES' | 'CAREGIVER';

function formatProvenance(p: MeasurementProvenance): string {
  switch (p) {
    case 'PATIENT_REPORTED':
      return 'Patient-Reported';
    case 'SENSOR_DIRECT':
      return 'Sensor-Direct';
    case 'ALGORITHM_DERIVED':
      return 'Algorithm-Derived';
    case 'AI_SUMMARY':
      return 'Descriptive Summary';
  }
}

export const ReportsHub: React.FC<ReportsHubProps> = ({
  state,
  onOpenCaregiverConsent,
}) => {
  const [tab, setTab] = useState<ReportTab>('WEEKLY');
  const [selectedDate, setSelectedDate] = useState<string>(todayIsoDate());
  const [moduleFilter, setModuleFilter] = useState<
    'ALL' | 'M1' | 'M2' | 'M3' | 'M4' | 'M5' | 'M6'
  >('ALL');

  // Adherence calculations
  const nonSnoozeEvents = state.medicationEvents.filter((e) => e.status !== 'SNOOZED');
  const takenEvents = nonSnoozeEvents.filter((e) => e.status === 'TAKEN');
  const skippedEvents = nonSnoozeEvents.filter((e) => e.status === 'SKIPPED' || e.status === 'MISSED');
  const adherencePct =
    nonSnoozeEvents.length > 0
      ? Math.round((takenEvents.length / nonSnoozeEvents.length) * 100)
      : null;

  // Date window helper
  const nowMs = Date.now();
  const inLastDays = (isoDate: string, days: number) => {
    const t = Date.parse(isoDate);
    if (Number.isNaN(t)) return false;
    return nowMs - t <= days * 86400000;
  };

  const dailyMeds = state.medicationEvents.filter((e) => e.scheduledDate === selectedDate);
  const dailyCheckIn = state.checkIns.find((c) => c.date === selectedDate);
  const dailySessions = state.sessions.filter((s) => s.sessionDate === selectedDate);
  const dailyNonMotor = state.nonMotorEntries.filter((n) => n.date === selectedDate);

  const weeklySessions = state.sessions.filter((s) => inLastDays(s.sessionDate, 7));
  const weeklyCheckIns = state.checkIns.filter((c) => inLastDays(c.date, 7));
  const weeklyNonMotor = state.nonMotorEntries.filter((n) => inLastDays(n.date, 7));
  const monthlySessions = state.sessions.filter((s) => inLastDays(s.sessionDate, 30));

  const filteredSessions: AssessmentSession[] =
    moduleFilter === 'ALL'
      ? state.sessions
      : state.sessions.filter((s) => s.moduleId === moduleFilter);

  const shareAdherenceConsent =
    state.consents.find((c) => c.scope === 'CAREGIVER_ADHERENCE')?.granted ?? false;
  const shareReportsConsent =
    state.consents.find((c) => c.scope === 'CAREGIVER_REPORTS')?.granted ?? false;
  const activeCaregiver = state.caregivers.find((c) => c.active);

  const handleDownloadJsonSummary = () => {
    const payload = {
      exportedAtUtc: new Date().toISOString(),
      patientName: state.profile.fullName || state.profile.preferredName,
      clinicianDocumentedStage: state.medicalProfile.clinicianDocumentedStage,
      cohortTag: state.medicalProfile.cohortTag,
      isDemoMode: state.isDemoModeActive,
      adherencePercent: adherencePct,
      sessions: state.sessions,
      checkIns: state.checkIns,
      nonMotorEntries: state.nonMotorEntries,
      prescriptions: state.prescriptions,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `paeora-clinical-summary-${todayIsoDate()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Descriptive discussion bullets (strictly grounded in recorded data — never diagnostic)
  const buildDiscussionTopics = (): string[] => {
    const topics: string[] = [];
    if (adherencePct !== null) {
      topics.push(
        `Medication adherence: ${takenEvents.length} of ${nonSnoozeEvents.length} recorded doses taken (${adherencePct}%).`,
      );
    }
    const fallsCount = weeklyCheckIns.filter((c) => c.fallOrNearFall).length;
    if (fallsCount > 0) {
      topics.push(
        `Safety notice: ${fallsCount} fall or near-fall event logged in the past 7 days — discuss balance & seated safety.`,
      );
    }
    const offStates = weeklyCheckIns.filter((c) => c.motorState === 'OFF').length;
    if (offStates > 0) {
      topics.push(
        `Patient-reported OFF state occurred on ${offStates} check-in(s) in the last 7 days — review dose timing relative to meals.`,
      );
    }
    const giHard = weeklyNonMotor.filter(
      (n) => (n.bristolStoolType !== null && n.bristolStoolType <= 2) || n.bowelMovementToday === false,
    ).length;
    if (giHard > 0) {
      topics.push(
        `GI log indicates ${giHard} day(s) with firmer stool (Bristol 1–2) or no bowel movement.`,
      );
    }
    if (weeklySessions.length > 0) {
      topics.push(
        `Completed ${weeklySessions.length} objective module session(s) across Modules ${Array.from(new Set(weeklySessions.map((s) => s.moduleId))).join(', ')}.`,
      );
    }
    if (topics.length === 0) {
      topics.push('No measurements logged for this 7-day window yet. Complete daily check-ins or modules to build clinician discussion points.');
    }
    return topics;
  };

  return (
    <div className="space-y-6">
      {/* Header & Export Actions */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-wrap items-center justify-between gap-4 print:border-none">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900">
            Longitudinal Reports &amp; Clinician Summary
          </h2>
          <p className="text-xs text-slate-600 mt-0.5">
            Transparent separation between Patient-Reported, Sensor-Direct, and Algorithm-Derived metrics. Never predicts disease stage or medication changes.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 print:hidden">
          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-[46px] px-4 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-slate-800 hover:bg-slate-50 flex items-center gap-1.5"
          >
            <Printer className="h-4 w-4" />
            <span>Print Clinician View</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadJsonSummary}
            className="min-h-[46px] px-4 rounded-xl bg-blue-700 text-white text-xs font-semibold hover:bg-blue-800 flex items-center gap-1.5"
          >
            <Download className="h-4 w-4" />
            <span>Download JSON Report</span>
          </button>
        </div>
      </div>

      {/* Sub-navigation */}
      <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl w-fit print:hidden">
        {(
          [
            { id: 'DAILY', label: 'Daily Report', icon: Calendar },
            { id: 'WEEKLY', label: 'Weekly Summary', icon: FileSpreadsheet },
            { id: 'MONTHLY', label: 'Monthly Trends', icon: TrendingUp },
            { id: 'MODULES', label: 'Module History', icon: Activity },
            { id: 'CAREGIVER', label: 'Caregiver View', icon: Eye },
          ] as const
        ).map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`min-h-[44px] px-3.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap ${
                tab === t.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: DAILY REPORT */}
      {tab === 'DAILY' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-lg font-bold text-slate-900">
              Daily Snapshot
            </h3>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="min-h-[42px] px-3 rounded-lg border border-slate-300 font-mono-tabular text-xs"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-xl border border-slate-200 p-4 space-y-1">
              <p className="text-xs text-slate-500">Medications Logged</p>
              <p className="font-mono-tabular text-2xl font-bold text-slate-900">
                {dailyMeds.filter((m) => m.status === 'TAKEN').length} taken ·{' '}
                {dailyMeds.filter((m) => m.status === 'SKIPPED').length} skipped
              </p>
              <p className="text-xs text-slate-500">Patient-Reported confirmations</p>
            </div>
            <div className="rounded-xl border border-slate-200 p-4 space-y-1">
              <p className="text-xs text-slate-500">Check-In Motor State</p>
              <p className="font-mono-tabular text-2xl font-bold text-slate-900">
                {dailyCheckIn ? dailyCheckIn.motorState : 'Not Logged'}
              </p>
              <p className="text-xs text-slate-500">
                {dailyCheckIn?.fallOrNearFall ? 'Fall/near-fall flagged' : 'No fall reported'}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 p-4 space-y-1">
              <p className="text-xs text-slate-500">Completed Modules</p>
              <p className="font-mono-tabular text-2xl font-bold text-slate-900">
                {dailySessions.length}
              </p>
              <p className="text-xs text-slate-500">
                {dailyNonMotor.length} non-motor diary entry(s)
              </p>
            </div>
          </div>

          {dailySessions.length > 0 && (
            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-600">Module Sessions on {selectedDate}</p>
              {dailySessions.map((s) => (
                <div
                  key={s.sessionId}
                  className="rounded-xl border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3 text-xs"
                >
                  <div>
                    <p className="font-bold text-slate-900">
                      {s.moduleName} ({s.activityType})
                    </p>
                    <p className="text-slate-500">
                      Context: {s.motorStateContext} · Quality: {s.measurementQuality} · Status: {s.resultStatus}
                    </p>
                  </div>
                  <div className="font-mono-tabular text-slate-800">
                    {s.measurements.map((m) => `${m.label}: ${m.value} ${m.unit}`).join(' · ')}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: WEEKLY CLINICIAN SUMMARY */}
      {tab === 'WEEKLY' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  7-Day Clinician Discussion Summary
                </h3>
                <p className="text-xs text-slate-500">
                  Patient: {state.profile.fullName || 'Not set'} · Cohort: {state.medicalProfile.cohortTag} · Documented Stage: {state.medicalProfile.clinicianDocumentedStage}
                  {state.isDemoModeActive ? ' · [SIMULATED DEMO DATA]' : ''}
                </p>
              </div>
              <span className="font-mono-tabular text-xs text-slate-500">
                Generated {todayIsoDate()}
              </span>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-xl border border-slate-200 p-4">
                <p className="text-xs text-slate-500">Adherence (All Recorded)</p>
                <p className="font-mono-tabular text-2xl font-bold text-slate-900 mt-1">
                  {adherencePct !== null ? `${adherencePct}%` : 'No data'}
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  {takenEvents.length} taken / {skippedEvents.length} skipped
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 p-4">
                <p className="text-xs text-slate-500">7-Day Check-Ins</p>
                <p className="font-mono-tabular text-2xl font-bold text-slate-900 mt-1">
                  {weeklyCheckIns.length}
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  {weeklyCheckIns.filter((c) => c.motorState === 'OFF').length} OFF state entries
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 p-4">
                <p className="text-xs text-slate-500">7-Day Module Sessions</p>
                <p className="font-mono-tabular text-2xl font-bold text-slate-900 mt-1">
                  {weeklySessions.length}
                </p>
                <p className="text-xs text-slate-500 mt-1">Immutable DSP logs</p>
              </div>
              <div className="rounded-xl border border-slate-200 p-4">
                <p className="text-xs text-slate-500">Non-Motor Logs (7d)</p>
                <p className="font-mono-tabular text-2xl font-bold text-slate-900 mt-1">
                  {weeklyNonMotor.length}
                </p>
                <p className="text-xs text-slate-500 mt-1">Sleep, GI, mood, pain</p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
              <p className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Suggested Discussion Topics for Next Visit (Descriptive Only)
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-800">
                {buildDiscussionTopics().map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: MONTHLY LONGITUDINAL TRENDS */}
      {tab === 'MONTHLY' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
          <div>
            <h3 className="font-display text-lg font-bold text-slate-900">
              30-Day Longitudinal Activity Overview
            </h3>
            <p className="text-xs text-slate-500">
              Chronological module metrics anchored to ON / OFF / DYSKINESIA context and algorithm version.
            </p>
          </div>

          {monthlySessions.length === 0 ? (
            <p className="text-sm text-slate-600">
              Complete assessments across multiple days to view 30-day longitudinal trends.
            </p>
          ) : (
            <div className="border border-slate-200 rounded-xl overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Date</th>
                    <th className="px-4 py-3 font-semibold">Module</th>
                    <th className="px-4 py-3 font-semibold">Motor Context</th>
                    <th className="px-4 py-3 font-semibold">Primary Measurement</th>
                    <th className="px-4 py-3 font-semibold">Algorithm</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {monthlySessions.map((s) => (
                    <tr key={s.sessionId}>
                      <td className="px-4 py-3 font-mono-tabular text-slate-700">
                        {s.sessionDate}
                      </td>
                      <td className="px-4 py-3 font-semibold text-slate-900">
                        {s.moduleName}
                        {s.isSimulatedDemo ? ' [Demo]' : ''}
                      </td>
                      <td className="px-4 py-3 font-mono-tabular">{s.motorStateContext}</td>
                      <td className="px-4 py-3 font-mono-tabular text-slate-800">
                        {s.measurements[0]
                          ? `${s.measurements[0].label}: ${s.measurements[0].value} ${s.measurements[0].unit}`
                          : s.resultStatus}
                      </td>
                      <td className="px-4 py-3 font-mono-tabular text-slate-500">
                        v{s.algorithmVersion}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB 4: MODULE HISTORICAL RESULTS */}
      {tab === 'MODULES' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-lg font-bold text-slate-900">
              Immutable Session Ledger by Module
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {(['ALL', 'M1', 'M2', 'M3', 'M4', 'M5', 'M6'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setModuleFilter(m)}
                  className={`min-h-[38px] px-3 rounded-lg border text-xs font-semibold ${
                    moduleFilter === m
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-300'
                  }`}
                >
                  {m === 'ALL' ? 'All' : `Mod ${m.slice(1)}`}
                </button>
              ))}
            </div>
          </div>

          {filteredSessions.length === 0 ? (
            <p className="text-sm text-slate-600">
              No recorded sessions match this module filter yet.
            </p>
          ) : (
            <div className="space-y-4">
              {filteredSessions.map((s) => (
                <div
                  key={s.sessionId}
                  className="rounded-xl border border-slate-200 p-4 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-display text-base font-bold text-slate-900">
                        {s.moduleName} · {s.activityType}
                        {s.isSimulatedDemo ? ' [Simulated Demo]' : ''}
                      </p>
                      <p className="font-mono-tabular text-xs text-slate-500">
                        {s.sessionDate} · State: {s.motorStateContext} · Quality: {s.measurementQuality} · Definition: {s.definitionId} (v{s.algorithmVersion})
                      </p>
                    </div>
                    <span
                      className={`text-xs font-bold ${
                        s.resultStatus === 'ABORTED_SAFETY' ? 'text-red-700' : 'text-emerald-700'
                      }`}
                    >
                      {s.resultStatus}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
                    {s.measurements.map((m) => (
                      <div key={m.key} className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
                        <p className="text-slate-500">{m.label}</p>
                        <p className="font-mono-tabular text-sm font-bold text-slate-900">
                          {m.value} {m.unit}
                        </p>
                        <p className="text-[11px] text-slate-500 mt-0.5">
                          Source: {formatProvenance(m.provenance)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 5: CAREGIVER SHARED VIEW PREVIEW (Strictly Consent-Scoped) */}
      {tab === 'CAREGIVER' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900">
                Caregiver Shared View Preview
              </h3>
              <p className="text-xs text-slate-500">
                Enforces DPDP Act 2023 consent toggles. Caregivers only see metrics explicitly approved by the patient.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenCaregiverConsent}
              className="min-h-[42px] px-4 rounded-xl border border-slate-300 text-xs font-semibold text-slate-800 hover:bg-slate-50"
            >
              Manage Caregiver Consents
            </button>
          </div>

          {!activeCaregiver ? (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-xs text-slate-700">
              No active caregiver connection configured. Add a caregiver in Profile to enable consent-scoped sharing.
            </div>
          ) : (
            <div className="space-y-4">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs flex flex-wrap justify-between gap-2">
                <span>
                  Linked Caregiver: <strong>{activeCaregiver.name}</strong> ({activeCaregiver.relation})
                </span>
                <span className="font-mono-tabular text-slate-600">
                  Consent Updated: {activeCaregiver.grantedAtUtc.slice(0, 10)}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl border border-slate-200 p-4 space-y-2">
                  <p className="text-sm font-bold text-slate-900">Medication Adherence Feed</p>
                  {shareAdherenceConsent ? (
                    <div className="text-xs text-slate-700 space-y-1">
                      <p className="font-mono-tabular text-xl font-bold text-slate-900">
                        {adherencePct !== null ? `${adherencePct}%` : 'No logs yet'}
                      </p>
                      <p>Recent events visible: {state.medicationEvents.slice(0, 3).length} dose records</p>
                    </div>
                  ) : (
                    <p className="text-xs text-amber-800 flex items-center gap-1.5">
                      <Lock className="h-4 w-4" />
                      <span>Withheld — Medication adherence sharing consent is OFF.</span>
                    </p>
                  )}
                </div>

                <div className="rounded-xl border border-slate-200 p-4 space-y-2">
                  <p className="text-sm font-bold text-slate-900">Weekly Clinical Summary</p>
                  {shareReportsConsent ? (
                    <div className="text-xs text-slate-700 space-y-1">
                      <p>7-Day Check-Ins visible: {weeklyCheckIns.length}</p>
                      <p>
                        Fall Alerts:{' '}
                        {weeklyCheckIns.some((c) => c.fallOrNearFall)
                          ? 'Fall flagged — caregiver notified'
                          : 'None'}
                      </p>
                    </div>
                  ) : (
                    <p className="text-xs text-amber-800 flex items-center gap-1.5">
                      <Lock className="h-4 w-4" />
                      <span>Withheld — Weekly report sharing consent is OFF.</span>
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs text-amber-950 flex items-start gap-2">
            <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" />
            <span>
              Notice: Raw audio/video streams and granular handwriting point coordinates are never shared with caregivers—only summary status metrics you approve.
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
