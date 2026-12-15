import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Hand,
  Mic,
  MicOff,
  RotateCcw,
  ShieldAlert,
  Square,
} from 'lucide-react';
import {
  AcousticAnalysisResult,
  analyzeTapCadence,
  analyzeVocalBuffer,
  TapAnalysisResult,
} from '../../services/dspEngine';
import { todayIsoDate } from '../../services/storageVault';
import { AssessmentSession, MotorState, PaeoraAppState } from '../../types/paeora';

interface Module4MotorVoiceProps {
  state: PaeoraAppState;
  motorState: MotorState;
  onSaveSession: (session: AssessmentSession) => void;
  onBack: () => void;
}

type Mod4Tab = 'TAP' | 'VOICE';

export const Module4MotorVoice: React.FC<Module4MotorVoiceProps> = ({
  state,
  motorState,
  onSaveSession,
  onBack,
}) => {
  const [subMode, setSubMode] = useState<Mod4Tab>('TAP');
  const [testedHand, setTestedHand] = useState<'RIGHT' | 'LEFT'>(
    state.profile.accessibility.handedness,
  );

  // Finger tapping state (12s window)
  const [tapActive, setTapActive] = useState(false);
  const [tapTimestamps, setTapTimestamps] = useState<number[]>([]);
  const [tapRemainingSec, setTapRemainingSec] = useState<number>(12);
  const [tapResult, setTapResult] = useState<TapAnalysisResult | null>(null);
  const [tapStartIso, setTapStartIso] = useState('');
  const [activePad, setActivePad] = useState<'A' | 'B'>('A');
  const tapTimerRef = useRef<number | null>(null);
  const tapTimesRef = useRef<number[]>([]);

  // Sustained /a/ voice recording (volatile RAM only)
  const [micConsent, setMicConsent] = useState<boolean>(
    state.consents.find((c) => c.scope === 'MICROPHONE_VOLATILE_DSP')?.granted ?? false,
  );
  const [voiceActive, setVoiceActive] = useState(false);
  const [voiceElapsedSec, setVoiceElapsedSec] = useState(0);
  const [voiceError, setVoiceError] = useState('');
  const [voiceResult, setVoiceResult] = useState<AcousticAnalysisResult | null>(null);
  const [voiceStartIso, setVoiceStartIso] = useState('');
  const [aphasiaSkipped, setAphasiaSkipped] = useState(false);

  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const chunksRef = useRef<Float32Array[]>([]);
  const sampleRateRef = useRef<number>(44100);
  const voiceTimerRef = useRef<number | null>(null);

  const cleanupVoiceResources = () => {
    if (voiceTimerRef.current) {
      window.clearInterval(voiceTimerRef.current);
      voiceTimerRef.current = null;
    }
    if (processorRef.current) {
      try {
        processorRef.current.disconnect();
      } catch {
        // Ignore cleanup errors
      }
      processorRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((t) => t.stop());
      mediaStreamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    chunksRef.current = [];
  };

  useEffect(() => {
    return () => {
      if (tapTimerRef.current) window.clearInterval(tapTimerRef.current);
      cleanupVoiceResources();
    };
  }, []);

  // Finger tap handlers
  const finishTapTest = () => {
    setTapActive(false);
    if (tapTimerRef.current) {
      window.clearInterval(tapTimerRef.current);
      tapTimerRef.current = null;
    }
    const analysis = analyzeTapCadence(tapTimesRef.current);
    setTapResult(analysis);
  };

  const startTapTest = () => {
    setTapResult(null);
    tapTimesRef.current = [];
    setTapTimestamps([]);
    setTapRemainingSec(12);
    setTapStartIso(new Date().toISOString());
    setTapActive(true);
    setActivePad('A');

    const startedAt = Date.now();
    tapTimerRef.current = window.setInterval(() => {
      const elapsed = Math.floor((Date.now() - startedAt) / 1000);
      const left = Math.max(0, 12 - elapsed);
      setTapRemainingSec(left);
      if (left <= 0) {
        finishTapTest();
      }
    }, 200);
  };

  const recordTap = (pad: 'A' | 'B') => {
    if (!tapActive) return;
    const now = performance.now();
    const updated = [...tapTimesRef.current, now];
    tapTimesRef.current = updated;
    setTapTimestamps(updated);
    setActivePad(pad === 'A' ? 'B' : 'A');
  };

  const saveTapSession = () => {
    if (!tapResult) return;
    onSaveSession({
      sessionId: `sess-m4-tap-${Date.now()}`,
      moduleId: 'M4',
      moduleName: 'Seated Motor & Voice Assessment',
      activityType: `Seated Finger Tapping (${testedHand} Hand)`,
      definitionId: 'DEF_M4_FINGER_TAP_V1',
      algorithmVersion: '1.0.0',
      sessionDate: todayIsoDate(),
      startTimestampUtc: tapStartIso || new Date().toISOString(),
      endTimestampUtc: new Date().toISOString(),
      motorStateContext: motorState,
      deviceInfo: navigator.userAgent.slice(0, 48),
      rawMediaRetained: false,
      measurementQuality: tapResult.quality,
      resultStatus: 'COMPLETED',
      measurements: [
        {
          key: 'tap_frequency',
          label: 'Tap Cadence Frequency',
          value: String(tapResult.frequencyHz),
          numericValue: tapResult.frequencyHz,
          unit: 'Hz',
          provenance: 'SENSOR_DIRECT',
        },
        {
          key: 'tap_count',
          label: 'Total Recorded Taps',
          value: String(tapResult.tapCount),
          numericValue: tapResult.tapCount,
          unit: 'taps',
          provenance: 'SENSOR_DIRECT',
        },
        {
          key: 'tap_cv',
          label: 'Interval Variability (CV)',
          value: String(tapResult.intervalCvPct),
          numericValue: tapResult.intervalCvPct,
          unit: '%',
          provenance: 'ALGORITHM_DERIVED',
        },
        {
          key: 'tap_decrement',
          label: 'Late vs Early Speed Decrement',
          value: String(tapResult.decrementPct),
          numericValue: tapResult.decrementPct,
          unit: '%',
          provenance: 'ALGORITHM_DERIVED',
        },
        {
          key: 'tap_halts',
          label: 'Pauses > 500 ms',
          value: String(tapResult.haltsCount),
          numericValue: tapResult.haltsCount,
          unit: 'halts',
          provenance: 'ALGORITHM_DERIVED',
        },
      ],
      patientFeedback: `Active voluntary bradykinesia timing (${testedHand} hand). Does not assess passive rigidity.`,
      safetyFlags: ['VOLUNTARY_TIMING_ONLY_NO_RIGIDITY'],
      syncStatus: 'LOCAL_ONLY',
    });
    onBack();
  };

  // Voice recording handlers (volatile PCM buffer in RAM -> analyze -> discard buffer)
  const startVoiceRecording = async () => {
    if (!micConsent) {
      setVoiceError('Please enable Microphone Volatile Processing consent below before recording.');
      return;
    }
    setVoiceError('');
    setVoiceResult(null);
    setAphasiaSkipped(false);
    chunksRef.current = [];
    setVoiceElapsedSec(0);
    setVoiceStartIso(new Date().toISOString());

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false,
        },
      });
      mediaStreamRef.current = stream;

      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;
      sampleRateRef.current = ctx.sampleRate;

      const source = ctx.createMediaStreamSource(stream);
      const processor = ctx.createScriptProcessor(4096, 1, 1);
      processorRef.current = processor;

      processor.onaudioprocess = (ev) => {
        const input = ev.inputBuffer.getChannelData(0);
        chunksRef.current.push(new Float32Array(input));
      };

      source.connect(processor);
      processor.connect(ctx.destination);
      setVoiceActive(true);

      const startedAt = Date.now();
      voiceTimerRef.current = window.setInterval(() => {
        const sec = Math.floor((Date.now() - startedAt) / 1000);
        setVoiceElapsedSec(sec);
        if (sec >= 6) {
          stopAndAnalyzeVoice();
        }
      }, 200);
    } catch {
      cleanupVoiceResources();
      setVoiceActive(false);
      setVoiceError(
        'Microphone access was unavailable or blocked by the browser. You can use the Touch-Only Skip option if voice recording is not feasible.',
      );
    }
  };

  const stopAndAnalyzeVoice = () => {
    setVoiceActive(false);
    const totalLen = chunksRef.current.reduce((acc, c) => acc + c.length, 0);
    const merged = new Float32Array(totalLen);
    let offset = 0;
    for (const c of chunksRef.current) {
      merged.set(c, offset);
      offset += c.length;
    }
    const sr = sampleRateRef.current;
    const analysis = analyzeVocalBuffer(merged, sr);
    // Immediately destroy volatile audio buffer & stop mic tracks
    cleanupVoiceResources();
    setVoiceResult(analysis);
  };

  const saveVoiceSession = (completedViaAphasiaSkip = false) => {
    onSaveSession({
      sessionId: `sess-m4-voice-${Date.now()}`,
      moduleId: 'M4',
      moduleName: 'Seated Motor & Voice Assessment',
      activityType: completedViaAphasiaSkip
        ? 'Voice Assessment (Touch-Only Skip)'
        : 'Sustained Vowel /a/ Acoustics',
      definitionId: 'DEF_M4_VOICE_V1',
      algorithmVersion: '1.0.0',
      sessionDate: todayIsoDate(),
      startTimestampUtc: voiceStartIso || new Date().toISOString(),
      endTimestampUtc: new Date().toISOString(),
      motorStateContext: motorState,
      deviceInfo: navigator.userAgent.slice(0, 48),
      rawMediaRetained: false,
      measurementQuality: completedViaAphasiaSkip
        ? 'LOW'
        : voiceResult?.quality ?? 'LOW',
      resultStatus: 'COMPLETED',
      measurements: completedViaAphasiaSkip
        ? [
            {
              key: 'voice_status',
              label: 'Vocal Task Status',
              value: 'Touch-Only Skipped',
              unit: '',
              provenance: 'PATIENT_REPORTED',
            },
          ]
        : [
            {
              key: 'rms_dbfs',
              label: 'Vocal Loudness (RMS)',
              value: voiceResult ? String(voiceResult.rmsDbfs) : '-90',
              numericValue: voiceResult?.rmsDbfs,
              unit: 'dBFS',
              provenance: 'SENSOR_DIRECT',
            },
            {
              key: 'f0_hz',
              label: 'Fundamental Pitch (F0)',
              value: voiceResult?.f0Hz !== null && voiceResult?.f0Hz !== undefined ? String(voiceResult.f0Hz) : 'Unvoiced',
              numericValue: voiceResult?.f0Hz ?? undefined,
              unit: voiceResult?.f0Hz !== null ? 'Hz' : '',
              provenance: 'ALGORITHM_DERIVED',
            },
            {
              key: 'jitter_pct',
              label: 'Pitch Period Jitter',
              value: voiceResult?.jitterPct !== null && voiceResult?.jitterPct !== undefined ? String(voiceResult.jitterPct) : 'N/A',
              numericValue: voiceResult?.jitterPct ?? undefined,
              unit: voiceResult?.jitterPct !== null ? '%' : '',
              provenance: 'ALGORITHM_DERIVED',
            },
            {
              key: 'shimmer_pct',
              label: 'Amplitude Shimmer',
              value: voiceResult?.shimmerPct !== null && voiceResult?.shimmerPct !== undefined ? String(voiceResult.shimmerPct) : 'N/A',
              numericValue: voiceResult?.shimmerPct ?? undefined,
              unit: voiceResult?.shimmerPct !== null ? '%' : '',
              provenance: 'ALGORITHM_DERIVED',
            },
            {
              key: 'hnr_db',
              label: 'Harmonics-to-Noise (HNR)',
              value: voiceResult?.hnrDb !== null && voiceResult?.hnrDb !== undefined ? String(voiceResult.hnrDb) : 'N/A',
              numericValue: voiceResult?.hnrDb ?? undefined,
              unit: voiceResult?.hnrDb !== null ? 'dB' : '',
              provenance: 'ALGORITHM_DERIVED',
            },
          ],
      patientFeedback: completedViaAphasiaSkip
        ? 'Completed using touch-only aphasia-safe bypass.'
        : 'Raw PCM audio discarded in volatile RAM immediately after DSP extraction.',
      safetyFlags: ['ZERO_AUDIO_STORAGE'],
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
        <span className="text-xs font-medium text-slate-500">
          Module 4 · Seated Motor &amp; Voice
        </span>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Seated Upper-Limb Timing &amp; Vocal Acoustics
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Stay comfortably seated with your device resting steadily on a table or in hand.
          </p>
        </div>

        <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs text-amber-950 flex items-start gap-2">
          <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" />
          <span>
            Clinical Scope Boundary: Finger tapping tracks <strong>active voluntary bradykinesia</strong> (speed, rhythm regularity, decrement). Phone sensors or video cannot measure passive clinical muscle rigidity, which requires hands-on clinical examination.
          </span>
        </div>

        {/* Sub-activity selector */}
        <div className="grid grid-cols-2 gap-3 max-w-md">
          <button
            type="button"
            onClick={() => setSubMode('TAP')}
            className={`min-h-[52px] rounded-xl border text-sm font-semibold flex items-center justify-center gap-2 ${
              subMode === 'TAP'
                ? 'bg-blue-700 text-white border-blue-700'
                : 'bg-white text-slate-800 border-slate-300'
            }`}
          >
            <Hand className="h-4 w-4" />
            <span>4A · Finger Tapping</span>
          </button>
          <button
            type="button"
            onClick={() => setSubMode('VOICE')}
            className={`min-h-[52px] rounded-xl border text-sm font-semibold flex items-center justify-center gap-2 ${
              subMode === 'VOICE'
                ? 'bg-blue-700 text-white border-blue-700'
                : 'bg-white text-slate-800 border-slate-300'
            }`}
          >
            <Mic className="h-4 w-4" />
            <span>4B · Sustained /a/ Voice</span>
          </button>
        </div>

        {/* 4A: FINGER TAPPING */}
        {subMode === 'TAP' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-600">Hand Tested:</span>
                {(['RIGHT', 'LEFT'] as const).map((h) => (
                  <button
                    key={h}
                    type="button"
                    disabled={tapActive}
                    onClick={() => setTestedHand(h)}
                    className={`min-h-[44px] px-4 rounded-xl border text-xs font-semibold ${
                      testedHand === h
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-slate-300'
                    }`}
                  >
                    {h === 'RIGHT' ? 'Right Hand' : 'Left Hand'}
                  </button>
                ))}
              </div>
              <div className="font-mono-tabular text-sm font-bold text-slate-800">
                Time Remaining: {tapRemainingSec}s · Taps: {tapTimestamps.length}
              </div>
            </div>

            {!tapActive && !tapResult && (
              <button
                type="button"
                onClick={startTapTest}
                className="w-full min-h-[64px] rounded-xl bg-blue-700 text-white text-base font-bold hover:bg-blue-800"
              >
                Start 12-Second Alternate Finger Tap Test
              </button>
            )}

            {tapActive && (
              <div className="space-y-3">
                <p className="text-xs font-medium text-slate-600">
                  Tap Pad A and Pad B alternately as steadily and comfortably as you can for 12 seconds.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onPointerDown={() => recordTap('A')}
                    className={`min-h-[140px] rounded-2xl border-2 text-xl font-bold transition-colors ${
                      activePad === 'A'
                        ? 'border-blue-700 bg-blue-50 text-blue-950'
                        : 'border-slate-300 bg-slate-50 text-slate-700'
                    }`}
                  >
                    TAP A
                  </button>
                  <button
                    type="button"
                    onPointerDown={() => recordTap('B')}
                    className={`min-h-[140px] rounded-2xl border-2 text-xl font-bold transition-colors ${
                      activePad === 'B'
                        ? 'border-teal-700 bg-teal-50 text-teal-950'
                        : 'border-slate-300 bg-slate-50 text-slate-700'
                    }`}
                  >
                    TAP B
                  </button>
                </div>
                <button
                  type="button"
                  onClick={finishTapTest}
                  className="min-h-[48px] px-4 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700"
                >
                  End Early &amp; Calculate
                </button>
              </div>
            )}

            {tapResult && (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-slate-900">
                    Measured Finger-Tapping Metrics ({testedHand} Hand)
                  </h3>
                  <span className="font-mono-tabular text-xs font-semibold text-slate-600">
                    Signal Quality: {tapResult.quality}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                  <div>
                    <p className="text-slate-500">Cadence Frequency</p>
                    <p className="font-mono-tabular text-lg font-bold text-slate-900">
                      {tapResult.frequencyHz} Hz
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-500">Interval Variability</p>
                    <p className="font-mono-tabular text-lg font-bold text-slate-900">
                      {tapResult.intervalCvPct}%
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-500">Speed Decrement</p>
                    <p className="font-mono-tabular text-lg font-bold text-slate-900">
                      {tapResult.decrementPct}%
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-500">Pauses &gt; 500 ms</p>
                    <p className="font-mono-tabular text-lg font-bold text-slate-900">
                      {tapResult.haltsCount}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={saveTapSession}
                    className="min-h-[52px] px-6 rounded-xl bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 flex items-center gap-2"
                  >
                    <CheckCircle2 className="h-5 w-5" />
                    <span>Save Finger-Tap Session</span>
                  </button>
                  <button
                    type="button"
                    onClick={startTapTest}
                    className="min-h-[52px] px-4 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-700 flex items-center gap-1.5"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>Retry</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* 4B: SUSTAINED VOWEL /a/ VOICE ASSESSMENT */}
        {subMode === 'VOICE' && (
          <div className="space-y-5">
            <label className="flex items-start gap-3 p-4 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer">
              <input
                type="checkbox"
                checked={micConsent}
                onChange={(e) => setMicConsent(e.target.checked)}
                className="mt-0.5 h-5 w-5"
              />
              <span className="text-xs text-slate-800 leading-relaxed">
                <strong>Volatile-RAM Microphone Consent:</strong> Process sustained vowel acoustics (dBFS loudness, pitch stability, jitter, shimmer, HNR) strictly in memory. Zero audio waveforms are saved or uploaded.
              </span>
            </label>

            <div className="rounded-xl border border-slate-200 p-4 text-xs text-slate-700 space-y-1">
              <p className="font-semibold text-slate-900">Instructions (4–6 seconds)</p>
              <p>
                Hold your phone or sit ~20–30 cm from your microphone in a quiet room. Take a normal breath and say a steady <strong>“ahhh”</strong> for up to 6 seconds.
              </p>
            </div>

            {voiceError && (
              <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs text-amber-950">
                {voiceError}
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              {!voiceActive ? (
                <button
                  type="button"
                  onClick={startVoiceRecording}
                  className="min-h-[60px] px-6 rounded-xl bg-blue-700 text-white text-base font-bold hover:bg-blue-800 flex items-center gap-2"
                >
                  <Mic className="h-5 w-5" />
                  <span>Record Sustained /a/ (6s)</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={stopAndAnalyzeVoice}
                  className="min-h-[60px] px-6 rounded-xl bg-red-700 text-white text-base font-bold hover:bg-red-800 flex items-center gap-2"
                >
                  <Square className="h-5 w-5" />
                  <span>Stop &amp; Analyze ({voiceElapsedSec}s / 6s)</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setAphasiaSkipped(true);
                  setVoiceResult(null);
                }}
                className="min-h-[60px] px-5 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-800 hover:bg-slate-50 flex items-center gap-2"
              >
                <MicOff className="h-4 w-4" />
                <span>Touch-Only Skip (Aphasia / Quiet Mode)</span>
              </button>
            </div>

            {voiceResult && (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-base font-bold text-slate-900">
                    Acoustic DSP Metrics (Raw Audio Discarded)
                  </h3>
                  <span className="font-mono-tabular text-xs font-semibold text-slate-600">
                    Quality: {voiceResult.quality}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
                  <div>
                    <p className="text-slate-500">Loudness</p>
                    <p className="font-mono-tabular text-lg font-bold text-slate-900">
                      {voiceResult.rmsDbfs} dBFS
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-500">Pitch (F0)</p>
                    <p className="font-mono-tabular text-lg font-bold text-slate-900">
                      {voiceResult.f0Hz !== null ? `${voiceResult.f0Hz} Hz` : 'Too Quiet'}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-500">Jitter</p>
                    <p className="font-mono-tabular text-lg font-bold text-slate-900">
                      {voiceResult.jitterPct !== null ? `${voiceResult.jitterPct}%` : 'N/A'}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-500">Shimmer</p>
                    <p className="font-mono-tabular text-lg font-bold text-slate-900">
                      {voiceResult.shimmerPct !== null ? `${voiceResult.shimmerPct}%` : 'N/A'}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-500">HNR</p>
                    <p className="font-mono-tabular text-lg font-bold text-slate-900">
                      {voiceResult.hnrDb !== null ? `${voiceResult.hnrDb} dB` : 'N/A'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => saveVoiceSession(false)}
                  className="min-h-[52px] px-6 rounded-xl bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 flex items-center gap-2"
                >
                  <CheckCircle2 className="h-5 w-5" />
                  <span>Save Acoustic Summary</span>
                </button>
              </div>
            )}

            {aphasiaSkipped && (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
                <p className="text-xs text-slate-700">
                  Voice recording bypassed cleanly. You can record that today’s voice check was skipped using touch-only accessibility mode.
                </p>
                <button
                  type="button"
                  onClick={() => saveVoiceSession(true)}
                  className="min-h-[48px] px-5 rounded-xl bg-slate-900 text-white text-sm font-semibold"
                >
                  Record Touch-Only Completion
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
