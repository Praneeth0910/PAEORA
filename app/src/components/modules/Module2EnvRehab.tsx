import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Camera, CheckCircle2, ShieldAlert, ShieldCheck } from 'lucide-react';
import { AssessmentSession, MotorState, PaeoraAppState } from '../../types/paeora';
import { todayIsoDate } from '../../services/storageVault';

interface Module2EnvRehabProps {
  state: PaeoraAppState;
  motorState: MotorState;
  onSaveSession: (session: AssessmentSession) => void;
  onBack: () => void;
}

interface ApprovedExercise {
  id: string;
  title: string;
  posture: 'SEATED' | 'WALL_SUPPORTED';
  targetReps: number;
  guidance: string;
}

const CLINICIAN_LIBRARY: ApprovedExercise[] = [
  {
    id: 'EX_SEATED_CUP_REACH',
    title: 'Seated Forward Reach Toward Tabletop Cup',
    posture: 'SEATED',
    targetReps: 8,
    guidance: 'Sit upright with feet flat. Slowly reach toward a sturdy cup placed at arm’s length on a table, pause 1 second, and return.',
  },
  {
    id: 'EX_SEATED_FINGER_SEQ',
    title: 'Seated Finger Coordination Sequence',
    posture: 'SEATED',
    targetReps: 10,
    guidance: 'Rest forearm on table. Touch thumb smoothly to index, middle, ring, and little finger in sequence.',
  },
  {
    id: 'EX_SEATED_ARM_ARC',
    title: 'Seated Shoulder & Arm Elevation Arc',
    posture: 'SEATED',
    targetReps: 8,
    guidance: 'Seated against chair back, lift both arms gently to shoulder height only within a comfortable range.',
  },
  {
    id: 'EX_WALL_SUPPORTED_REACH',
    title: 'Wall-Adjacent Gentle Reach & Tap',
    posture: 'WALL_SUPPORTED',
    targetReps: 6,
    guidance: 'Stand within arm’s reach of a solid wall or sturdy table. Gently reach forward to touch a designated safe target at waist/chest height.',
  },
];

export const Module2EnvRehab: React.FC<Module2EnvRehabProps> = ({
  state,
  motorState,
  onSaveSession,
  onBack,
}) => {
  const cohortLocksStanding =
    state.medicalProfile.seatedOnlyRequired ||
    state.medicalProfile.cohortTag === 'PSP_MSA_CBS' ||
    state.medicalProfile.cohortTag === 'ET' ||
    state.medicalProfile.cohortTag === 'ATAXIA';

  // 3-Stage Deterministic Readiness Gate
  const [gateLightingOk, setGateLightingOk] = useState(false);
  const [gateFloorClear, setGateFloorClear] = useState(false);
  const [gateSupportNear, setGateSupportNear] = useState(false);

  const [cameraConsented, setCameraConsented] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState('');
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [selectedExId, setSelectedExId] = useState<string>('EX_SEATED_CUP_REACH');
  const [repsDone, setRepsDone] = useState<number>(0);
  const [sessionActive, setSessionActive] = useState<boolean>(false);
  const [abortedSafety, setAbortedSafety] = useState<boolean>(false);
  const [completed, setCompleted] = useState<boolean>(false);

  const standingAllowed =
    !cohortLocksStanding && gateLightingOk && gateFloorClear && gateSupportNear;

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  useEffect(() => {
    return () => stopCamera();
  }, []);

  const handleToggleCamera = async () => {
    if (cameraActive) {
      stopCamera();
      return;
    }
    setCameraError('');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setCameraActive(true);
    } catch {
      setCameraError('Camera unavailable or permission declined. Seated presets remain fully available without camera.');
    }
  };

  const selectedExercise =
    CLINICIAN_LIBRARY.find((e) => e.id === selectedExId) ?? CLINICIAN_LIBRARY[0];

  const handleSave = (status: 'COMPLETED' | 'ABORTED_SAFETY') => {
    stopCamera();
    onSaveSession({
      sessionId: `sess-m2-${Date.now()}`,
      moduleId: 'M2',
      moduleName: 'Environment-Aware Rehabilitation',
      activityType: selectedExercise.title,
      definitionId: 'DEF_M2_GATE_LIBRARY_V1',
      algorithmVersion: '1.0.0',
      sessionDate: todayIsoDate(),
      startTimestampUtc: new Date().toISOString(),
      endTimestampUtc: new Date().toISOString(),
      motorStateContext: motorState,
      deviceInfo: 'Browser CameraX-Equivalent Gate',
      rawMediaRetained: false,
      measurementQuality: status === 'COMPLETED' ? 'HIGH' : 'LOW',
      resultStatus: status,
      measurements: [
        { key: 'exercise_id', label: 'Clinician Library Exercise', value: selectedExercise.id, unit: '', provenance: 'PATIENT_REPORTED' },
        { key: 'reps_completed', label: 'Repetitions Completed', value: String(repsDone), numericValue: repsDone, unit: 'reps', provenance: 'PATIENT_REPORTED' },
        { key: 'standing_gate', label: '3-Gate Standing Unlock', value: standingAllowed ? 'UNLOCKED' : 'SEATED_LOCKED', unit: '', provenance: 'ALGORITHM_DERIVED' },
      ],
      patientFeedback: status === 'ABORTED_SAFETY' ? 'Stopped early for comfort/safety' : 'Completed safely',
      safetyFlags: standingAllowed ? [] : ['SEATED_PRESET_ENFORCED'],
      syncStatus: 'LOCAL_ONLY',
    });
    onBack();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => {
            stopCamera();
            onBack();
          }}
          className="min-h-[44px] px-3.5 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-800 flex items-center gap-1.5"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Activities</span>
        </button>
        <span className="text-xs font-medium text-slate-500">Module 2 · Environment Rehab</span>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-6">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Environment-Aware Safe Rehabilitation
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Exercises are strictly chosen from a clinician-reviewed library. Unsafe tasks (climbing, heavy doors, furniture moving, or unsupported reaches) are excluded.
          </p>
        </div>

        {/* Deterministic 3-Gate Safety Verification */}
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-sm font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-teal-700" />
              3-Gate Environment Readiness Check
            </h3>
            <span className="font-mono-tabular text-xs font-bold text-slate-700">
              {standingAllowed ? 'STANDING ALLOWED' : 'SEATED-ONLY SAFE MODE'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
            <button
              type="button"
              onClick={() => setGateLightingOk((v) => !v)}
              className={`min-h-[52px] px-3 rounded-xl border text-left font-medium ${
                gateLightingOk
                  ? 'border-emerald-600 bg-emerald-50 text-emerald-950'
                  : 'border-slate-300 bg-white text-slate-700'
              }`}
            >
              Gate 1: Room well-lit &amp; clear view ({gateLightingOk ? 'Pass' : 'Tap to verify'})
            </button>
            <button
              type="button"
              onClick={() => setGateFloorClear((v) => !v)}
              className={`min-h-[52px] px-3 rounded-xl border text-left font-medium ${
                gateFloorClear
                  ? 'border-emerald-600 bg-emerald-50 text-emerald-950'
                  : 'border-slate-300 bg-white text-slate-700'
              }`}
            >
              Gate 2: Floor clear of cords, rugs &amp; hazards ({gateFloorClear ? 'Pass' : 'Tap to verify'})
            </button>
            <button
              type="button"
              onClick={() => setGateSupportNear((v) => !v)}
              className={`min-h-[52px] px-3 rounded-xl border text-left font-medium ${
                gateSupportNear
                  ? 'border-emerald-600 bg-emerald-50 text-emerald-950'
                  : 'border-slate-300 bg-white text-slate-700'
              }`}
            >
              Gate 3: Wall or sturdy table within reach ({gateSupportNear ? 'Pass' : 'Tap to verify'})
            </button>
          </div>
        </div>

        {/* Optional Consent-Based Volatile Camera Preview */}
        <div className="rounded-xl border border-slate-200 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="flex items-center gap-2.5 text-xs font-medium text-slate-800 cursor-pointer">
              <input
                type="checkbox"
                checked={cameraConsented}
                onChange={(e) => {
                  setCameraConsented(e.target.checked);
                  if (!e.target.checked) stopCamera();
                }}
                className="h-5 w-5"
              />
              <span>I consent to temporary on-screen camera framing (zero frames stored or uploaded).</span>
            </label>
            <button
              type="button"
              disabled={!cameraConsented}
              onClick={handleToggleCamera}
              className="min-h-[44px] px-4 rounded-xl border border-slate-300 text-xs font-semibold disabled:opacity-40 flex items-center gap-1.5"
            >
              <Camera className="h-4 w-4" />
              <span>{cameraActive ? 'Stop Room Preview' : 'Open Room Preview'}</span>
            </button>
          </div>
          {cameraError && <p className="text-xs text-amber-800">{cameraError}</p>}
          {cameraActive && (
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full max-h-60 rounded-xl object-cover bg-slate-900"
            />
          )}
        </div>

        {/* Clinician-Approved Exercise Selector */}
        <div className="space-y-3">
          <h3 className="font-display text-sm font-bold text-slate-900">
            Select Clinician-Approved Activity
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {CLINICIAN_LIBRARY.map((ex) => {
              const locked = ex.posture === 'WALL_SUPPORTED' && !standingAllowed;
              const active = selectedExId === ex.id;
              return (
                <button
                  key={ex.id}
                  type="button"
                  disabled={locked}
                  onClick={() => {
                    setSelectedExId(ex.id);
                    setRepsDone(0);
                    setCompleted(false);
                    setAbortedSafety(false);
                  }}
                  className={`p-4 rounded-xl border text-left space-y-1 transition-colors disabled:opacity-45 ${
                    active
                      ? 'border-blue-700 bg-blue-50 text-blue-950'
                      : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  <p className="text-xs font-semibold text-slate-500">
                    {ex.posture === 'SEATED' ? 'Seated Safe' : locked ? 'Locked (Requires 3-Gate Pass)' : 'Wall-Supported'} · {ex.targetReps} reps
                  </p>
                  <p className="font-display text-sm font-bold">{ex.title}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Guided Execution Card */}
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-4">
          <div>
            <p className="font-display text-base font-bold text-slate-900">
              {selectedExercise.title}
            </p>
            <p className="text-sm text-slate-700 mt-1">{selectedExercise.guidance}</p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs text-slate-500">Completed Repetitions</p>
              <p className="font-mono-tabular text-3xl font-bold text-slate-900">
                {repsDone} / {selectedExercise.targetReps}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {!sessionActive && !completed && !abortedSafety && (
                <button
                  type="button"
                  onClick={() => setSessionActive(true)}
                  className="min-h-[56px] px-6 rounded-xl bg-blue-700 text-white text-sm font-bold hover:bg-blue-800"
                >
                  Begin Guided Exercise
                </button>
              )}

              {sessionActive && (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      const next = repsDone + 1;
                      setRepsDone(next);
                      if (next >= selectedExercise.targetReps) {
                        setSessionActive(false);
                        setCompleted(true);
                      }
                    }}
                    className="min-h-[56px] px-5 rounded-xl bg-teal-700 text-white text-sm font-bold hover:bg-teal-800"
                  >
                    Log Repetition (+1)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSessionActive(false);
                      setAbortedSafety(true);
                    }}
                    className="min-h-[56px] px-4 rounded-xl border border-red-300 bg-red-50 text-red-900 text-sm font-bold flex items-center gap-1.5"
                  >
                    <ShieldAlert className="h-4 w-4" />
                    <span>Stop (Dizziness / Unsteady)</span>
                  </button>
                </>
              )}
            </div>
          </div>

          {(completed || abortedSafety) && (
            <div className="pt-2 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm font-semibold text-slate-800">
                {abortedSafety
                  ? 'Activity stopped safely. Rest seated before continuing.'
                  : 'Exercise goal reached! Save this session to your longitudinal record.'}
              </p>
              <button
                type="button"
                onClick={() => handleSave(abortedSafety ? 'ABORTED_SAFETY' : 'COMPLETED')}
                className="min-h-[52px] px-5 rounded-xl bg-emerald-700 text-white text-sm font-semibold flex items-center gap-2"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>Save Session Record</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
