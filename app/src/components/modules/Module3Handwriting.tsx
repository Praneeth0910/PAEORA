import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, CheckCircle2, RotateCcw } from 'lucide-react';
import { AssessmentSession, MotorState, PaeoraAppState } from '../../types/paeora';
import { analyzeHandwritingStroke, HandwritingAnalysisResult, PointerPoint } from '../../services/dspEngine';
import { todayIsoDate } from '../../services/storageVault';

interface Module3HandwritingProps {
  state: PaeoraAppState;
  motorState: MotorState;
  onSaveSession: (session: AssessmentSession) => void;
  onBack: () => void;
}

type WritingTask = 'SPIRAL' | 'LETTER' | 'SENTENCE';

export const Module3Handwriting: React.FC<Module3HandwritingProps> = ({
  state,
  motorState,
  onSaveSession,
  onBack,
}) => {
  const [task, setTask] = useState<WritingTask>('SPIRAL');
  const [hand, setHand] = useState<'RIGHT' | 'LEFT'>(state.profile.accessibility.handedness);
  const [isDrawing, setIsDrawing] = useState(false);
  const [points, setPoints] = useState<PointerPoint[]>([]);
  const [result, setResult] = useState<HandwritingAnalysisResult | null>(null);
  const [startIso, setStartIso] = useState<string>('');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointsRef = useRef<PointerPoint[]>([]);

  const drawGuide = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    ctx.strokeStyle = '#cbd5e1';
    ctx.setLineDash([6, 6]);
    ctx.lineWidth = 2;

    if (task === 'SPIRAL') {
      const cx = w / 2;
      const cy = h / 2;
      const maxR = Math.min(w, h) * 0.42;
      ctx.beginPath();
      const turns = 3.5;
      const steps = 220;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const theta = t * turns * 2 * Math.PI;
        const r = t * maxR;
        const x = cx + r * Math.cos(theta);
        const y = cy + r * Math.sin(theta);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    } else if (task === 'LETTER') {
      ctx.font = '600 88px "DM Sans", sans-serif';
      ctx.fillStyle = '#e2e8f0';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('l  e  l  e  l  e', w / 2, h / 2);
    } else {
      ctx.setLineDash([]);
      ctx.strokeStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.moveTo(32, h * 0.58);
      ctx.lineTo(w - 32, h * 0.58);
      ctx.stroke();
      ctx.font = '500 22px "DM Sans", sans-serif';
      ctx.fillStyle = '#94a3b8';
      ctx.textAlign = 'center';
      ctx.fillText('Copy: "Today is a calm morning"', w / 2, h * 0.28);
    }
    ctx.restore();
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    drawGuide(ctx, canvas.width, canvas.height);
    pointsRef.current = [];
    setPoints([]);
    setResult(null);
  }, [task]);

  const getLocalCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    if (pointsRef.current.length === 0) {
      setStartIso(new Date().toISOString());
    }
    setIsDrawing(true);
    const { x, y } = getLocalCoords(e);
    const pt: PointerPoint = { xPx: x, yPx: y, tMs: performance.now() };
    pointsRef.current.push(pt);
    const ctx = canvasRef.current?.getContext('2d');
    if (ctx) {
      ctx.strokeStyle = '#0f52ba';
      ctx.lineWidth = 3.5;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.moveTo(x, y);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const { x, y } = getLocalCoords(e);
    const pt: PointerPoint = { xPx: x, yPx: y, tMs: performance.now() };
    pointsRef.current.push(pt);
    const ctx = canvasRef.current?.getContext('2d');
    if (ctx) {
      ctx.lineTo(x, y);
      ctx.stroke();
    }
  };

  const handlePointerUp = () => {
    setIsDrawing(false);
    setPoints([...pointsRef.current]);
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx) {
      drawGuide(ctx, canvas.width, canvas.height);
    }
    pointsRef.current = [];
    setPoints([]);
    setResult(null);
  };

  const handleAnalyze = () => {
    const res = analyzeHandwritingStroke(pointsRef.current);
    setResult(res);
  };

  const previousM3 = state.sessions.find((s) => s.moduleId === 'M3') ?? null;

  const handleSave = () => {
    if (!result) return;
    onSaveSession({
      sessionId: `sess-m3-${Date.now()}`,
      moduleId: 'M3',
      moduleName: 'Digital Handwriting & Micrographia',
      activityType: `${task} (${hand} Hand)`,
      definitionId: 'DEF_M3_KINEMATIC_PSD_V1',
      algorithmVersion: '1.0.0',
      sessionDate: todayIsoDate(),
      startTimestampUtc: startIso || new Date().toISOString(),
      endTimestampUtc: new Date().toISOString(),
      motorStateContext: motorState,
      deviceInfo: 'HTML5 PointerEvent Calibrated Canvas',
      rawMediaRetained: false,
      measurementQuality: result.quality,
      resultStatus: 'COMPLETED',
      measurements: [
        { key: 'mean_velocity', label: 'Mean Drawing Speed', value: String(result.meanVelocityMmPerSec), numericValue: result.meanVelocityMmPerSec, unit: 'mm/s', provenance: 'SENSOR_DIRECT' },
        { key: 'path_length', label: 'Stroke Length', value: String(result.pathLengthMm), numericValue: result.pathLengthMm, unit: 'mm', provenance: 'SENSOR_DIRECT' },
        { key: 'pause_ratio', label: 'Pause Ratio (<2 mm/s)', value: String(result.pauseRatioPct), numericValue: result.pauseRatioPct, unit: '%', provenance: 'ALGORITHM_DERIVED' },
        { key: 'normalized_jerk', label: 'Normalized Jerk (J_norm)', value: String(result.normalizedJerk), numericValue: result.normalizedJerk, unit: 'dim.', provenance: 'ALGORITHM_DERIVED' },
        { key: 'micrographia_slope', label: 'Radial Change Slope', value: String(result.micrographiaSlopeMmPerTurn), numericValue: result.micrographiaSlopeMmPerTurn, unit: 'mm/seg', provenance: 'ALGORITHM_DERIVED' },
        { key: 'tremor_peak_hz', label: 'Peak Band Frequency (4–12 Hz)', value: result.tremorPeakHz !== null ? String(result.tremorPeakHz) : 'Too short', numericValue: result.tremorPeakHz ?? undefined, unit: result.tremorPeakHz !== null ? 'Hz' : '', provenance: 'ALGORITHM_DERIVED' },
      ],
      patientFeedback: `Captured ${result.sampleCount} pointer samples over ${result.durationSec}s`,
      safetyFlags: [],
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
        <span className="text-xs font-medium text-slate-500">Module 3 · Handwriting Lab</span>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Digital Handwriting &amp; Micrographia Assessment
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Trace smoothly with your finger or stylus. PAEORA distinguishes direct stroke speeds from derived spectral features and never presents results as a standalone diagnosis.
          </p>
        </div>

        {/* Task & Hand Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
            {(
              [
                { id: 'SPIRAL', label: 'Archimedean Spiral' },
                { id: 'LETTER', label: 'Letter Trace' },
                { id: 'SENTENCE', label: 'Sentence Copy' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTask(t.id)}
                className={`min-h-[42px] px-3.5 rounded-lg text-xs font-semibold ${
                  task === t.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {(['RIGHT', 'LEFT'] as const).map((h) => (
              <button
                key={h}
                type="button"
                onClick={() => setHand(h)}
                className={`min-h-[42px] px-3.5 rounded-lg border text-xs font-semibold ${
                  hand === h
                    ? 'bg-teal-700 text-white border-teal-700'
                    : 'bg-white text-slate-700 border-slate-300'
                }`}
              >
                {h === 'RIGHT' ? 'Right Hand' : 'Left Hand'}
              </button>
            ))}
          </div>
        </div>

        {/* Calibrated Touch Canvas */}
        <div className="rounded-xl border-2 border-slate-300 overflow-hidden bg-white">
          <canvas
            ref={canvasRef}
            width={720}
            height={380}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="w-full h-[320px] md:h-[380px] touch-none cursor-crosshair block"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono-tabular text-xs text-slate-500">
            Captured samples: {points.length} · Motor state tag: {motorState}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleClear}
              className="min-h-[48px] px-4 rounded-xl border border-slate-300 bg-white text-sm font-semibold flex items-center gap-1.5"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Clear Canvas</span>
            </button>
            <button
              type="button"
              disabled={points.length < 15}
              onClick={handleAnalyze}
              className="min-h-[48px] px-5 rounded-xl bg-blue-700 text-white text-sm font-semibold disabled:opacity-40 hover:bg-blue-800"
            >
              Analyze Movement
            </button>
          </div>
        </div>

        {/* Results & Historical Comparison */}
        {result && (
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-base font-bold text-slate-900">
                Measured Kinematics &amp; Derived Spectral Features
              </h3>
              <span className="font-mono-tabular text-xs font-semibold text-slate-600">
                Quality: {result.quality}
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-xs">
              <div className="rounded-lg bg-white border border-slate-200 p-3">
                <p className="text-slate-500">Sensor Direct · Speed</p>
                <p className="font-mono-tabular text-lg font-bold text-slate-900 mt-0.5">
                  {result.meanVelocityMmPerSec} mm/s
                </p>
              </div>
              <div className="rounded-lg bg-white border border-slate-200 p-3">
                <p className="text-slate-500">Sensor Direct · Length / Time</p>
                <p className="font-mono-tabular text-lg font-bold text-slate-900 mt-0.5">
                  {result.pathLengthMm} mm / {result.durationSec}s
                </p>
              </div>
              <div className="rounded-lg bg-white border border-slate-200 p-3">
                <p className="text-slate-500">Derived · Pause Ratio</p>
                <p className="font-mono-tabular text-lg font-bold text-slate-900 mt-0.5">
                  {result.pauseRatioPct}%
                </p>
              </div>
              <div className="rounded-lg bg-white border border-slate-200 p-3">
                <p className="text-slate-500">Derived · Normalized Jerk</p>
                <p className="font-mono-tabular text-lg font-bold text-slate-900 mt-0.5">
                  {result.normalizedJerk}
                </p>
              </div>
              <div className="rounded-lg bg-white border border-slate-200 p-3">
                <p className="text-slate-500">Derived · Radial Slope</p>
                <p className="font-mono-tabular text-lg font-bold text-slate-900 mt-0.5">
                  {result.micrographiaSlopeMmPerTurn} mm/seg
                </p>
              </div>
              <div className="rounded-lg bg-white border border-slate-200 p-3">
                <p className="text-slate-500">Derived · 4–12 Hz Peak (SNR)</p>
                <p className="font-mono-tabular text-lg font-bold text-slate-900 mt-0.5">
                  {result.tremorPeakHz !== null
                    ? `${result.tremorPeakHz} Hz (${result.tremorSnrDb} dB)`
                    : 'Draw >=2s for FFT'}
                </p>
              </div>
            </div>

            {previousM3 && (
              <div className="text-xs text-slate-600 border-t border-slate-200 pt-3">
                Historical comparison ({previousM3.sessionDate}, {previousM3.motorStateContext}):{' '}
                {previousM3.measurements.map((m) => `${m.label}: ${m.value} ${m.unit}`).join(' · ')}
              </div>
            )}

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
