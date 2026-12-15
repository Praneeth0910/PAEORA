import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Brain,
  CheckCircle2,
  ClipboardList,
  ShieldAlert,
} from 'lucide-react';
import { todayIsoDate } from '../../services/storageVault';
import {
  AssessmentSession,
  MotorState,
  NonMotorEntry,
  PaeoraAppState,
} from '../../types/paeora';

interface Module6CognitiveNonMotorProps {
  state: PaeoraAppState;
  motorState: MotorState;
  onSaveSession: (session: AssessmentSession) => void;
  onSaveNonMotor: (entry: NonMotorEntry) => void;
  onBack: () => void;
}

const BRISTOL_TYPES = [
  { type: 1, label: 'Type 1', desc: 'Separate hard lumps (difficult to pass)' },
  { type: 2, label: 'Type 2', desc: 'Lumpy and sausage-shaped' },
  { type: 3, label: 'Type 3', desc: 'Sausage-shaped with surface cracks' },
  { type: 4, label: 'Type 4', desc: 'Smooth and soft sausage (typical)' },
  { type: 5, label: 'Type 5', desc: 'Soft blobs with clear edges' },
  { type: 6, label: 'Type 6', desc: 'Mushy / fluffy pieces' },
  { type: 7, label: 'Type 7', desc: 'Watery, no solid pieces' },
];

export const Module6CognitiveNonMotor: React.FC<Module6CognitiveNonMotorProps> = ({
  state,
  motorState,
  onSaveSession,
  onSaveNonMotor,
  onBack,
}) => {
  const [tab, setTab] = useState<'COGNITIVE' | 'NONMOTOR'>('COGNITIVE');

  // 6A: Working Memory Sequence Staircase (2-up-1-down span length) + Reaction Time
  const [spanLen, setSpanLen] = useState<number>(3);
  const [trialIndex, setTrialIndex] = useState<number>(0);
  const [streakCorrect, setStreakCorrect] = useState<number>(0);
  const [phase, setPhase] = useState<'READY' | 'SHOWING' | 'INPUT' | 'REACTION' | 'DONE'>('READY');
  const [sequence, setSequence] = useState<number[]>([]);
  const [activeTile, setActiveTile] = useState<number | null>(null);
  const [userSeq, setUserSeq] = useState<number[]>([]);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [maxSpanReached, setMaxSpanReached] = useState<number>(3);

  // Simple RT probe after sequence trials
  const [rtReady, setRtReady] = useState(false);
  const [rtShowTime, setRtShowTime] = useState(0);
  const [rtMsList, setRtMsList] = useState<number[]>([]);
  const [cogStartIso, setCogStartIso] = useState('');

  const seqTimerRef = useRef<number | null>(null);
  const rtTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (seqTimerRef.current) window.clearTimeout(seqTimerRef.current);
      if (rtTimeoutRef.current) window.clearTimeout(rtTimeoutRef.current);
    };
  }, []);

  const launchSequenceTrial = (length: number) => {
    const seq: number[] = [];
    for (let i = 0; i < length; i++) {
      seq.push(Math.floor(Math.random() * 6));
    }
    setSequence(seq);
    setUserSeq([]);
    setPhase('SHOWING');

    let step = 0;
    const playStep = () => {
      if (step >= seq.length) {
        setActiveTile(null);
        setPhase('INPUT');
        return;
      }
      setActiveTile(seq[step]);
      seqTimerRef.current = window.setTimeout(() => {
        setActiveTile(null);
        step++;
        seqTimerRef.current = window.setTimeout(playStep, 280);
      }, 650);
    };
    seqTimerRef.current = window.setTimeout(playStep, 400);
  };

  const startCognitiveRun = () => {
    setSpanLen(3);
    setMaxSpanReached(3);
    setTrialIndex(0);
    setStreakCorrect(0);
    setCorrectCount(0);
    setRtMsList([]);
    setCogStartIso(new Date().toISOString());
    launchSequenceTrial(3);
  };

  const triggerReactionProbe = () => {
    setPhase('REACTION');
    setRtReady(false);
    const delay = 1100 + Math.floor(Math.random() * 1400);
    rtTimeoutRef.current = window.setTimeout(() => {
      setRtShowTime(performance.now());
      setRtReady(true);
    }, delay);
  };

  const handleTileTap = (tile: number) => {
    if (phase !== 'INPUT') return;
    const next = [...userSeq, tile];
    setUserSeq(next);
    if (next.length < sequence.length) return;

    const isMatch = sequence.every((val, i) => val === next[i]);
    const nextTrial = trialIndex + 1;
    setTrialIndex(nextTrial);

    let nextSpan = spanLen;
    if (isMatch) {
      setCorrectCount((c) => c + 1);
      const nextStreak = streakCorrect + 1;
      if (nextStreak >= 2) {
        nextSpan = Math.min(6, spanLen + 1);
        setSpanLen(nextSpan);
        setMaxSpanReached((m) => Math.max(m, nextSpan));
        setStreakCorrect(0);
      } else {
        setStreakCorrect(nextStreak);
      }
    } else {
      nextSpan = Math.max(2, spanLen - 1);
      setSpanLen(nextSpan);
      setStreakCorrect(0);
    }

    if (nextTrial >= 4) {
      triggerReactionProbe();
    } else {
      launchSequenceTrial(nextSpan);
    }
  };

  const handleRtTap = () => {
    if (!rtReady) return;
    const rt = Math.round(performance.now() - rtShowTime);
    const updated = [...rtMsList, rt];
    setRtMsList(updated);
    if (updated.length >= 3) {
      setPhase('DONE');
    } else {
      triggerReactionProbe();
    }
  };

  const meanRtMs =
    rtMsList.length > 0
      ? Math.round(rtMsList.reduce((a, b) => a + b, 0) / rtMsList.length)
      : 0;
  const accuracyPct = trialIndex > 0 ? Math.round((correctCount / trialIndex) * 100) : 0;

  const saveCognitiveSession = () => {
    onSaveSession({
      sessionId: `sess-m6-cog-${Date.now()}`,
      moduleId: 'M6',
      moduleName: 'Cognitive & Non-Motor Care',
      activityType: 'Working Memory & Reaction Exercise',
      definitionId: 'DEF_M6_COG_STAIRCASE_V1',
      algorithmVersion: '1.0.0',
      sessionDate: todayIsoDate(),
      startTimestampUtc: cogStartIso || new Date().toISOString(),
      endTimestampUtc: new Date().toISOString(),
      motorStateContext: motorState,
      deviceInfo: navigator.userAgent.slice(0, 48),
      rawMediaRetained: false,
      measurementQuality: 'HIGH',
      resultStatus: 'COMPLETED',
      measurements: [
        {
          key: 'cog_accuracy',
          label: 'Sequence Accuracy',
          value: String(accuracyPct),
          numericValue: accuracyPct,
          unit: '%',
          provenance: 'ALGORITHM_DERIVED',
        },
        {
          key: 'max_span',
          label: 'Highest Sequence Span',
          value: String(maxSpanReached),
          numericValue: maxSpanReached,
          unit: 'tiles',
          provenance: 'ALGORITHM_DERIVED',
        },
        {
          key: 'mean_rt',
          label: 'Mean Reaction Time',
          value: String(meanRtMs),
          numericValue: meanRtMs,
          unit: 'ms',
          provenance: 'SENSOR_DIRECT',
        },
      ],
      patientFeedback: 'Activity performance measure only — not a formal neuropsychological assessment.',
      safetyFlags: ['NON_DIAGNOSTIC_ACTIVITY_SCORE'],
      syncStatus: 'LOCAL_ONLY',
    });
    onBack();
  };

  // 6B: Non-Motor Diary (Bristol GI, Sleep, Fatigue, Mood, Pain)
  const wearableConsented =
    state.consents.find((c) => c.scope === 'HEALTH_CONNECT_READ')?.granted ?? false;
  const [sleepSource, setSleepSource] = useState<'SELF_REPORTED' | 'WEARABLE_SYNCED'>(
    'SELF_REPORTED',
  );
  const [sleepHours, setSleepHours] = useState<number>(6.5);
  const [sleepQuality, setSleepQuality] = useState<number | null>(null);
  const [bristolType, setBristolType] = useState<number | null>(null);
  const [bowelToday, setBowelToday] = useState<boolean | null>(null);
  const [giDiscomfort, setGiDiscomfort] = useState<number | null>(null);
  const [fatigue, setFatigue] = useState<number | null>(null);
  const [mood, setMood] = useState<number | null>(null);
  const [pain, setPain] = useState<number | null>(null);
  const [notes, setNotes] = useState('');

  const handleSaveNonMotorDiary = () => {
    onSaveNonMotor({
      entryId: `nm-${Date.now()}`,
      date: todayIsoDate(),
      recordedAtUtc: new Date().toISOString(),
      sleepSource,
      sleepHours,
      sleepQuality,
      bristolStoolType: bristolType,
      bowelMovementToday: bowelToday,
      giDiscomfort,
      fatigue,
      mood,
      pain,
      notes: notes.trim(),
    });
    onBack();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[44px] px-3.5 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-800 flex items-center gap-1.5"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Activities</span>
        </button>
        <span className="text-xs font-medium text-slate-500">
          Module 6 · Cognitive &amp; Non-Motor
        </span>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
        <div className="grid grid-cols-2 gap-3 max-w-lg">
          <button
            type="button"
            onClick={() => setTab('COGNITIVE')}
            className={`min-h-[52px] rounded-xl border text-sm font-semibold flex items-center justify-center gap-2 ${
              tab === 'COGNITIVE'
                ? 'bg-blue-700 text-white border-blue-700'
                : 'bg-white text-slate-800 border-slate-300'
            }`}
          >
            <Brain className="h-4 w-4" />
            <span>6A · Cognitive Exercise</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('NONMOTOR')}
            className={`min-h-[52px] rounded-xl border text-sm font-semibold flex items-center justify-center gap-2 ${
              tab === 'NONMOTOR'
                ? 'bg-blue-700 text-white border-blue-700'
                : 'bg-white text-slate-800 border-slate-300'
            }`}
          >
            <ClipboardList className="h-4 w-4" />
            <span>6B · Sleep, GI &amp; Mood</span>
          </button>
        </div>

        {tab === 'COGNITIVE' && (
          <div className="space-y-5">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700">
              Activity performance exercise using an adaptive working-memory sequence and reaction check. This is an educational performance tracker, <strong>not a formal diagnostic neuropsychological test</strong>.
            </div>

            {phase === 'READY' && (
              <button
                type="button"
                onClick={startCognitiveRun}
                className="w-full min-h-[60px] rounded-xl bg-blue-700 text-white text-base font-bold hover:bg-blue-800"
              >
                Start Gentle Sequence &amp; Reaction Exercise (~60s)
              </button>
            )}

            {(phase === 'SHOWING' || phase === 'INPUT') && (
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
                  <span>Trial {trialIndex + 1} of 4 · Span {spanLen}</span>
                  <span>
                    {phase === 'SHOWING'
                      ? 'Watch highlighted tiles carefully...'
                      : `Tap the same sequence (${userSeq.length}/${sequence.length})`}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-3 max-w-md mx-auto">
                  {[0, 1, 2, 3, 4, 5].map((tile) => (
                    <button
                      key={tile}
                      type="button"
                      disabled={phase !== 'INPUT'}
                      onClick={() => handleTileTap(tile)}
                      className={`min-h-[84px] rounded-2xl border-2 font-mono-tabular text-xl font-bold transition-colors ${
                        activeTile === tile
                          ? 'bg-blue-700 text-white border-blue-900'
                          : 'bg-white text-slate-800 border-slate-300 active:bg-blue-100'
                      }`}
                    >
                      {tile + 1}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {phase === 'REACTION' && (
              <div className="space-y-3 text-center">
                <p className="text-xs font-semibold text-slate-600">
                  Reaction Check {rtMsList.length + 1} of 3 — Tap only when the box turns green.
                </p>
                <button
                  type="button"
                  onPointerDown={handleRtTap}
                  className={`w-full min-h-[140px] rounded-2xl border-2 text-lg font-bold transition-colors ${
                    rtReady
                      ? 'bg-emerald-600 text-white border-emerald-800'
                      : 'bg-slate-100 text-slate-500 border-slate-300'
                  }`}
                >
                  {rtReady ? 'TAP NOW' : 'Wait for green...'}
                </button>
              </div>
            )}

            {phase === 'DONE' && (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-4">
                <h3 className="font-display text-base font-bold text-slate-900">
                  Exercise Performance Summary
                </h3>
                <div className="grid grid-cols-3 gap-4 text-xs">
                  <div>
                    <p className="text-slate-500">Sequence Accuracy</p>
                    <p className="font-mono-tabular text-lg font-bold text-slate-900">
                      {accuracyPct}%
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-500">Highest Span</p>
                    <p className="font-mono-tabular text-lg font-bold text-slate-900">
                      {maxSpanReached} tiles
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-500">Mean Reaction Time</p>
                    <p className="font-mono-tabular text-lg font-bold text-slate-900">
                      {meanRtMs} ms
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={saveCognitiveSession}
                  className="min-h-[52px] px-6 rounded-xl bg-emerald-700 text-white text-sm font-semibold flex items-center gap-2"
                >
                  <CheckCircle2 className="h-5 w-5" />
                  <span>Save Cognitive Exercise Log</span>
                </button>
              </div>
            )}
          </div>
        )}

        {tab === 'NONMOTOR' && (
          <div className="space-y-6">
            <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs text-amber-950 flex items-start gap-2">
              <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" />
              <span>
                Phone sensors cannot detect GI symptoms or constipation directly. All Bristol Stool and sleep diary entries below are clearly tagged by self-reported vs. wearable source.
              </span>
            </div>

            {/* Sleep section with explicit provenance selector */}
            <div className="rounded-xl border border-slate-200 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-bold text-slate-900">Sleep Duration &amp; Quality</p>
                <div className="flex gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setSleepSource('SELF_REPORTED')}
                    className={`min-h-[38px] px-3 rounded-lg border font-semibold ${
                      sleepSource === 'SELF_REPORTED'
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-slate-300'
                    }`}
                  >
                    Self-Reported
                  </button>
                  <button
                    type="button"
                    disabled={!wearableConsented}
                    onClick={() => setSleepSource('WEARABLE_SYNCED')}
                    className={`min-h-[38px] px-3 rounded-lg border font-semibold disabled:opacity-40 ${
                      sleepSource === 'WEARABLE_SYNCED'
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-slate-300'
                    }`}
                  >
                    {wearableConsented ? 'Wearable Sync' : 'Wearable Off'}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="font-mono-tabular text-lg font-bold text-slate-900">
                  {sleepHours.toFixed(1)} hours
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setSleepHours((h) => Math.max(0, Number((h - 0.5).toFixed(1))))}
                    className="min-h-[44px] px-4 rounded-xl border border-slate-300 font-bold"
                  >
                    − 0.5 hr
                  </button>
                  <button
                    type="button"
                    onClick={() => setSleepHours((h) => Math.min(14, Number((h + 0.5).toFixed(1))))}
                    className="min-h-[44px] px-4 rounded-xl border border-slate-300 font-bold"
                  >
                    + 0.5 hr
                  </button>
                </div>
              </div>
            </div>

            {/* Bowel / Bristol Stool Chart */}
            <div className="rounded-xl border border-slate-200 p-4 space-y-3">
              <p className="text-sm font-bold text-slate-900">
                GI &amp; Constipation Log (1-Tap Bristol Stool Reference)
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setBowelToday(true)}
                  className={`min-h-[44px] px-4 rounded-xl border text-xs font-semibold ${
                    bowelToday === true
                      ? 'bg-blue-700 text-white border-blue-700'
                      : 'bg-white text-slate-700 border-slate-300'
                  }`}
                >
                  Bowel Movement Today: Yes
                </button>
                <button
                  type="button"
                  onClick={() => setBowelToday(false)}
                  className={`min-h-[44px] px-4 rounded-xl border text-xs font-semibold ${
                    bowelToday === false
                      ? 'bg-amber-700 text-white border-amber-700'
                      : 'bg-white text-slate-700 border-slate-300'
                  }`}
                >
                  None Today
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                {BRISTOL_TYPES.map((b) => (
                  <button
                    key={b.type}
                    type="button"
                    onClick={() => setBristolType(b.type)}
                    className={`min-h-[54px] p-3 rounded-xl border text-left text-xs ${
                      bristolType === b.type
                        ? 'bg-teal-700 text-white border-teal-700'
                        : 'bg-white text-slate-800 border-slate-300'
                    }`}
                  >
                    <p className="font-bold">{b.label}</p>
                    <p className="opacity-85">{b.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* 1-5 Non-motor scales */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { label: 'Sleep Quality (1 Poor – 5 Rested)', val: sleepQuality, set: setSleepQuality },
                { label: 'GI Discomfort (1 None – 5 Severe)', val: giDiscomfort, set: setGiDiscomfort },
                { label: 'Fatigue Level (1 Fresh – 5 Exhausted)', val: fatigue, set: setFatigue },
                { label: 'Mood (1 Low – 5 Good) / Pain', val: mood, set: setMood },
                { label: 'Body Pain (1 None – 5 Severe)', val: pain, set: setPain },
              ].map((s) => (
                <div key={s.label} className="space-y-1.5">
                  <p className="text-xs font-semibold text-slate-700">{s.label}</p>
                  <div className="grid grid-cols-5 gap-2">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => s.set(n)}
                        className={`min-h-[44px] rounded-lg border font-mono-tabular text-sm font-bold ${
                          s.val === n
                            ? 'bg-blue-700 text-white border-blue-700'
                            : 'bg-white text-slate-800 border-slate-300'
                        }`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <label className="block space-y-1 text-xs">
              <span className="font-semibold text-slate-700">Optional Notes</span>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Hydration, diet fiber, or sleep notes..."
                className="w-full min-h-[46px] px-3 rounded-xl border border-slate-300 text-sm"
              />
            </label>

            <button
              type="button"
              onClick={handleSaveNonMotorDiary}
              className="min-h-[54px] px-6 rounded-xl bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 flex items-center gap-2"
            >
              <CheckCircle2 className="h-5 w-5" />
              <span>Save Sleep &amp; Non-Motor Entry</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
