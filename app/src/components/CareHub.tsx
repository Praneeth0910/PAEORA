import React, { useState } from 'react';
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  ClipboardList,
  FileText,
  History,
  Pill,
  Plus,
  ShieldAlert,
} from 'lucide-react';
import {
  Appointment,
  DailyCheckIn,
  MedicalDocument,
  MotorState,
  PaeoraAppState,
  Prescription,
} from '../types/paeora';
import { todayIsoDate } from '../services/storageVault';

type CareSubTab = 'meds' | 'history' | 'checkin' | 'appointments' | 'documents';

interface CareHubProps {
  state: PaeoraAppState;
  initialSubTab?: CareSubTab;
  onAddOrVersionPrescription: (rx: Prescription, supersedesId?: string) => void;
  onLogMedication: (
    prescriptionId: string,
    medName: string,
    dosageLabel: string,
    scheduledTime: string,
    status: 'TAKEN' | 'SKIPPED' | 'SNOOZED',
    skipReason?: string,
  ) => void;
  onSaveCheckIn: (checkIn: DailyCheckIn) => void;
  onAddAppointment: (apt: Appointment) => void;
  onAddDocument: (doc: MedicalDocument) => void;
}

export const CareHub: React.FC<CareHubProps> = ({
  state,
  initialSubTab = 'meds',
  onAddOrVersionPrescription,
  onLogMedication,
  onSaveCheckIn,
  onAddAppointment,
  onAddDocument,
}) => {
  const [subTab, setSubTab] = useState<CareSubTab>(initialSubTab);

  // Prescription add/edit form
  const [showRxForm, setShowRxForm] = useState(false);
  const [supersedingId, setSupersedingId] = useState<string | undefined>(undefined);
  const [medName, setMedName] = useState('');
  const [dosageValue, setDosageValue] = useState('100');
  const [dosageUnit, setDosageUnit] = useState('mg');
  const [scheduledTimesText, setScheduledTimesText] = useState('08:00, 14:00, 20:00');
  const [frequencyLabel, setFrequencyLabel] = useState('Three times daily');
  const [clinician, setClinician] = useState(state.medicalProfile.treatingNeurologist || '');
  const [instructions, setInstructions] = useState('');
  const [ocrDraft, setOcrDraft] = useState('');
  const [rxConfirmed, setRxConfirmed] = useState(false);
  const [rxError, setRxError] = useState('');

  // Daily Check-in state (all optional except motor state)
  const [motorState, setMotorState] = useState<MotorState>('ON');
  const [wellbeing, setWellbeing] = useState<number | null>(null);
  const [energy, setEnergy] = useState<number | null>(null);
  const [tremorSeverity, setTremorSeverity] = useState<number | null>(null);
  const [stiffness, setStiffness] = useState<number | null>(null);
  const [fallOrNearFall, setFallOrNearFall] = useState(false);
  const [medConcern, setMedConcern] = useState('');
  const [checkInNotes, setCheckInNotes] = useState('');

  // Appointment form
  const [aptClinician, setAptClinician] = useState('');
  const [aptSpecialty, setAptSpecialty] = useState<Appointment['specialty']>('NEUROLOGY');
  const [aptDateTime, setAptDateTime] = useState('');
  const [aptLocation, setAptLocation] = useState('');

  // Document form
  const [docTitle, setDocTitle] = useState('');
  const [docCategory, setDocCategory] = useState<MedicalDocument['category']>('PRESCRIPTION');
  const [docSummary, setDocSummary] = useState('');

  const openVersionEdit = (rx: Prescription) => {
    setSupersedingId(rx.prescriptionId);
    setMedName(rx.medicationName);
    setDosageValue(String(rx.dosageValue));
    setDosageUnit(rx.dosageUnit);
    setScheduledTimesText(rx.scheduledTimes.join(', '));
    setFrequencyLabel(rx.frequencyLabel);
    setClinician(rx.prescribingClinician);
    setInstructions(rx.specialInstructions);
    setRxConfirmed(false);
    setShowRxForm(true);
  };

  const handleSubmitRx = () => {
    const times = scheduledTimesText
      .split(',')
      .map((t) => t.trim())
      .filter((t) => /^\d{2}:\d{2}$/.test(t));

    if (!medName.trim() || !dosageValue.trim() || times.length === 0) {
      setRxError('Provide medication name, dosage, and valid HH:mm times (e.g., 08:00, 14:00).');
      return;
    }
    if (!rxConfirmed) {
      setRxError('Manual confirmation checkbox is required before saving any prescription.');
      return;
    }
    setRxError('');
    const prev = supersedingId
      ? state.prescriptions.find((p) => p.prescriptionId === supersedingId)
      : undefined;

    onAddOrVersionPrescription(
      {
        prescriptionId: `rx-${Date.now()}`,
        version: prev ? prev.version + 1 : 1,
        medicationName: medName.trim(),
        dosageValue: Number(dosageValue) || 0,
        dosageUnit: dosageUnit.trim() || 'mg',
        route: 'Oral',
        scheduledTimes: times,
        frequencyLabel: frequencyLabel.trim() || `${times.length}x daily`,
        startDate: todayIsoDate(),
        endDate: '',
        prescribingClinician: clinician.trim() || 'Clinician Recorded',
        specialInstructions: instructions.trim(),
        ocrDraftNote: ocrDraft.trim() || undefined,
        confirmedByUser: true,
        active: true,
        createdAtUtc: new Date().toISOString(),
      },
      supersedingId,
    );
    setShowRxForm(false);
    setSupersedingId(undefined);
    setMedName('');
    setOcrDraft('');
    setRxConfirmed(false);
  };

  const handleSaveCheckIn = () => {
    onSaveCheckIn({
      checkInId: `ci-${Date.now()}`,
      date: todayIsoDate(),
      recordedAtUtc: new Date().toISOString(),
      motorState,
      wellbeing,
      energy,
      sleepQuality: null,
      mood: null,
      tremorSeverity,
      movementDifficulty: null,
      stiffness,
      fallOrNearFall,
      medConcern: medConcern.trim(),
      notes: checkInNotes.trim(),
    });
    setMedConcern('');
    setCheckInNotes('');
  };

  const handleFilePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    onAddDocument({
      documentId: `doc-${Date.now()}`,
      title: docTitle.trim() || file.name,
      category: docCategory,
      uploadedAtUtc: new Date().toISOString(),
      fileName: file.name,
      fileSizeLabel: `${Math.max(1, Math.round(file.size / 1024))} KB`,
      summaryText:
        docSummary.trim() || 'Uploaded locally — requires manual clinician/patient review.',
      reviewedByUser: true,
    });
    setDocTitle('');
    setDocSummary('');
  };

  const activePrescriptions = state.prescriptions.filter((p) => p.active);
  const archivedPrescriptions = state.prescriptions.filter((p) => !p.active);

  return (
    <div className="space-y-6">
      {/* Sub-Navigation */}
      <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl w-fit">
        {(
          [
            { id: 'meds', label: 'Prescriptions & Schedule', icon: Pill },
            { id: 'history', label: 'Adherence History', icon: History },
            { id: 'checkin', label: 'Daily Check-In', icon: ClipboardList },
            { id: 'appointments', label: 'Appointments', icon: Calendar },
            { id: 'documents', label: 'Medical Documents', icon: FileText },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id)}
              className={`min-h-[44px] px-3.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                subTab === tab.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: PRESCRIPTIONS & SCHEDULE */}
      {subTab === 'meds' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-bold text-slate-900">
                  Active Prescription Schedule
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Editing a prescription creates a new version (preserving historical records). PAEORA never modifies dosages.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSupersedingId(undefined);
                  setShowRxForm((v) => !v);
                }}
                className="min-h-[48px] px-4 rounded-xl bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 flex items-center gap-1.5"
              >
                <Plus className="h-4 w-4" />
                <span>Add Prescription</span>
              </button>
            </div>

            {showRxForm && (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-4">
                <h3 className="font-display text-base font-bold text-slate-900">
                  {supersedingId ? 'Update Prescription (Creates New Version)' : 'New Prescription Entry'}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <label className="sm:col-span-2 block space-y-1">
                    <span className="font-semibold text-slate-700">Medication Name</span>
                    <input
                      type="text"
                      value={medName}
                      onChange={(e) => setMedName(e.target.value)}
                      placeholder="e.g., Levodopa / Carbidopa"
                      className="w-full min-h-[44px] px-3 rounded-lg border border-slate-300 bg-white text-sm"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="font-semibold text-slate-700">Dosage &amp; Unit</span>
                    <div className="flex gap-1.5">
                      <input
                        type="number"
                        value={dosageValue}
                        onChange={(e) => setDosageValue(e.target.value)}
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

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <label className="block space-y-1">
                    <span className="font-semibold text-slate-700">Scheduled Times (HH:mm)</span>
                    <input
                      type="text"
                      value={scheduledTimesText}
                      onChange={(e) => setScheduledTimesText(e.target.value)}
                      placeholder="08:00, 14:00, 20:00"
                      className="w-full min-h-[44px] px-3 rounded-lg border border-slate-300 bg-white text-sm font-mono-tabular"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="font-semibold text-slate-700">Frequency</span>
                    <input
                      type="text"
                      value={frequencyLabel}
                      onChange={(e) => setFrequencyLabel(e.target.value)}
                      className="w-full min-h-[44px] px-3 rounded-lg border border-slate-300 bg-white text-sm"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="font-semibold text-slate-700">Prescribing Clinician</span>
                    <input
                      type="text"
                      value={clinician}
                      onChange={(e) => setClinician(e.target.value)}
                      className="w-full min-h-[44px] px-3 rounded-lg border border-slate-300 bg-white text-sm"
                    />
                  </label>
                </div>

                <label className="block space-y-1 text-xs">
                  <span className="font-semibold text-slate-700">Special Instructions</span>
                  <input
                    type="text"
                    value={instructions}
                    onChange={(e) => setInstructions(e.target.value)}
                    placeholder="e.g., 30 minutes before meals; never double missed dose"
                    className="w-full min-h-[44px] px-3 rounded-lg border border-slate-300 bg-white text-sm"
                  />
                </label>

                <label className="block space-y-1 text-xs">
                  <span className="font-semibold text-slate-700">
                    Optional Prescription Text / OCR Draft (Requires Manual Confirmation)
                  </span>
                  <input
                    type="text"
                    value={ocrDraft}
                    onChange={(e) => setOcrDraft(e.target.value)}
                    placeholder="Paste scanned prescription line for reference..."
                    className="w-full min-h-[44px] px-3 rounded-lg border border-slate-300 bg-white text-sm"
                  />
                </label>

                <label className="flex items-start gap-3 p-3 rounded-lg border border-slate-200 bg-white cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rxConfirmed}
                    onChange={(e) => setRxConfirmed(e.target.checked)}
                    className="mt-0.5 h-5 w-5"
                  />
                  <span className="text-xs text-slate-800">
                    I manually verified every drug name, dose, and time against the clinician’s prescription.
                  </span>
                </label>

                {rxError && (
                  <p className="text-xs text-red-700 font-semibold flex items-center gap-1.5">
                    <AlertTriangle className="h-4 w-4" />
                    <span>{rxError}</span>
                  </p>
                )}

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleSubmitRx}
                    className="min-h-[48px] px-5 rounded-xl bg-blue-700 text-white text-sm font-semibold"
                  >
                    Save Confirmed Prescription
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowRxForm(false)}
                    className="min-h-[48px] px-4 rounded-xl border border-slate-300 bg-white text-sm font-semibold"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {activePrescriptions.length === 0 ? (
              <p className="text-sm text-slate-600 py-4">
                No active prescriptions recorded yet. Click “Add Prescription” above to begin.
              </p>
            ) : (
              <div className="space-y-3">
                {activePrescriptions.map((rx) => (
                  <div
                    key={rx.prescriptionId}
                    className="rounded-xl border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <p className="font-display text-base font-bold text-slate-900">
                          {rx.medicationName} · {rx.dosageValue} {rx.dosageUnit}
                        </p>
                        <span className="font-mono-tabular text-xs text-slate-500">
                          v{rx.version}
                        </span>
                      </div>
                      <p className="font-mono-tabular text-xs text-slate-700">
                        Times: {rx.scheduledTimes.join(', ')} · {rx.frequencyLabel}
                      </p>
                      <p className="text-xs text-slate-500">
                        Prescriber: {rx.prescribingClinician} · {rx.specialInstructions || 'Standard instructions'}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {rx.scheduledTimes.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() =>
                            onLogMedication(
                              rx.prescriptionId,
                              rx.medicationName,
                              `${rx.dosageValue} ${rx.dosageUnit}`,
                              t,
                              'TAKEN',
                            )
                          }
                          className="min-h-[44px] px-3 rounded-lg bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800"
                        >
                          Log {t} Taken
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => openVersionEdit(rx)}
                        className="min-h-[44px] px-3 rounded-lg border border-slate-300 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                      >
                        Update (New Version)
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {archivedPrescriptions.length > 0 && (
              <div className="border-t border-slate-100 pt-4 space-y-2">
                <p className="text-xs font-semibold text-slate-500">
                  Superseded Historical Versions (Preserved)
                </p>
                {archivedPrescriptions.map((old) => (
                  <p key={old.prescriptionId} className="text-xs text-slate-600 font-mono-tabular">
                    v{old.version} · {old.medicationName} {old.dosageValue} {old.dosageUnit} ({old.scheduledTimes.join(', ')})
                  </p>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs text-amber-950 flex items-start gap-2.5">
            <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" />
            <span>
              Medication Safety Rule: PAEORA never calculates alternative doses, suggests replacement drugs, or advises doubling a missed dose. Always consult your neurologist for schedule adjustments.
            </span>
          </div>
        </div>
      )}

      {/* TAB 2: ADHERENCE HISTORY LEDGER */}
      {subTab === 'history' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              Medication Event History
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Immutable append-only confirmation log separating scheduled times from actual patient confirmation timestamps.
            </p>
          </div>
          {state.medicationEvents.length === 0 ? (
            <p className="text-sm text-slate-600 py-4">
              No medication confirmation events logged yet.
            </p>
          ) : (
            <div className="border border-slate-200 rounded-xl overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Date &amp; Slot</th>
                    <th className="px-4 py-3 font-semibold">Medication</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                    <th className="px-4 py-3 font-semibold">Confirmed At (UTC)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {state.medicationEvents.map((ev) => (
                    <tr key={ev.eventId}>
                      <td className="px-4 py-3 font-mono-tabular text-slate-700">
                        {ev.scheduledDate} · {ev.scheduledTime}
                      </td>
                      <td className="px-4 py-3 font-semibold text-slate-900">
                        {ev.medicationName} ({ev.dosageLabel})
                        {ev.isSimulatedDemo ? ' [Demo]' : ''}
                      </td>
                      <td className="px-4 py-3 font-semibold">
                        <span
                          className={
                            ev.status === 'TAKEN'
                              ? 'text-emerald-700'
                              : ev.status === 'SKIPPED'
                                ? 'text-amber-700'
                                : 'text-slate-600'
                          }
                        >
                          {ev.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-mono-tabular text-slate-600">
                        {ev.userConfirmedAtUtc.slice(0, 19).replace('T', ' ')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: LIGHTWEIGHT DAILY HEALTH CHECK-IN */}
      {subTab === 'checkin' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-6">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              Lightweight Daily Health Check-In
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Takes under 30 seconds. Skip any question you do not wish to answer today.
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-semibold text-slate-800">1. Current Motor State</p>
            <div className="grid grid-cols-3 gap-3">
              {(['ON', 'OFF', 'DYSKINESIA'] as MotorState[]).map((ms) => (
                <button
                  key={ms}
                  type="button"
                  onClick={() => setMotorState(ms)}
                  className={`min-h-[56px] rounded-xl border text-sm font-bold transition-colors ${
                    motorState === ms
                      ? 'bg-teal-700 text-white border-teal-700'
                      : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {ms}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              { label: 'Overall Well-Being (1 Low – 5 Great)', val: wellbeing, set: setWellbeing },
              { label: 'Energy Level (1 Low – 5 High)', val: energy, set: setEnergy },
              { label: 'Perceived Tremor (1 None – 5 Strong)', val: tremorSeverity, set: setTremorSeverity },
              { label: 'Stiffness / Discomfort (1 None – 5 Strong)', val: stiffness, set: setStiffness },
            ].map((scale) => (
              <div key={scale.label} className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-800">{scale.label}</span>
                  {scale.val !== null && (
                    <button
                      type="button"
                      onClick={() => scale.set(null)}
                      className="text-slate-500 underline"
                    >
                      Skip
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => scale.set(num)}
                      className={`min-h-[48px] rounded-xl border font-mono-tabular text-sm font-bold ${
                        scale.val === num
                          ? 'bg-blue-700 text-white border-blue-700'
                          : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setFallOrNearFall((v) => !v)}
            className={`w-full min-h-[54px] px-4 rounded-xl border text-left flex items-center justify-between text-sm font-semibold ${
              fallOrNearFall
                ? 'border-red-400 bg-red-50 text-red-900'
                : 'border-slate-300 bg-white text-slate-800'
            }`}
          >
            <span>Any fall or near-fall since yesterday?</span>
            <span>{fallOrNearFall ? 'YES — Flagged for Review' : 'NO'}</span>
          </button>

          {fallOrNearFall && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-900">
              Standing and walking modules will stay locked to seated mode until cleared. Please inform your caregiver or neurologist about any fall or near-fall.
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <label className="block space-y-1">
              <span className="font-semibold text-slate-700">Medication-Related Concern (Optional)</span>
              <input
                type="text"
                value={medConcern}
                onChange={(e) => setMedConcern(e.target.value)}
                placeholder="e.g., wearing off 1 hour before afternoon dose"
                className="w-full min-h-[46px] px-3 rounded-xl border border-slate-300 text-sm"
              />
            </label>
            <label className="block space-y-1">
              <span className="font-semibold text-slate-700">Optional Notes</span>
              <input
                type="text"
                value={checkInNotes}
                onChange={(e) => setCheckInNotes(e.target.value)}
                placeholder="Any notes for your care log..."
                className="w-full min-h-[46px] px-3 rounded-xl border border-slate-300 text-sm"
              />
            </label>
          </div>

          <button
            type="button"
            onClick={handleSaveCheckIn}
            className="min-h-[56px] px-6 rounded-xl bg-blue-700 text-white text-base font-semibold hover:bg-blue-800 flex items-center gap-2"
          >
            <CheckCircle2 className="h-5 w-5" />
            <span>Save Daily Check-In</span>
          </button>
        </div>
      )}

      {/* TAB 4: APPOINTMENTS */}
      {subTab === 'appointments' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
          <h2 className="font-display text-xl font-bold text-slate-900">
            Neurology &amp; Physiotherapy Appointments
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs">
            <input
              type="text"
              value={aptClinician}
              onChange={(e) => setAptClinician(e.target.value)}
              placeholder="Clinician name"
              className="min-h-[44px] px-3 rounded-lg border border-slate-300 bg-white text-sm"
            />
            <select
              value={aptSpecialty}
              onChange={(e) => setAptSpecialty(e.target.value as Appointment['specialty'])}
              className="min-h-[44px] px-3 rounded-lg border border-slate-300 bg-white text-sm"
            >
              <option value="NEUROLOGY">Neurology</option>
              <option value="PHYSIOTHERAPY">Physiotherapy</option>
              <option value="SPEECH_THERAPY">Speech Therapy</option>
              <option value="OTHER">Other</option>
            </select>
            <input
              type="datetime-local"
              value={aptDateTime}
              onChange={(e) => setAptDateTime(e.target.value)}
              className="min-h-[44px] px-3 rounded-lg border border-slate-300 bg-white text-sm font-mono-tabular"
            />
            <button
              type="button"
              onClick={() => {
                if (!aptClinician.trim() || !aptDateTime) return;
                onAddAppointment({
                  appointmentId: `apt-${Date.now()}`,
                  clinicianName: aptClinician.trim(),
                  specialty: aptSpecialty,
                  scheduledDateTime: aptDateTime,
                  location: aptLocation.trim() || 'Clinic',
                  reminderEnabled: true,
                  notes: '',
                });
                setAptClinician('');
                setAptDateTime('');
                setAptLocation('');
              }}
              className="min-h-[44px] px-4 rounded-lg bg-blue-700 text-white text-sm font-semibold"
            >
              Add Visit
            </button>
          </div>

          {state.appointments.length === 0 ? (
            <p className="text-sm text-slate-600">No upcoming appointments added yet.</p>
          ) : (
            <div className="divide-y divide-slate-100">
              {state.appointments.map((apt) => (
                <div key={apt.appointmentId} className="py-3 flex flex-wrap justify-between gap-2 text-sm">
                  <div>
                    <p className="font-semibold text-slate-900">
                      {apt.clinicianName} · {apt.specialty}
                      {apt.isSimulatedDemo ? ' [Demo]' : ''}
                    </p>
                    <p className="text-xs text-slate-500">{apt.location}</p>
                  </div>
                  <span className="font-mono-tabular text-xs font-semibold text-blue-800">
                    {apt.scheduledDateTime.replace('T', ' ')}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 5: MEDICAL DOCUMENTS */}
      {subTab === 'documents' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              Medical Documents &amp; Records
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Uploaded documents are stored for reference only—PAEORA never treats uploaded files as active prescription changes without your manual review.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs items-center">
            <input
              type="text"
              value={docTitle}
              onChange={(e) => setDocTitle(e.target.value)}
              placeholder="Document title (e.g., Blood Panel)"
              className="min-h-[44px] px-3 rounded-lg border border-slate-300 bg-white text-sm"
            />
            <select
              value={docCategory}
              onChange={(e) => setDocCategory(e.target.value as MedicalDocument['category'])}
              className="min-h-[44px] px-3 rounded-lg border border-slate-300 bg-white text-sm"
            >
              <option value="PRESCRIPTION">Prescription</option>
              <option value="LAB_REPORT">Lab Report</option>
              <option value="CLINICIAN_NOTE">Clinician Note</option>
              <option value="OTHER">Other</option>
            </select>
            <label className="min-h-[44px] px-4 rounded-lg bg-slate-900 text-white text-sm font-semibold flex items-center justify-center cursor-pointer hover:bg-slate-800">
              <span>Select File to Record</span>
              <input type="file" onChange={handleFilePick} className="hidden" />
            </label>
          </div>

          {state.documents.length === 0 ? (
            <p className="text-sm text-slate-600">No medical documents uploaded yet.</p>
          ) : (
            <div className="divide-y divide-slate-100">
              {state.documents.map((d) => (
                <div key={d.documentId} className="py-3 flex flex-wrap justify-between gap-2 text-sm">
                  <div>
                    <p className="font-semibold text-slate-900">
                      {d.title}
                      {d.isSimulatedDemo ? ' [Demo]' : ''}
                    </p>
                    <p className="text-xs text-slate-500">
                      {d.category} · {d.fileName} ({d.fileSizeLabel})
                    </p>
                  </div>
                  <span className="font-mono-tabular text-xs text-slate-500">
                    {d.uploadedAtUtc.slice(0, 10)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
