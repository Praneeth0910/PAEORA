import React, { useState } from 'react';
import {
  Bell,
  CheckCircle2,
  Database,
  Download,
  HeartHandshake,
  Lock,
  ShieldAlert,
  Trash2,
  User,
} from 'lucide-react';
import {
  CohortTag,
  ConsentRecord,
  LanguageCode,
  PaeoraAppState,
} from '../types/paeora';

interface ProfileHubProps {
  state: PaeoraAppState;
  onUpdateState: (updater: (prev: PaeoraAppState) => PaeoraAppState) => void;
  onLoadDemo: () => void;
  onEraseVault: () => void;
}

const LANGUAGES: { code: LanguageCode; label: string }[] = [
  { code: 'EN', label: 'English' },
  { code: 'HI', label: 'हिन्दी (Hindi)' },
  { code: 'KN', label: 'ಕನ್ನಡ (Kannada)' },
  { code: 'TE', label: 'తెలుగు (Telugu)' },
  { code: 'TA', label: 'தமிழ் (Tamil)' },
];

export const ProfileHub: React.FC<ProfileHubProps> = ({
  state,
  onUpdateState,
  onLoadDemo,
  onEraseVault,
}) => {
  const [confirmEraseStep, setConfirmEraseStep] = useState(false);
  const [savedNotice, setSavedNotice] = useState('');

  // Local caregiver add inputs
  const [newCgName, setNewCgName] = useState('');
  const [newCgRelation, setNewCgRelation] = useState('Family Member');
  const [newCgContact, setNewCgContact] = useState('');

  const flashSaved = (msg: string) => {
    setSavedNotice(msg);
    window.setTimeout(() => setSavedNotice(''), 2500);
  };

  const toggleConsent = (scope: ConsentRecord['scope']) => {
    const now = new Date().toISOString();
    onUpdateState((prev) => ({
      ...prev,
      consents: prev.consents.map((c) =>
        c.scope === scope ? { ...c, granted: !c.granted, updatedAtUtc: now } : c,
      ),
      auditLog: [
        {
          auditId: `audit-${Date.now()}`,
          timestampUtc: now,
          action: 'CONSENT_UPDATED',
          detail: `Toggled consent scope ${scope}.`,
        },
        ...prev.auditLog,
      ],
    }));
    flashSaved('Consent preference updated.');
  };

  const handleExportVault = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `paeora-health-vault-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleAddCaregiver = () => {
    if (!newCgName.trim()) return;
    const now = new Date().toISOString();
    onUpdateState((prev) => ({
      ...prev,
      caregivers: [
        {
          caregiverId: `cg-${Date.now()}`,
          name: newCgName.trim(),
          relation: newCgRelation.trim() || 'Caregiver',
          contact: newCgContact.trim(),
          shareAdherence: true,
          shareReports: true,
          missedDoseAlerts: true,
          safetyAbortAlerts: true,
          active: true,
          grantedAtUtc: now,
        },
        ...prev.caregivers,
      ],
      auditLog: [
        {
          auditId: `audit-${Date.now()}`,
          timestampUtc: now,
          action: 'CAREGIVER_LINKED',
          detail: `Added caregiver ${newCgName.trim()}.`,
        },
        ...prev.auditLog,
      ],
    }));
    setNewCgName('');
    setNewCgContact('');
    flashSaved('Caregiver added.');
  };

  return (
    <div className="space-y-6">
      {savedNotice && (
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-900 flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4" />
          <span>{savedNotice}</span>
        </div>
      )}

      {/* 1. Patient Profile & Language */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
        <h2 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
          <User className="h-5 w-5 text-blue-700" />
          <span>Patient Profile &amp; Emergency Contact</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <label className="block space-y-1">
            <span className="font-semibold text-slate-700">Full Name</span>
            <input
              type="text"
              value={state.profile.fullName}
              onChange={(e) =>
                onUpdateState((prev) => ({
                  ...prev,
                  profile: { ...prev.profile, fullName: e.target.value },
                }))
              }
              className="w-full min-h-[46px] px-3 rounded-xl border border-slate-300 text-sm"
            />
          </label>
          <label className="block space-y-1">
            <span className="font-semibold text-slate-700">Preferred Greeting Name</span>
            <input
              type="text"
              value={state.profile.preferredName}
              onChange={(e) =>
                onUpdateState((prev) => ({
                  ...prev,
                  profile: { ...prev.profile, preferredName: e.target.value },
                }))
              }
              className="w-full min-h-[46px] px-3 rounded-xl border border-slate-300 text-sm"
            />
          </label>
          <label className="block space-y-1">
            <span className="font-semibold text-slate-700">Preferred Language</span>
            <select
              value={state.profile.preferredLanguage}
              onChange={(e) =>
                onUpdateState((prev) => ({
                  ...prev,
                  profile: {
                    ...prev.profile,
                    preferredLanguage: e.target.value as LanguageCode,
                  },
                }))
              }
              className="w-full min-h-[46px] px-3 rounded-xl border border-slate-300 bg-white text-sm"
            >
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <label className="block space-y-1">
            <span className="font-semibold text-slate-700">Emergency Contact Name</span>
            <input
              type="text"
              value={state.profile.emergencyContactName}
              onChange={(e) =>
                onUpdateState((prev) => ({
                  ...prev,
                  profile: { ...prev.profile, emergencyContactName: e.target.value },
                }))
              }
              className="w-full min-h-[46px] px-3 rounded-xl border border-slate-300 text-sm"
            />
          </label>
          <label className="block space-y-1">
            <span className="font-semibold text-slate-700">Emergency Contact Phone</span>
            <input
              type="tel"
              value={state.profile.emergencyContactPhone}
              onChange={(e) =>
                onUpdateState((prev) => ({
                  ...prev,
                  profile: { ...prev.profile, emergencyContactPhone: e.target.value },
                }))
              }
              className="w-full min-h-[46px] px-3 rounded-xl border border-slate-300 text-sm font-mono-tabular"
            />
          </label>
        </div>
      </section>

      {/* 2. Medical Profile & Clinician-Entered Safety Posture */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
        <div>
          <h2 className="font-display text-lg font-bold text-slate-900">
            Medical Profile &amp; Safety Posture
          </h2>
          <p className="text-xs text-slate-500">
            Cohort and Hoehn &amp; Yahr stage tags are strictly clinician-documented and never algorithmically predicted.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <label className="block space-y-1">
            <span className="font-semibold text-slate-700">Clinical Cohort</span>
            <select
              value={state.medicalProfile.cohortTag}
              onChange={(e) => {
                const tag = e.target.value as CohortTag;
                onUpdateState((prev) => ({
                  ...prev,
                  medicalProfile: {
                    ...prev.medicalProfile,
                    cohortTag: tag,
                    seatedOnlyRequired:
                      tag === 'PSP_MSA_CBS' ? true : prev.medicalProfile.seatedOnlyRequired,
                  },
                }));
              }}
              className="w-full min-h-[46px] px-3 rounded-xl border border-slate-300 bg-white text-sm"
            >
              <option value="PD">Parkinson’s Disease (PD)</option>
              <option value="ET">Essential Tremor (ET)</option>
              <option value="PSP_MSA_CBS">PSP / MSA / CBS (Seated Lock)</option>
              <option value="POST_STROKE">Post-Stroke Rehab</option>
              <option value="ATAXIA">Ataxia</option>
            </select>
          </label>
          <label className="block space-y-1">
            <span className="font-semibold text-slate-700">Clinician-Documented Stage</span>
            <input
              type="text"
              value={state.medicalProfile.clinicianDocumentedStage}
              onChange={(e) =>
                onUpdateState((prev) => ({
                  ...prev,
                  medicalProfile: {
                    ...prev.medicalProfile,
                    clinicianDocumentedStage: e.target.value,
                  },
                }))
              }
              className="w-full min-h-[46px] px-3 rounded-xl border border-slate-300 text-sm"
            />
          </label>
          <label className="block space-y-1">
            <span className="font-semibold text-slate-700">Treating Neurologist</span>
            <input
              type="text"
              value={state.medicalProfile.treatingNeurologist}
              onChange={(e) =>
                onUpdateState((prev) => ({
                  ...prev,
                  medicalProfile: {
                    ...prev.medicalProfile,
                    treatingNeurologist: e.target.value,
                  },
                }))
              }
              className="w-full min-h-[46px] px-3 rounded-xl border border-slate-300 text-sm"
            />
          </label>
        </div>

        <label className="flex items-start gap-3 p-4 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer">
          <input
            type="checkbox"
            checked={state.medicalProfile.seatedOnlyRequired}
            onChange={(e) =>
              onUpdateState((prev) => ({
                ...prev,
                medicalProfile: {
                  ...prev.medicalProfile,
                  seatedOnlyRequired: e.target.checked,
                },
              }))
            }
            className="mt-0.5 h-5 w-5"
          />
          <span className="text-xs text-slate-800">
            <strong>Enforce Seated-Only Safety Lock:</strong> Restricts standing walking tasks in Modules 1, 2, and 5 to seated or wall-safe alternatives.
          </span>
        </label>
      </section>

      {/* 3. Accessibility & Tremor Overrides */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
        <h2 className="font-display text-lg font-bold text-slate-900">
          Accessibility &amp; Motor-Friendly Preferences
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
          {(
            [
              { key: 'highContrast', label: 'High Contrast (AAA Palette)' },
              { key: 'largeTypography', label: 'Large Typography Scale' },
              { key: 'reducedMotion', label: 'Zero Decorative Motion' },
              { key: 'voiceGuidance', label: 'Spoken Prompt Guidance' },
              { key: 'aphasiaTouchOnly', label: 'Aphasia Touch-Only Mode' },
            ] as const
          ).map((item) => {
            const active = state.profile.accessibility[item.key];
            return (
              <button
                key={item.key}
                type="button"
                onClick={() =>
                  onUpdateState((prev) => ({
                    ...prev,
                    profile: {
                      ...prev.profile,
                      accessibility: {
                        ...prev.profile.accessibility,
                        [item.key]: !prev.profile.accessibility[item.key],
                      },
                    },
                  }))
                }
                className={`min-h-[52px] px-4 rounded-xl border text-left font-semibold flex items-center justify-between ${
                  active
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-800 border-slate-300'
                }`}
              >
                <span>{item.label}</span>
                <span>{active ? 'ON' : 'OFF'}</span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() =>
              onUpdateState((prev) => ({
                ...prev,
                profile: {
                  ...prev.profile,
                  accessibility: {
                    ...prev.profile.accessibility,
                    handedness:
                      prev.profile.accessibility.handedness === 'RIGHT' ? 'LEFT' : 'RIGHT',
                  },
                },
              }))
            }
            className="min-h-[52px] px-4 rounded-xl border border-slate-300 bg-white text-left font-semibold flex items-center justify-between text-slate-800"
          >
            <span>Dominant Hand</span>
            <span>{state.profile.accessibility.handedness}</span>
          </button>
        </div>
      </section>

      {/* 4. Caregivers & Granular DPDP Consent Ledger */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
            <HeartHandshake className="h-5 w-5 text-teal-700" />
            <span>Caregiver Connections</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
            <input
              type="text"
              value={newCgName}
              onChange={(e) => setNewCgName(e.target.value)}
              placeholder="Caregiver name"
              className="min-h-[44px] px-3 rounded-lg border border-slate-300 text-sm"
            />
            <input
              type="text"
              value={newCgRelation}
              onChange={(e) => setNewCgRelation(e.target.value)}
              placeholder="Relation"
              className="min-h-[44px] px-3 rounded-lg border border-slate-300 text-sm"
            />
            <button
              type="button"
              onClick={handleAddCaregiver}
              className="min-h-[44px] px-4 rounded-lg bg-blue-700 text-white text-xs font-semibold"
            >
              Add Caregiver
            </button>
          </div>

          {state.caregivers.length === 0 ? (
            <p className="text-xs text-slate-600">No caregiver linked yet.</p>
          ) : (
            <div className="divide-y divide-slate-100">
              {state.caregivers.map((cg) => (
                <div
                  key={cg.caregiverId}
                  className="py-3 flex items-center justify-between gap-2 text-xs"
                >
                  <div>
                    <p className="font-bold text-slate-900">
                      {cg.name} ({cg.relation})
                    </p>
                    <p className="text-slate-500">
                      Status: {cg.active ? 'Active Access' : 'Revoked'} · {cg.contact || 'No phone'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateState((prev) => ({
                        ...prev,
                        caregivers: prev.caregivers.map((item) =>
                          item.caregiverId === cg.caregiverId
                            ? {
                                ...item,
                                active: !item.active,
                                revokedAtUtc: item.active
                                  ? new Date().toISOString()
                                  : undefined,
                              }
                            : item,
                        ),
                      }))
                    }
                    className={`min-h-[40px] px-3 rounded-lg border font-semibold ${
                      cg.active
                        ? 'border-red-300 text-red-800 bg-red-50'
                        : 'border-slate-300 text-slate-800 bg-white'
                    }`}
                  >
                    {cg.active ? 'Revoke' : 'Restore'}
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
            <Lock className="h-5 w-5 text-blue-700" />
            <span>DPDP Act Consent Controls</span>
          </h2>
          <div className="space-y-2.5">
            {state.consents.map((c) => (
              <div
                key={c.consentId}
                className="flex items-center justify-between gap-3 p-3 rounded-xl border border-slate-200 text-xs"
              >
                <div>
                  <p className="font-semibold text-slate-900">{c.label}</p>
                  <p className="font-mono-tabular text-[11px] text-slate-500">
                    Updated: {c.updatedAtUtc.slice(0, 10)}
                  </p>
                </div>
                <button
                  type="button"
                  disabled={c.scope === 'LOCAL_VAULT'}
                  onClick={() => toggleConsent(c.scope)}
                  className={`min-h-[40px] px-3.5 rounded-lg font-bold disabled:opacity-60 ${
                    c.granted
                      ? 'bg-emerald-700 text-white'
                      : 'bg-slate-200 text-slate-800'
                  }`}
                >
                  {c.granted ? 'Granted' : 'Off'}
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* 5. Notifications & Vault Management (Export / Demo / 1-Tap Erase) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
            <Bell className="h-5 w-5 text-slate-700" />
            <span>Reminder &amp; Quiet-Hours Settings</span>
          </h2>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <label className="block space-y-1">
              <span className="font-semibold text-slate-700">Quiet Hours Start</span>
              <input
                type="time"
                value={state.notifications.quietHoursStart}
                onChange={(e) =>
                  onUpdateState((prev) => ({
                    ...prev,
                    notifications: {
                      ...prev.notifications,
                      quietHoursStart: e.target.value,
                    },
                  }))
                }
                className="w-full min-h-[44px] px-3 rounded-lg border border-slate-300 font-mono-tabular"
              />
            </label>
            <label className="block space-y-1">
              <span className="font-semibold text-slate-700">Quiet Hours End</span>
              <input
                type="time"
                value={state.notifications.quietHoursEnd}
                onChange={(e) =>
                  onUpdateState((prev) => ({
                    ...prev,
                    notifications: {
                      ...prev.notifications,
                      quietHoursEnd: e.target.value,
                    },
                  }))
                }
                className="w-full min-h-[44px] px-3 rounded-lg border border-slate-300 font-mono-tabular"
              />
            </label>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
            <Database className="h-5 w-5 text-slate-700" />
            <span>Data Export, Demo Mode &amp; Vault Erase</span>
          </h2>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleExportVault}
              className="min-h-[48px] px-4 rounded-xl bg-slate-900 text-white text-xs font-semibold flex items-center gap-2"
            >
              <Download className="h-4 w-4" />
              <span>Export Complete JSON Archive</span>
            </button>

            <button
              type="button"
              onClick={onLoadDemo}
              className="min-h-[48px] px-4 rounded-xl border border-blue-300 bg-blue-50 text-blue-900 text-xs font-semibold"
            >
              Load Simulated Demo Patient
            </button>

            {!confirmEraseStep ? (
              <button
                type="button"
                onClick={() => setConfirmEraseStep(true)}
                className="min-h-[48px] px-4 rounded-xl border border-red-300 bg-red-50 text-red-900 text-xs font-semibold flex items-center gap-1.5"
              >
                <Trash2 className="h-4 w-4" />
                <span>Erase Local Vault</span>
              </button>
            ) : (
              <div className="w-full rounded-xl border border-red-300 bg-red-50 p-4 space-y-3 text-xs text-red-950">
                <p className="font-bold flex items-center gap-1.5">
                  <ShieldAlert className="h-4 w-4" />
                  Confirm Permanent Erase of Local Vault?
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmEraseStep(false);
                      onEraseVault();
                    }}
                    className="min-h-[44px] px-4 rounded-lg bg-red-700 text-white font-bold"
                  >
                    Yes, Erase All Local Data
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmEraseStep(false)}
                    className="min-h-[44px] px-4 rounded-lg border border-slate-300 bg-white font-semibold"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
