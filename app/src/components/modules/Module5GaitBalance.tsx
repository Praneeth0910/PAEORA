import React, { useEffect, useRef, useState } from 'react';
import {
  AlertOctagon,
  ArrowLeft,
  CheckCircle2,
  Footprints,
  ShieldAlert,
  Square,
} from 'lucide-react';
import { analyzeTapCadence, TapAnalysisResult } from '../../services/dspEngine';
import { todayIsoDate } from '../../services/storageVault';
import { AssessmentSession, MotorState, PaeoraAppState } from '../../types/paeora';

interface Module5GaitBalanceProps {
  state: PaeoraAppState;
  motorState: MotorState;
  onSaveSession: (session: AssessmentSession) => void;
  onBack: () => void;
}

type Mod5Activity = 'SEATED_ANKLE' | 'WALL_BALANCE' | 'IMU_WALK';

export const Module5GaitBalance: React.FC<Module5GaitBalanceProps> = ({
  state,
  motorState,
  onSaveSession,
  onBack,
}) => {
  const recentFallReported = state.checkIns
    .slice(0, 3)
    .some((c) => c.fallOrNearFall);

  const stageLower = state.medicalProfile.clinicianDocumentedStage.toLowerCase();
  const stageHighRisk =
    stageLower.includes('iv') || stageLower.includes('stage 4') || stageLower.includes('stage 5');

  const standingLocked =
    state.medicalProfile.seatedOnlyRequired ||
    state.medicalProfile.cohortTag === 'PSP_MSA_CBS' ||
    stageHighRisk ||
    recentFallReported;

  const [activity, setActivity] = useState<Mod5Activity>(
    standingLocked ? 'SEATED_ANKLE' : 'SEATED_ANKLE',
  );
  const [clearFloorOk, setClearFloorOk] = useState(false);
  const [supportOk, setSupportOk] = useState(false);

  // Seated Ankle-Tap state (15s rhythm alternating foot-tap pad)
  const [ankleActive, setAnkleActive] = useState(false);
  const [ankleTimes, setAnkleTimes] = useState<number[]>([]);
  const [ankleSecLeft, setAnkleSecLeft] = useState(15);
  const [ankleResult, setAnkleResult] = useState<TapAnalysisResult | null>(null);
  const ankleTimesRef = useRef<number[]>([]);
  const ankleTimerRef = useRef<number | null>(null);

  // Wall-adjacent balance timer (Mode 5A)
  const [balanceRunning, setBalanceRunning] = useState(false);
  const [balanceSec, setBalanceSec] = useState(0);
  const [balanceCompleted, setBalanceCompleted] = useState(false);
  const balanceTimerRef = useRef<number | null>(null);

  // Guarded DeviceMotion IMU Walk (Mode 5B)
  const [imuRunning, setImuRunning] = useState(false);
  const [imuSamples, setImuSamples] = useState<{ t: number; mag: number }[]>([]);
  const [imuSec, setImuSec] = useState(0);
  const [imuUnavailableMsg, setImuUnavailableMsg] = useState('');
  const [imuMetrics, setImuMetrics] = useState<{
    sampleCount: number;
    stepPeaks: number;
    cadenceSpm: number | null;
    freezeRatio: number | null;
  } | null>(null);

  const [startIso, setStartIso] = useState('');
  const imuSamplesRef = useRef<{ t: number; mag: number }[]>([]);
  const imuTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (ankleTimerRef.current) window.clearInterval(ankleTimerRef.current);
      if (balanceTimerRef.current) window.clearInterval(balanceTimerRef.current);
      if (imuTimerRef.current) window.clearInterval(imuTimerRef.current);
    };
  }, []);

  // Seated ankle tap handlers
  const finishAnkle = () => {
    setAnkleActive(false);
    if (ankleTimerRef.current) {
      window.clearInterval(ankleTimerRef.current);
      ankleTimerRef.current = null;
    }
    setAnkleResult(analyzeTapCadence(ankleTimesRef.current));
  };

  const startAnkle = () => {
    setAnkleResult(null);
    ankleTimesRef.current = [];
    setAnkleTimes([]);
    setAnkleSecLeft(15);
    setStartIso(new Date().toISOString());
    setAnkleActive(true);
    const t0 = Date.now();
    ankleTimerRef.current = window.setInterval(() => {
      const left = Math.max(0, 15 - Math.floor((Date.now() - t0) / 1000));
      setAnkleSecLeft(left);
      if (left <= 0) finishAnkle();
    }, 200);
  };

  const tapAnkle = () => {
    if (!ankleActive) return;
    const updated = [...ankleTimesRef.current, performance.now()];
    ankleTimesRef.current = updated;
    setAnkleTimes(updated);
  };

  // Mode 5A: Stationary wall-adjacent balance
  const startWallBalance = () => {
    if (!clearFloorOk || !supportOk || standingLocked) return;
    setBalanceCompleted(false);
    setBalanceSec(0);
    setStartIso(new Date().toISOString());
    setBalanceRunning(true);
    const t0 = Date.now();
    balanceTimerRef.current = window.setInterval(() => {
      const sec = Math.floor((Date.now() - t0) / 1000);
      setBalanceSec(sec);
      if (sec >= 20) {
        setBalanceRunning(false);
        setBalanceCompleted(true);
        if (balanceTimerRef.current) window.clearInterval(balanceTimerRef.current);
      }
    }, 250);
  };

  const stopWallBalance = (aborted: boolean) => {
    setBalanceRunning(false);
    if (balanceTimerRef.current) window.clearInterval(balanceTimerRef.current);
    if (aborted) {
      onSaveSession({
        sessionId: `sess-m5-abort-${Date.now()}`,
        moduleId: 'M5',
        moduleName: 'Gait & Balance Monitoring',
        activityType: 'Mode 5A Wall-Adjacent Check',
        definitionId: 'DEF_M5_WALL_BALANCE_V1',
        algorithmVersion: '1.0.0',
        sessionDate: todayIsoDate(),
        startTimestampUtc: startIso || new Date().toISOString(),
        endTimestampUtc: new Date().toISOString(),
        motorStateContext: motorState,
        deviceInfo: navigator.userAgent.slice(0, 48),
        rawMediaRetained: false,
        measurementQuality: 'LOW',
        resultStatus: 'ABORTED_SAFETY',
        measurements: [
          {
            key: 'elapsed_sec',
            label: 'Duration Before Safety Stop',
            value: String(balanceSec),
            numericValue: balanceSec,
            unit: 's',
            provenance: 'SENSOR_DIRECT',
          },
        ],
        patientFeedback: 'Patient activated immediate seated safety stop.',
        safetyFlags: ['PATIENT_SAFETY_ABORT'],
        syncStatus: 'LOCAL_ONLY',
      });
      onBack();
    } else {
      setBalanceCompleted(true);
    }
  };

  // Mode 5B: DeviceMotion IMU Walk
  useEffect(() => {
    if (!imuRunning) return;
    const handler = (event: DeviceMotionEvent) => {
      const acc = event.accelerationIncludingGravity;
      if (!acc || acc.x === null || acc.y === null || acc.z === null) return;
      const mag = Math.hypot(acc.x, acc.y, acc.z);
      imuSamplesRef.current.push({ t: performance.now(), mag });
      if (imuSamplesRef.current.length % 10 === 0) {
        setImuSamples([...imuSamplesRef.current]);
      }
    };
    window.addEventListener('devicemotion', handler);
    return () => window.removeEventListener('devicemotion', handler);
  }, [imuRunning]);

  const startImuWalk = async () => {
    if (!clearFloorOk || !supportOk || standingLocked) return;
    setImuUnavailableMsg('');
    setImuMetrics(null);
    imuSamplesRef.current = [];
    setImuSamples([]);
    setImuSec(0);
    setStartIso(new Date().toISOString());

    const dm = DeviceMotionEvent as unknown as {
      requestPermission?: () => Promise<'granted' | 'denied'>;
    };
    if (typeof dm?.requestPermission === 'function') {
      try {
        const perm = await dm.requestPermission();
        if (perm !== 'granted') {
          setImuUnavailableMsg(
            'Motion sensor permission denied. Please use the Seated Ankle-Tap alternative.',
          );
          return;
        }
      } catch {
        setImuUnavailableMsg('Motion sensor unavailable in this browser.');
        return;
      }
    }

    setImuRunning(true);
    const t0 = Date.now();
    imuTimerRef.current = window.setInterval(() => {
      const s = Math.floor((Date.now() - t0) / 1000);
      setImuSec(s);
    }, 250);
  };

  const stopImuWalk = (aborted: boolean) => {
    setImuRunning(false);
    if (imuTimerRef.current) window.clearInterval(imuTimerRef.current);
    const samples = imuSamplesRef.current;

    if (aborted) {
      onSaveSession({
        sessionId: `sess-m5-imu-abort-${Date.now()}`,
        moduleId: 'M5',
        moduleName: 'Gait & Balance Monitoring',
        activityType: 'Mode 5B Guarded IMU Walk',
        definitionId: 'DEF_M5_IMU_WALK_V1',
        algorithmVersion: '1.0.0',
        sessionDate: todayIsoDate(),
        startTimestampUtc: startIso || new Date().toISOString(),
        endTimestampUtc: new Date().toISOString(),
        motorStateContext: motorState,
        deviceInfo: navigator.userAgent.slice(0, 48),
        rawMediaRetained: false,
        measurementQuality: 'LOW',
        resultStatus: 'ABORTED_SAFETY',
        measurements: [
          {
            key: 'imu_samples',
            label: 'Sensor Samples Captured',
            value: String(samples.length),
            numericValue: samples.length,
            unit: 'samples',
            provenance: 'SENSOR_DIRECT',
          },
        ],
        patientFeedback: 'Patient stopped walk via safety abort.',
        safetyFlags: ['PATIENT_SAFETY_ABORT'],
        syncStatus: 'LOCAL_ONLY',
      });
      onBack();
      return;
    }

    if (samples.length < 25) {
      setImuUnavailableMsg(
        'No hardware accelerometer stream was delivered by this desktop/browser environment. Never fabricating fake gait values — please switch to the Seated Ankle-Tap test or open PAEORA on a mobile phone.',
      );
      return;
    }

    // Real peak-counting + DFT Freeze Index (3-8 Hz / 0.5-3 Hz) over recorded accelerometer magnitude
    const meanMag = samples.reduce((acc, s) => acc + s.mag, 0) / samples.length;
    const centered = samples.map((s) => s.mag - meanMag);
    let stepPeaks = 0;
    for (let i = 1; i < centered.length - 1; i++) {
      if (centered[i] > 1.2 && centered[i] > centered[i - 1] && centered[i] >= centered[i + 1]) {
        stepPeaks++;
      }
    }
    const durMin = Math.max(0.05, (samples[samples.length - 1].t - samples[0].t) / 60000);
    const cadenceSpm = Number((stepPeaks / durMin).toFixed(1));
    const fs = samples.length / ((samples[samples.length - 1].t - samples[0].t) / 1000);

    let freezePower = 0;
    let walkPower = 0;
    for (let f = 0.5; f <= 8.0; f += 0.5) {
      let re = 0;
      let im = 0;
      for (let n = 0; n < centered.length; n++) {
        const ang = (2 * Math.PI * f * n) / Math.max(10, fs);
        re += centered[n] * Math.cos(ang);
        im -= centered[n] * Math.sin(ang);
      }
      const p = (re * re + im * im) / centered.length;
      if (f >= 3.0) freezePower += p;
      else walkPower += p;
    }
    const freezeRatio = Number(((freezePower + 1e-6) / (walkPower + 1e-6)).toFixed(2));

    setImuMetrics({
      sampleCount: samples.length,
      stepPeaks,
      cadenceSpm,
      freezeRatio,
    });
  };

  const saveCompletedSession = (
    actType: string,
    defId: string,
    measurements: AssessmentSession['measurements'],
    quality: 'HIGH' | 'MODERATE' | 'LOW',
  ) => {
    onSaveSession({
      sessionId: `sess-m5-${Date.now()}`,
      moduleId: 'M5',
      moduleName: 'Gait & Balance Monitoring',
      activityType: actType,
      definitionId: defId,
      algorithmVersion: '1.0.0',
      sessionDate: todayIsoDate(),
      startTimestampUtc: startIso || new Date().toISOString(),
      endTimestampUtc: new Date().toISOString(),
      motorStateContext: motorState,
      deviceInfo: navigator.userAgent.slice(0, 48),
      rawMediaRetained: false,
      measurementQuality: quality,
      resultStatus: 'COMPLETED',
      measurements,
      patientFeedback: '',
      safetyFlags: standingLocked ? ['STANDING_LOCKED_SAFE_SEATED'] : [],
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
        <span className="text-xs font-medium text-slate-500">Module 5 · Gait &amp; Balance</span>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Safety-Gated Gait, Balance &amp; Seated Mobility
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Seated ankle-tap pacing is always safe. Standing or walking checks are strictly gated behind physical safety rules.
          </p>
        </div>

        {standingLocked && (
          <div className="rounded-xl border border-red-300 bg-red-50 p-4 text-xs text-red-950 flex items-start gap-2.5">
            <ShieldAlert className="h-5 w-5 shrink-0 mt-0.5 text-red-700" />
            <span>
              <strong>Standing &amp; Walking Locked:</strong> Your current profile ({state.medicalProfile.cohortTag}, {state.medicalProfile.clinicianDocumentedStage}
              {recentFallReported ? ', recent fall logged' : ''}) requires seated-only exercises. Please use the Seated Ankle-Tap Alternative safely below.
            </span>
          </div>
        )}

        {/* Mode selector */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            type="button"
            onClick={() => setActivity('SEATED_ANKLE')}
            className={`min-h-[54px] px-4 rounded-xl border text-left text-xs font-semibold ${
              activity === 'SEATED_ANKLE'
                ? 'bg-blue-700 text-white border-blue-700'
                : 'bg-white text-slate-800 border-slate-300'
            }`}
          >
            <p className="text-sm font-bold">Seated Ankle-Tap</p>
            <p className="opacity-85">Lower-limb rhythm (All stages)</p>
          </button>

          <button
            type="button"
            disabled={standingLocked}
            onClick={() => setActivity('WALL_BALANCE')}
            className={`min-h-[54px] px-4 rounded-xl border text-left text-xs font-semibold disabled:opacity-40 ${
              activity === 'WALL_BALANCE'
                ? 'bg-blue-700 text-white border-blue-700'
                : 'bg-white text-slate-800 border-slate-300'
            }`}
          >
            <p className="text-sm font-bold">Mode 5A · Wall Check</p>
            <p className="opacity-85">
              {standingLocked ? 'Locked for fall safety' : '20s wall-adjacent stand'}
            </p>
          </button>

          <button
            type="button"
            disabled={standingLocked}
            onClick={() => setActivity('IMU_WALK')}
            className={`min-h-[54px] px-4 rounded-xl border text-left text-xs font-semibold disabled:opacity-40 ${
              activity === 'IMU_WALK'
                ? 'bg-blue-700 text-white border-blue-700'
                : 'bg-white text-slate-800 border-slate-300'
            }`}
          >
            <p className="text-sm font-bold">Mode 5B · IMU Walk</p>
            <p className="opacity-85">
              {standingLocked ? 'Locked for fall safety' : 'Hardware accelerometer walk'}
            </p>
          </button>
        </div>

        {/* SEATED ANKLE-TAP */}
        {activity === 'SEATED_ANKLE' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-600">
                Tap the button below with each alternate heel/toe tap on the floor while seated.
              </span>
              <span className="font-mono-tabular font-bold text-slate-900">
                {ankleSecLeft}s · {ankleTimes.length} taps
              </span>
            </div>

            {!ankleActive && !ankleResult && (
              <button
                type="button"
                onClick={startAnkle}
                className="w-full min-h-[64px] rounded-xl bg-blue-700 text-white text-base font-bold hover:bg-blue-800"
              >
                Start 15-Second Seated Ankle-Tap Check
              </button>
            )}

            {ankleActive && (
              <div className="space-y-3">
                <button
                  type="button"
                  onPointerDown={tapAnkle}
                  className="w-full min-h-[140px] rounded-2xl border-2 border-teal-700 bg-teal-50 text-teal-950 text-xl font-bold active:bg-teal-200 flex flex-col items-center justify-center gap-2"
                >
                  <Footprints className="h-7 w-7" />
                  <span>TAP WITH EACH FOOT STEP ({ankleTimes.length})</span>
                </button>
                <button
                  type="button"
                  onClick={finishAnkle}
                  className="min-h-[48px] px-4 rounded-xl border border-slate-300 text-xs font-semibold"
                >
                  Finish Early
                </button>
              </div>
            )}

            {ankleResult && (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-4">
                <div className="grid grid-cols-3 gap-4 text-xs">
                  <div>
                    <p className="text-slate-500">Ankle Cadence</p>
                    <p className="font-mono-tabular text-lg font-bold text-slate-900">
                      {ankleResult.frequencyHz} Hz
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-500">Interval Variability</p>
                    <p className="font-mono-tabular text-lg font-bold text-slate-900">
                      {ankleResult.intervalCvPct}%
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-500">Hesitations (&gt;500 ms)</p>
                    <p className="font-mono-tabular text-lg font-bold text-slate-900">
                      {ankleResult.haltsCount}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    saveCompletedSession(
                      'Seated Ankle-Tap Rhythm',
                      'DEF_M5_ANKLE_V1',
                      [
                        {
                          key: 'ankle_hz',
                          label: 'Seated Ankle-Tap Frequency',
                          value: String(ankleResult.frequencyHz),
                          numericValue: ankleResult.frequencyHz,
                          unit: 'Hz',
                          provenance: 'SENSOR_DIRECT',
                        },
                        {
                          key: 'ankle_cv',
                          label: 'Rhythm Variability (CV)',
                          value: String(ankleResult.intervalCvPct),
                          numericValue: ankleResult.intervalCvPct,
                          unit: '%',
                          provenance: 'ALGORITHM_DERIVED',
                        },
                        {
                          key: 'ankle_halts',
                          label: 'Hesitations > 500 ms',
                          value: String(ankleResult.haltsCount),
                          numericValue: ankleResult.haltsCount,
                          unit: 'halts',
                          provenance: 'ALGORITHM_DERIVED',
                        },
                      ],
                      ankleResult.quality,
                    )
                  }
                  className="min-h-[52px] px-6 rounded-xl bg-emerald-700 text-white text-sm font-semibold flex items-center gap-2"
                >
                  <CheckCircle2 className="h-5 w-5" />
                  <span>Save Seated Assessment</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* STANDING / WALKING PREREQUISITE SAFETY GATE */}
        {(activity === 'WALL_BALANCE' || activity === 'IMU_WALK') && !standingLocked && (
          <div className="space-y-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5 text-xs">
              <p className="font-bold text-slate-900">Mandatory Standing Safety Check</p>
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={clearFloorOk}
                  onChange={(e) => setClearFloorOk(e.target.checked)}
                  className="mt-0.5 h-5 w-5"
                />
                <span>
                  Floor is dry, well-lit, and clear of loose rugs, cords, and pets.
                </span>
              </label>
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={supportOk}
                  onChange={(e) => setSupportOk(e.target.checked)}
                  className="mt-0.5 h-5 w-5"
                />
                <span>
                  A solid wall or sturdy handrail is within arm’s reach (and caregiver supervision is present if advised).
                </span>
              </label>
            </div>

            {activity === 'WALL_BALANCE' && (
              <div className="space-y-4">
                {!balanceRunning && !balanceCompleted && (
                  <button
                    type="button"
                    disabled={!clearFloorOk || !supportOk}
                    onClick={startWallBalance}
                    className="min-h-[60px] px-6 rounded-xl bg-blue-700 text-white text-base font-bold disabled:opacity-40"
                  >
                    Start 20-Second Wall-Adjacent Check
                  </button>
                )}

                {balanceRunning && (
                  <div className="rounded-xl border border-blue-200 bg-blue-50 p-5 space-y-4">
                    <p className="font-mono-tabular text-2xl font-bold text-slate-900">
                      Elapsed: {balanceSec}s / 20s
                    </p>
                    <button
                      type="button"
                      onClick={() => stopWallBalance(true)}
                      className="w-full min-h-[60px] rounded-xl bg-red-700 text-white text-base font-bold flex items-center justify-center gap-2"
                    >
                      <AlertOctagon className="h-5 w-5" />
                      <span>SIT DOWN NOW — Safety Abort</span>
                    </button>
                  </div>
                )}

                {balanceCompleted && (
                  <button
                    type="button"
                    onClick={() =>
                      saveCompletedSession(
                        'Mode 5A Wall-Adjacent Stand',
                        'DEF_M5_WALL_V1',
                        [
                          {
                            key: 'stand_sec',
                            label: 'Completed Wall-Adjacent Stand',
                            value: String(balanceSec || 20),
                            numericValue: balanceSec || 20,
                            unit: 's',
                            provenance: 'SENSOR_DIRECT',
                          },
                        ],
                        'HIGH',
                      )
                    }
                    className="min-h-[52px] px-6 rounded-xl bg-emerald-700 text-white text-sm font-semibold flex items-center gap-2"
                  >
                    <CheckCircle2 className="h-5 w-5" />
                    <span>Save Wall-Adjacent Check</span>
                  </button>
                )}
              </div>
            )}

            {activity === 'IMU_WALK' && (
              <div className="space-y-4">
                {imuUnavailableMsg && (
                  <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs text-amber-950">
                    {imuUnavailableMsg}
                  </div>
                )}

                {!imuRunning ? (
                  <button
                    type="button"
                    disabled={!clearFloorOk || !supportOk}
                    onClick={startImuWalk}
                    className="min-h-[60px] px-6 rounded-xl bg-blue-700 text-white text-base font-bold disabled:opacity-40"
                  >
                    Start Guarded Accelerometer Walk
                  </button>
                ) : (
                  <div className="rounded-xl border border-blue-200 bg-blue-50 p-5 space-y-4">
                    <p className="font-mono-tabular text-lg font-bold text-slate-900">
                      Elapsed: {imuSec}s · Sensor Samples: {imuSamples.length}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => stopImuWalk(false)}
                        className="min-h-[56px] rounded-xl bg-slate-900 text-white font-semibold flex items-center justify-center gap-2"
                      >
                        <Square className="h-4 w-4" />
                        <span>Finish Walk &amp; Analyze</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => stopImuWalk(true)}
                        className="min-h-[56px] rounded-xl bg-red-700 text-white font-bold flex items-center justify-center gap-2"
                      >
                        <AlertOctagon className="h-5 w-5" />
                        <span>Safety Abort (Freeze / Dizzy)</span>
                      </button>
                    </div>
                  </div>
                )}

                {imuMetrics && (
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-4">
                    <div className="grid grid-cols-3 gap-4 text-xs">
                      <div>
                        <p className="text-slate-500">Estimated Cadence</p>
                        <p className="font-mono-tabular text-lg font-bold text-slate-900">
                          {imuMetrics.cadenceSpm} SPM
                        </p>
                      </div>
                      <div>
                        <p className="text-slate-500">Moore Freeze Ratio</p>
                        <p className="font-mono-tabular text-lg font-bold text-slate-900">
                          {imuMetrics.freezeRatio}
                        </p>
                      </div>
                      <div>
                        <p className="text-slate-500">IMU Samples</p>
                        <p className="font-mono-tabular text-lg font-bold text-slate-900">
                          {imuMetrics.sampleCount}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        saveCompletedSession(
                          'Mode 5B Guarded IMU Walk',
                          'DEF_M5_IMU_WALK_V1',
                          [
                            {
                              key: 'walk_cadence',
                              label: 'Estimated Step Cadence',
                              value: String(imuMetrics.cadenceSpm ?? 0),
                              numericValue: imuMetrics.cadenceSpm ?? 0,
                              unit: 'SPM',
                              provenance: 'ALGORITHM_DERIVED',
                            },
                            {
                              key: 'freeze_index',
                              label: 'Moore 3-8Hz/0.5-3Hz Ratio',
                              value: String(imuMetrics.freezeRatio ?? 0),
                              numericValue: imuMetrics.freezeRatio ?? 0,
                              unit: 'ratio',
                              provenance: 'ALGORITHM_DERIVED',
                            },
                          ],
                          'HIGH',
                        )
                      }
                      className="min-h-[52px] px-6 rounded-xl bg-emerald-700 text-white text-sm font-semibold flex items-center gap-2"
                    >
                      <CheckCircle2 className="h-5 w-5" />
                      <span>Save Walk Metrics</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
