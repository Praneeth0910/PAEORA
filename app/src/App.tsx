import React, { useEffect, useRef, useState } from 'react';
import {
  Activity,
  BarChart3,
  HeartPulse,
  Home,
  RotateCcw,
  ShieldCheck,
  User,
} from 'lucide-react';
import { ActivitiesHub } from './components/ActivitiesHub';
import { CareHub } from './components/CareHub';
import { HomeDashboard } from './components/HomeDashboard';
import { Module1Ras } from './components/modules/Module1Ras';
import { Module2EnvRehab } from './components/modules/Module2EnvRehab';
import { Module3Handwriting } from './components/modules/Module3Handwriting';
import { Module4MotorVoice } from './components/modules/Module4MotorVoice';
import { Module5GaitBalance } from './components/modules/Module5GaitBalance';
import { Module6CognitiveNonMotor } from './components/modules/Module6CognitiveNonMotor';
import { OnboardingFlow } from './components/OnboardingFlow';
import { ProfileHub } from './components/ProfileHub';
import { ReportsHub } from './components/ReportsHub';
import {
  createSimulatedDemoState,
  eraseVaultState,
  loadVaultState,
  saveVaultState,
  todayIsoDate,
} from './services/storageVault';
import {
  Appointment,
  AssessmentSession,
  DailyCheckIn,
  MedicalDocument,
  MotorState,
  NonMotorEntry,
  PaeoraAppState,
  Prescription,
} from './types/paeora';

type NavTab = 'HOME' | 'CARE' | 'ACTIVITIES' | 'REPORTS' | 'PROFILE';
type CareSubTab = 'meds' | 'history' | 'checkin' | 'appointments' | 'documents';
type ModuleId = 'M1' | 'M2' | 'M3' | 'M4' | 'M5' | 'M6';

export default function App() {
  const [state, setState] = useState<PaeoraAppState>(() => loadVaultState());
  const [activeTab, setActiveTab] = useState<NavTab>('HOME');
  const [careSubTab, setCareSubTab] = useState<CareSubTab>('meds');
  const [activeModule, setActiveModule] = useState<ModuleId | null>(null);
  const [motorState, setMotorState] = useState<MotorState>('ON');

  // 350ms tremor guard + 5-second persistent Undo banner
  const lastActionMsRef = useRef<number>(0);
  const undoTimerRef = useRef<number | null>(null);
  const [undoBanner, setUndoBanner] = useState<{
    label: string;
    snapshot: PaeoraAppState;
  } | null>(null);

  useEffect(() => {
    saveVaultState(state);
  }, [state]);

  useEffect(() => {
    return () => {
      if (undoTimerRef.current) window.clearTimeout(undoTimerRef.current);
    };
  }, []);

  const canAcceptMutatingTap = () => {
    const now = performance.now();
    if (now - lastActionMsRef.current < 350) return false;
    lastActionMsRef.current = now;
    return true;
  };

  const applyWithUndo = (
    label: string,
    updater: (prev: PaeoraAppState) => PaeoraAppState,
  ) => {
    if (!canAcceptMutatingTap()) return;
    setState((prev) => {
      if (undoTimerRef.current) window.clearTimeout(undoTimerRef.current);
      setUndoBanner({ label, snapshot: prev });
      undoTimerRef.current = window.setTimeout(() => {
        setUndoBanner(null);
      }, 5000);
      return updater(prev);
    });
  };

  const handleUndo = () => {
    if (!undoBanner) return;
    if (undoTimerRef.current) window.clearTimeout(undoTimerRef.current);
    setState(undoBanner.snapshot);
    setUndoBanner(null);
  };

  const handleLoadDemo = () => {
    const demo = createSimulatedDemoState();
    setState(demo);
    setActiveTab('HOME');
    setActiveModule(null);
  };

  const handleEraseVault = () => {
    const fresh = eraseVaultState();
    setState(fresh);
    setActiveTab('HOME');
    setActiveModule(null);
    setUndoBanner(null);
  };

  const handleLogMedication = (
    prescriptionId: string,
    medName: string,
    dosageLabel: string,
    scheduledTime: string,
    status: 'TAKEN' | 'SKIPPED' | 'SNOOZED',
    skipReason?: string,
  ) => {
    const today = todayIsoDate();
    const nowIso = new Date().toISOString();
    applyWithUndo(`${medName} (${scheduledTime}) marked ${status}`, (prev) => ({
      ...prev,
      medicationEvents: [
        {
          eventId: `me-${Date.now()}`,
          prescriptionId,
          medicationName: medName,
          dosageLabel,
          scheduledDate: today,
          scheduledTime,
          status,
          userConfirmedAtUtc: nowIso,
          skipReason,
        },
        ...prev.medicationEvents.filter(
          (e) =>
            !(
              e.prescriptionId === prescriptionId &&
              e.scheduledDate === today &&
              e.scheduledTime === scheduledTime &&
              e.status === 'SNOOZED'
            ),
        ),
      ],
    }));
  };

  const handleAddOrVersionPrescription = (
    rx: Prescription,
    supersedesId?: string,
  ) => {
    applyWithUndo(`Saved prescription ${rx.medicationName}`, (prev) => ({
      ...prev,
      prescriptions: [
        rx,
        ...prev.prescriptions.map((p) =>
          p.prescriptionId === supersedesId
            ? { ...p, active: false, supersededById: rx.prescriptionId }
            : p,
        ),
      ],
    }));
  };

  const handleSaveCheckIn = (checkIn: DailyCheckIn) => {
    setMotorState(checkIn.motorState);
    applyWithUndo(`Saved daily check-in (${checkIn.motorState})`, (prev) => ({
      ...prev,
      medicalProfile: checkIn.fallOrNearFall
        ? { ...prev.medicalProfile, seatedOnlyRequired: true }
        : prev.medicalProfile,
      checkIns: [checkIn, ...prev.checkIns],
    }));
    setActiveTab('HOME');
  };

  const handleAddAppointment = (apt: Appointment) => {
    setState((prev) => ({
      ...prev,
      appointments: [apt, ...prev.appointments],
    }));
  };

  const handleAddDocument = (doc: MedicalDocument) => {
    setState((prev) => ({
      ...prev,
      documents: [doc, ...prev.documents],
    }));
  };

  const handleSaveSession = (session: AssessmentSession) => {
    setState((prev) => ({
      ...prev,
      sessions: [session, ...prev.sessions],
    }));
  };

  const handleSaveNonMotor = (entry: NonMotorEntry) => {
    setState((prev) => ({
      ...prev,
      nonMotorEntries: [entry, ...prev.nonMotorEntries],
    }));
  };

  const openModule = (modId: ModuleId) => {
    setActiveTab('ACTIVITIES');
    setActiveModule(modId);
  };

  const a11yClasses = [
    state.profile.accessibility.highContrast ? 'bg-white text-black' : 'bg-slate-50 text-slate-900',
    state.profile.accessibility.largeTypography ? 'text-[17px]' : 'text-base',
  ].join(' ');

  // Guided Onboarding when not completed
  if (!state.profile.onboardingComplete) {
    return (
      <div className={a11yClasses}>
        <OnboardingFlow
          state={state}
          onComplete={(nextState, startModuleId) => {
            setState(nextState);
            if (startModuleId) {
              setActiveTab('ACTIVITIES');
              setActiveModule(startModuleId);
            } else {
              setActiveTab('HOME');
            }
          }}
          onLoadDemo={handleLoadDemo}
        />
      </div>
    );
  }

  const navItems: { id: NavTab; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'HOME', label: 'Home', icon: Home },
    { id: 'CARE', label: 'Care', icon: HeartPulse },
    { id: 'ACTIVITIES', label: 'Activities', icon: Activity },
    { id: 'REPORTS', label: 'Reports', icon: BarChart3 },
    { id: 'PROFILE', label: 'Profile', icon: User },
  ];

  return (
    <div className={`min-h-screen pb-24 md:pb-10 ${a11yClasses}`}>
      {/* Desktop Top Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm print:hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-blue-700 text-white font-display font-bold flex items-center justify-center">
              P
            </div>
            <div>
              <p className="font-display font-bold text-slate-900 leading-none">PAEORA</p>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Offline-First Parkinson’s Companion · {state.medicalProfile.cohortTag}
              </p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isCurrent = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    if (item.id !== 'ACTIVITIES') setActiveModule(null);
                  }}
                  className={`min-h-[44px] px-4 rounded-xl text-sm font-semibold flex items-center gap-2 transition-colors ${
                    isCurrent
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 text-xs text-slate-600">
            <ShieldCheck className="h-4 w-4 text-emerald-700 shrink-0" />
            <span className="hidden sm:inline">Local Vault</span>
          </div>
        </div>
      </header>

      {/* Transparent Simulated Demo Banner (Rule 12) */}
      {state.isDemoModeActive && (
        <div className="bg-amber-100 border-b border-amber-300 text-amber-950 print:hidden">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold">
              Simulated Demo Data Active — Sample records for evaluation only, not real patient measurements.
            </span>
            <button
              type="button"
              onClick={handleEraseVault}
              className="min-h-[36px] px-3 rounded-lg bg-amber-900 text-white font-semibold"
            >
              Exit Demo &amp; Start Fresh
            </button>
          </div>
        </div>
      )}

      {/* 5-Second Persistent Undo Banner */}
      {undoBanner && (
        <div className="fixed bottom-20 md:bottom-6 right-4 left-4 md:left-auto md:w-96 z-40 rounded-xl border border-slate-800 bg-slate-900 text-white p-3.5 shadow-lg flex items-center justify-between gap-3 print:hidden">
          <span className="text-xs font-medium">{undoBanner.label}</span>
          <button
            type="button"
            onClick={handleUndo}
            className="min-h-[38px] px-3 rounded-lg bg-white text-slate-900 text-xs font-bold flex items-center gap-1 shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Undo</span>
          </button>
        </div>
      )}

      {/* Main Content Container */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
        {activeTab === 'HOME' && (
          <HomeDashboard
            state={state}
            onLogMedication={handleLogMedication}
            onOpenCheckIn={() => {
              setCareSubTab('checkin');
              setActiveTab('CARE');
            }}
            onOpenModule={openModule}
            onOpenReports={() => setActiveTab('REPORTS')}
            onOpenCareTab={() => {
              setCareSubTab('meds');
              setActiveTab('CARE');
            }}
            onOpenProfileTab={() => setActiveTab('PROFILE')}
          />
        )}

        {activeTab === 'CARE' && (
          <CareHub
            key={`care-${careSubTab}`}
            state={state}
            initialSubTab={careSubTab}
            onAddOrVersionPrescription={handleAddOrVersionPrescription}
            onLogMedication={handleLogMedication}
            onSaveCheckIn={handleSaveCheckIn}
            onAddAppointment={handleAddAppointment}
            onAddDocument={handleAddDocument}
          />
        )}

        {activeTab === 'ACTIVITIES' && (
          <>
            {activeModule === null && (
              <ActivitiesHub
                state={state}
                motorState={motorState}
                onChangeMotorState={setMotorState}
                onSelectModule={(id) => setActiveModule(id)}
              />
            )}
            {activeModule === 'M1' && (
              <Module1Ras
                state={state}
                motorState={motorState}
                onSaveSession={handleSaveSession}
                onBack={() => setActiveModule(null)}
              />
            )}
            {activeModule === 'M2' && (
              <Module2EnvRehab
                state={state}
                motorState={motorState}
                onSaveSession={handleSaveSession}
                onBack={() => setActiveModule(null)}
              />
            )}
            {activeModule === 'M3' && (
              <Module3Handwriting
                state={state}
                motorState={motorState}
                onSaveSession={handleSaveSession}
                onBack={() => setActiveModule(null)}
              />
            )}
            {activeModule === 'M4' && (
              <Module4MotorVoice
                state={state}
                motorState={motorState}
                onSaveSession={handleSaveSession}
                onBack={() => setActiveModule(null)}
              />
            )}
            {activeModule === 'M5' && (
              <Module5GaitBalance
                state={state}
                motorState={motorState}
                onSaveSession={handleSaveSession}
                onBack={() => setActiveModule(null)}
              />
            )}
            {activeModule === 'M6' && (
              <Module6CognitiveNonMotor
                state={state}
                motorState={motorState}
                onSaveSession={handleSaveSession}
                onSaveNonMotor={handleSaveNonMotor}
                onBack={() => setActiveModule(null)}
              />
            )}
          </>
        )}

        {activeTab === 'REPORTS' && (
          <ReportsHub
            state={state}
            onOpenCaregiverConsent={() => setActiveTab('PROFILE')}
          />
        )}

        {activeTab === 'PROFILE' && (
          <ProfileHub
            state={state}
            onUpdateState={(updater) => setState(updater)}
            onLoadDemo={handleLoadDemo}
            onEraseVault={handleEraseVault}
          />
        )}
      </main>

      {/* Mobile Bottom 5-Tab Navigation (<= 15% Viewport Height) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-30 border-t border-slate-200 bg-white px-2 py-1.5 grid grid-cols-5 gap-1 print:hidden">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isCurrent = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveTab(item.id);
                if (item.id !== 'ACTIVITIES') setActiveModule(null);
              }}
              className={`min-h-[52px] rounded-xl flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold ${
                isCurrent ? 'bg-blue-700 text-white' : 'text-slate-600'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
