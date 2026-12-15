import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, CheckCircle2, Minus, Play, Plus, ShieldAlert, Square, Volume2 } from 'lucide-react';
import { AssessmentSession, MotorState, PaeoraAppState } from '../../types/paeora';
import { todayIsoDate } from '../../services/storageVault';

interface Module1RasProps {
  state: PaeoraAppState;
  motorState: MotorState;
  onSaveSession: (session: AssessmentSession) => void;
  onBack: () => void;
}

export const Module1Ras: React.FC<Module1RasProps> = ({
  state,
  motorState,
  onSaveSession,
  onBack,
}) => {
  const seatedLocked =
    state.medicalProfile.seatedOnlyRequired ||
    state.medicalProfile.cohortTag === 'PSP_MSA_CBS' ||
    state.medicalProfile.cohortTag === 'ET';

  const [activityMode, setActivityMode] = useState<'SEATED_TAP' | 'GUIDED_WALK'>('SEATED_TAP');
  const [toneProfile, setToneProfile] = useState<'CHIME' | 'METRONOME' | 'WARM_PULSE'>('CHIME');
  const [bpm, setBpm] = useState<number>(100);
  const [hapticEnabled, setHapticEnabled] = useState<boolean>(true);
  const [readinessConfirmed, setReadinessConfirmed] = useState<boolean>(false);

  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [beatTimesMs, setBeatTimesMs] = useState<number[]>([]);
  const [tapTimesMs, setTapTimesMs] = useState<number[]>([]);
  const [comfortRating, setComfortRating] = useState<number>(4);
  const [elapsedSec, setElapsedSec] = useState<number>(0);
  const [summaryReady, setSummaryReady] = useState<boolean>(false);
  const [startIso, setStartIso] = useState<string>('');

  const audioCtxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);

  const triggerBeat = () => {
    const ctx = audioCtxRef.current;
    if (ctx) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = toneProfile === 'WARM_PULSE' ? 'sine' : toneProfile === 'CHIME' ? 'triangle' : 'square';
      osc.frequency.setValueAtTime(
        toneProfile === 'WARM_PULSE' ? 330 : toneProfile === 'CHIME' ? 520 : 880,
        ctx.currentTime,
      );
      gain.gain.setValueAtTime(0.22, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.09);
    }
    if (hapticEnabled && typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate(25);
    }
    setBeatTimesMs((prev) => [...prev.slice(-120), performance.now()]);
  };

  useEffect(() => {
    if (!isPlaying) return;
    const intervalMs = Math.round(60000 / bpm);
    const id = window.setInterval(() => {
      triggerBeat();
      setElapsedSec(Math.round((Date.now() - startTimeRef.current) / 1000));
    }, intervalMs);
    timerRef.current = id;
    return () => window.clearInterval(id);
  }, [isPlaying, bpm, toneProfile, hapticEnabled]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const handleStart = () => {
    if (!readinessConfirmed) return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!audioCtxRef.current && AudioCtx) {
      audioCtxRef.current = new AudioCtx();
    }
    if (audioCtxRef.current?.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {});
    }
    setBeatTimesMs([]);
    setTapTimesMs([]);
    setSummaryReady(false);
    startTimeRef.current = Date.now();
    setStartIso(new Date().toISOString());
    setElapsedSec(0);
    setIsPlaying(true);
    triggerBeat();
  };

  const handleStop = () => {
    setIsPlaying(false);
    if (timerRef.current) window.clearInterval(timerRef.current);
    setSummaryReady(true);
  };

  const handleTapSync = () => {
    if (!isPlaying) return;
    setTapTimesMs((prev) => [...prev, performance.now()]);
  };

  // Compute real measured tap cadence & mean beat-to-tap sync offset
  const measuredSpm = (() => {
    if (tapTimesMs.length < 3) return null;
    const durMin = (tapTimesMs[tapTimesMs.length - 1] - tapTimesMs[0]) / 60000;
    return durMin > 0 ? Number(((tapTimesMs.length - 1) / durMin).toFixed(1)) : null;
  })();

  const syncJitterMs = (() => {
    if (tapTimesMs.length < 3 || beatTimesMs.length < 2) return null;
    let totalOffset = 0;
    for (const t of tapTimesMs) {
      let minDiff = Infinity;
      for (const b of beatTimesMs) {
        minDiff = Math.min(minDiff, Math.abs(t - b));
      }
      totalOffset += minDiff;
    }
    return Number((totalOffset / tapTimesMs.length).toFixed(1));
  })();

  const handleSave = () => {
    onSaveSession({
      sessionId: `sess-m1-${Date.now()}`,
      moduleId: 'M1',
      moduleName: 'Rhythmic Auditory Stimulation',
      activityType: activityMode === 'SEATED_TAP' ? 'Seated Rhythm Pacing' : 'Supported Walking RAS',
      definitionId: 'DEF_M1_WEBAUDIO_V1',
      algorithmVersion: '1.0.0',
      sessionDate: todayIsoDate(),
      startTimestampUtc: startIso || new Date().toISOString(),
      endTimestampUtc: new Date().toISOString(),
      motorStateContext: motorState,
      deviceInfo: navigator.userAgent.slice(0, 48),
      rawMediaRetained: false,
      measurementQuality: tapTimesMs.length >= 6 || elapsedSec >= 15 ? 'HIGH' : 'MODERATE',
      resultStatus: 'COMPLETED',
      measurements: [
        { key: 'target_bpm', label: 'Selected Cue Tempo', value: String(bpm), numericValue: bpm, unit: 'BPM', provenance: 'ALGORITHM_DERIVED' },
        { key: 'measured_spm', label: 'Measured Tap Cadence', value: measuredSpm !== null ? String(measuredSpm) : 'Audio-Only', numericValue: measuredSpm ?? undefined, unit: measuredSpm !== null ? 'SPM' : '', provenance: 'SENSOR_DIRECT' },
        { key: 'sync_offset', label: 'Mean Beat-Tap Offset', value: syncJitterMs !== null ? String(syncJitterMs) : 'N/A', numericValue: syncJitterMs ?? undefined, unit: syncJitterMs !== null ? 'ms' : '', provenance: 'ALGORITHM_DERIVED' },
        { key: 'duration_sec', label: 'Session Duration', value: String(elapsedSec), numericValue: elapsedSec, unit: 's', provenance: 'SENSOR_DIRECT' },
        { key: 'comfort', label: 'Patient Comfort', value: `${comfortRating} / 5`, numericValue: comfortRating, unit: 'score', provenance: 'PATIENT_REPORTED' },
      ],
      patientFeedback: `Mode: ${activityMode}, Profile: ${toneProfile}`,
      safetyFlags: seatedLocked ? ['SEATED_ONLY_COHORT_LOCK'] : [],
      syncStatus: 'LOCAL_ONLY',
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
        <span className="text-xs font-medium text-slate-500">Module 1 · Rhythm Therapy</span>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Rhythmic Auditory &amp; Haptic Stimulation
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Supports rhythmic movement practice using deterministic beat cues. Note: auditory cues assist movement timing; they do not restore brain dopamine or cure Parkinson’s.
          </p>
        </div>

        {seatedLocked && (
          <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs text-amber-950 flex items-start gap-2">
            <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" />
            <span>
              Walking RAS is locked for your current safety profile ({state.medicalProfile.cohortTag} / Seated Lock). Seated rhythmic tapping is enabled safely.
            </span>
          </div>
        )}

        {/* Step 1: Activity & Rhythm Setup */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-600">Activity Mode</p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setActivityMode('SEATED_TAP')}
                className={`min-h-[52px] rounded-xl border text-sm font-semibold ${
                  activityMode === 'SEATED_TAP'
                    ? 'bg-blue-700 text-white border-blue-700'
                    : 'bg-white text-slate-800 border-slate-300'
                }`}
              >
                Seated Rhythm
              </button>
              <button
                type="button"
                disabled={seatedLocked}
                onClick={() => setActivityMode('GUIDED_WALK')}
                className={`min-h-[52px] rounded-xl border text-sm font-semibold disabled:opacity-40 ${
                  activityMode === 'GUIDED_WALK'
                    ? 'bg-blue-700 text-white border-blue-700'
                    : 'bg-white text-slate-800 border-slate-300'
                }`}
              >
                {seatedLocked ? 'Walk (Locked)' : 'Safe Walk'}
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-600">Audio Cue Profile</p>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'CHIME', label: 'Chime' },
                  { id: 'WARM_PULSE', label: 'Warm' },
                  { id: 'METRONOME', label: 'Click' },
                ] as const
              ).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setToneProfile(p.id)}
                  className={`min-h-[52px] rounded-xl border text-xs font-semibold ${
                    toneProfile === p.id
                      ? 'bg-teal-700 text-white border-teal-700'
                      : 'bg-white text-slate-800 border-slate-300'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Discrete ±2 BPM Tempo Control (Zero tiny sliders) */}
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-slate-500">Cue Tempo</p>
            <p className="font-mono-tabular text-3xl font-bold text-slate-900">{bpm} BPM</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setBpm((b) => Math.max(50, b - 2))}
              className="min-h-[56px] min-w-[64px] rounded-xl border border-slate-300 bg-white font-bold flex items-center justify-center gap-1 hover:bg-slate-100"
            >
              <Minus className="h-4 w-4" />
              <span>2</span>
            </button>
            <button
              type="button"
              onClick={() => setBpm((b) => Math.min(140, b + 2))}
              className="min-h-[56px] min-w-[64px] rounded-xl border border-slate-300 bg-white font-bold flex items-center justify-center gap-1 hover:bg-slate-100"
            >
              <Plus className="h-4 w-4" />
              <span>2</span>
            </button>
            <button
              type="button"
              onClick={() => setHapticEnabled((v) => !v)}
              className={`min-h-[56px] px-4 rounded-xl border text-xs font-semibold ${
                hapticEnabled
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-300'
              }`}
            >
              Haptics: {hapticEnabled ? 'On' : 'Off'}
            </button>
          </div>
        </div>

        {/* Readiness Check */}
        <label className="flex items-start gap-3 p-4 rounded-xl border border-slate-200 bg-white cursor-pointer">
          <input
            type="checkbox"
            checked={readinessConfirmed}
            onChange={(e) => setReadinessConfirmed(e.target.checked)}
            className="mt-0.5 h-5 w-5"
          />
          <span className="text-sm text-slate-800">
            I am in a comfortable, unobstructed position and will stop immediately if I feel dizzy or unstable.
          </span>
        </label>

        {/* Active Cue Controls & Cadence Tap Pad */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {!isPlaying ? (
            <button
              type="button"
              disabled={!readinessConfirmed}
              onClick={handleStart}
              className="min-h-[64px] rounded-xl bg-blue-700 text-white text-base font-bold disabled:opacity-40 hover:bg-blue-800 flex items-center justify-center gap-2"
            >
              <Play className="h-5 w-5" />
              <span>Start Rhythm Cues</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleStop}
              className="min-h-[64px] rounded-xl bg-red-700 text-white text-base font-bold hover:bg-red-800 flex items-center justify-center gap-2"
            >
              <Square className="h-5 w-5" />
              <span>Stop Session ({elapsedSec}s)</span>
            </button>
          )}

          <button
            type="button"
            disabled={!isPlaying}
            onClick={handleTapSync}
            className="min-h-[64px] rounded-xl border-2 border-teal-700 bg-teal-50 text-teal-950 text-base font-bold disabled:opacity-40 active:bg-teal-200 flex items-center justify-center gap-2"
          >
            <Volume2 className="h-5 w-5" />
            <span>Tap With Beat ({tapTimesMs.length} taps)</span>
          </button>
        </div>

        {/* Session Summary & Save */}
        {summaryReady && (
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-4">
            <h3 className="font-display text-base font-bold text-slate-900">
              Session Summary
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div>
                <p className="text-slate-500">Target Tempo</p>
                <p className="font-mono-tabular text-lg font-bold text-slate-900">{bpm} BPM</p>
              </div>
              <div>
                <p className="text-slate-500">Measured Cadence</p>
                <p className="font-mono-tabular text-lg font-bold text-slate-900">
                  {measuredSpm !== null ? `${measuredSpm} SPM` : 'Audio-Only'}
                </p>
              </div>
              <div>
                <p className="text-slate-500">Mean Sync Offset</p>
                <p className="font-mono-tabular text-lg font-bold text-slate-900">
                  {syncJitterMs !== null ? `${syncJitterMs} ms` : 'N/A'}
                </p>
              </div>
              <div>
                <p className="text-slate-500">Duration</p>
                <p className="font-mono-tabular text-lg font-bold text-slate-900">{elapsedSec} s</p>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-700">How comfortable felt this tempo? (1–5)</p>
              <div className="grid grid-cols-5 gap-2 max-w-sm">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setComfortRating(n)}
                    className={`min-h-[44px] rounded-lg border font-mono-tabular text-sm font-bold ${
                      comfortRating === n
                        ? 'bg-blue-700 text-white border-blue-700'
                        : 'bg-white text-slate-800 border-slate-300'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={handleSave}
              className="min-h-[54px] px-6 rounded-xl bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 flex items-center gap-2"
            >
              <CheckCircle2 className="h-5 w-5" />
              <span>Save to Health Record</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
