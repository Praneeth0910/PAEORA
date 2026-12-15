import React from 'react';
import {
  Activity,
  Brain,
  Dumbbell,
  Footprints,
  Mic,
  PenTool,
  Radio,
  ShieldCheck,
} from 'lucide-react';
import { MotorState, PaeoraAppState } from '../types/paeora';

interface ActivitiesHubProps {
  state: PaeoraAppState;
  motorState: MotorState;
  onChangeMotorState: (ms: MotorState) => void;
  onSelectModule: (moduleId: 'M1' | 'M2' | 'M3' | 'M4' | 'M5' | 'M6') => void;
}

export const ActivitiesHub: React.FC<ActivitiesHubProps> = ({
  state,
  motorState,
  onChangeMotorState,
  onSelectModule,
}) => {
  const isSeatedLocked =
    state.medicalProfile.seatedOnlyRequired ||
    state.medicalProfile.cohortTag === 'PSP_MSA_CBS';

  const groups: {
    title: string;
    subtitle: string;
    modules: {
      id: 'M1' | 'M2' | 'M3' | 'M4' | 'M5' | 'M6';
      name: string;
      time: string;
      desc: string;
      icon: React.FC<{ className?: string }>;
    }[];
  }[] = [
    {
      title: 'Movement & Motor Monitoring',
      subtitle: 'Objective timing, handwriting kinematics, and safety-gated mobility checks',
      modules: [
        {
          id: 'M3',
          name: 'Digital Handwriting & Micrographia',
          time: '1–2 min',
          desc: 'Spiral & letter canvas measuring speed, pause ratio, normalized jerk, and tremor spectrum.',
          icon: PenTool,
        },
        {
          id: 'M4',
          name: 'Seated Motor & Voice Assessment',
          time: '1–2 min',
          desc: '12s finger-tapping timing (active bradykinesia) and sustained /a/ vocal acoustics.',
          icon: Mic,
        },
        {
          id: 'M5',
          name: 'Gait & Balance Monitoring',
          time: '1–3 min',
          desc: isSeatedLocked
            ? 'Locked to Seated Ankle-Tap Alternative for fall protection.'
            : 'Wall-adjacent balance, guarded IMU walk, and seated ankle-tap pacing.',
          icon: Footprints,
        },
      ],
    },
    {
      title: 'Rehabilitation',
      subtitle: 'Deterministic rhythm pacing and clinician-defined guided upper-limb practice',
      modules: [
        {
          id: 'M1',
          name: 'Rhythmic Auditory Stimulation',
          time: '2–5 min',
          desc: 'Audio & haptic pulse pacing with ±2 BPM steppers and beat-sync cadence feedback.',
          icon: Radio,
        },
        {
          id: 'M2',
          name: 'Environment-Aware Safe Rehab',
          time: '3–5 min',
          desc: '3-stage safety check and guided seated/supported reaching from clinical library.',
          icon: Dumbbell,
        },
      ],
    },
    {
      title: 'Cognitive & Non-Motor Care',
      subtitle: 'Memory, reaction speed, sleep source tracking, and Bristol stool GI diary',
      modules: [
        {
          id: 'M6',
          name: 'Cognitive Exercises & Symptom Diary',
          time: '2–3 min',
          desc: 'Adaptive sequence memory + reaction exercise, sleep log, and 1-tap GI symptom log.',
          icon: Brain,
        },
      ],
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header + Motor Context Bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900">
            Monitoring &amp; Rehabilitation Modules
          </h2>
          <p className="text-xs text-slate-600 mt-0.5 flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-teal-700" />
            <span>
              Safety Posture: {state.medicalProfile.cohortTag} ·{' '}
              {isSeatedLocked ? 'Seated-Only Safe Mode' : 'Seated & Supported Standing Allowed'}
            </span>
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-600">Current State Context:</span>
          {(['ON', 'OFF', 'DYSKINESIA'] as MotorState[]).map((ms) => (
            <button
              key={ms}
              type="button"
              onClick={() => onChangeMotorState(ms)}
              className={`min-h-[42px] px-3.5 rounded-xl border text-xs font-bold ${
                motorState === ms
                  ? 'bg-teal-700 text-white border-teal-700'
                  : 'bg-white text-slate-700 border-slate-300'
              }`}
            >
              {ms}
            </button>
          ))}
        </div>
      </div>

      {/* Grouped Module Grid */}
      {groups.map((grp) => (
        <section key={grp.title} className="space-y-3">
          <div>
            <h3 className="font-display text-base font-bold text-slate-900">{grp.title}</h3>
            <p className="text-xs text-slate-500">{grp.subtitle}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {grp.modules.map((m) => {
              const Icon = m.icon;
              const sessionCount = state.sessions.filter((s) => s.moduleId === m.id).length;
              const isPlanned = state.lastDailyPlanModules.includes(m.id);
              return (
                <div
                  key={m.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span className="flex items-center gap-1.5 font-semibold text-slate-700">
                        <Icon className="h-4 w-4 text-blue-700" />
                        Module {m.id.slice(1)}
                      </span>
                      <span className="font-mono-tabular">
                        {m.time} · {isPlanned ? 'Today’s Plan' : 'Optional'}
                      </span>
                    </div>
                    <h4 className="font-display text-base font-bold text-slate-900">{m.name}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">{m.desc}</p>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-slate-100">
                    <p className="font-mono-tabular text-xs text-slate-500">
                      {sessionCount} recorded {sessionCount === 1 ? 'session' : 'sessions'}
                    </p>
                    <button
                      type="button"
                      onClick={() => onSelectModule(m.id)}
                      className="w-full min-h-[52px] rounded-xl bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 flex items-center justify-center gap-2"
                    >
                      <Activity className="h-4 w-4" />
                      <span>Open Module {m.id.slice(1)}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
};
