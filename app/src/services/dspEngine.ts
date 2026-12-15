export interface PointerPoint {
  xPx: number;
  yPx: number;
  tMs: number;
}

export interface HandwritingAnalysisResult {
  durationSec: number;
  pathLengthMm: number;
  meanVelocityMmPerSec: number;
  pauseRatioPct: number;
  normalizedJerk: number;
  micrographiaSlopeMmPerTurn: number;
  tremorPeakHz: number | null;
  tremorSnrDb: number | null;
  quality: 'HIGH' | 'MODERATE' | 'LOW';
  sampleCount: number;
}

/**
 * Deterministic kinematic & spectral analysis for Module 3 (Handwriting & Micrographia).
 * Uses real coordinate/timestamp math (no simulated outputs).
 */
export function analyzeHandwritingStroke(
  points: PointerPoint[],
  pxPerMm = 3.78, // ~96 DPI fallback when physical DisplayMetrics unavailable in browser
): HandwritingAnalysisResult {
  if (points.length < 12) {
    return {
      durationSec: 0,
      pathLengthMm: 0,
      meanVelocityMmPerSec: 0,
      pauseRatioPct: 0,
      normalizedJerk: 0,
      micrographiaSlopeMmPerTurn: 0,
      tremorPeakHz: null,
      tremorSnrDb: null,
      quality: 'LOW',
      sampleCount: points.length,
    };
  }

  const mmPoints = points.map((p) => ({
    x: p.xPx / pxPerMm,
    y: p.yPx / pxPerMm,
    t: p.tMs / 1000,
  }));

  let totalLength = 0;
  let pauseSamples = 0;
  const velocities: number[] = [];
  const dts: number[] = [];

  for (let i = 1; i < mmPoints.length; i++) {
    const dt = Math.max(0.002, mmPoints[i].t - mmPoints[i - 1].t);
    const dx = mmPoints[i].x - mmPoints[i - 1].x;
    const dy = mmPoints[i].y - mmPoints[i - 1].y;
    const dist = Math.hypot(dx, dy);
    totalLength += dist;
    const v = dist / dt;
    velocities.push(v);
    dts.push(dt);
    if (v < 2.0) {
      pauseSamples++;
    }
  }

  const totalDuration = Math.max(0.1, mmPoints[mmPoints.length - 1].t - mmPoints[0].t);
  const meanVelocity = totalLength / totalDuration;
  const pauseRatioPct = (pauseSamples / velocities.length) * 100;

  // Compute numerical 3rd derivative (jerk) over tangential displacement
  const accels: number[] = [];
  for (let i = 1; i < velocities.length; i++) {
    accels.push((velocities[i] - velocities[i - 1]) / dts[i]);
  }
  let jerkIntegral = 0;
  for (let i = 1; i < accels.length; i++) {
    const j = (accels[i] - accels[i - 1]) / dts[i + 1];
    jerkIntegral += j * j * dts[i + 1];
  }
  const safeL = Math.max(1.0, totalLength);
  const normalizedJerk = Math.sqrt(
    0.5 * (Math.pow(totalDuration, 5) / Math.pow(safeL, 2)) * jerkIntegral,
  );

  // Compute radial progression relative to stroke start center (for spiral decrement)
  const origin = mmPoints[0];
  const radii = mmPoints.map((p) => Math.hypot(p.x - origin.x, p.y - origin.y));
  const third = Math.floor(radii.length / 3);
  let slope = 0;
  if (third > 4) {
    const earlySpan = Math.max(...radii.slice(0, third)) - Math.min(...radii.slice(0, third));
    const lateSpan =
      Math.max(...radii.slice(2 * third)) - Math.min(...radii.slice(2 * third));
    slope = (lateSpan - earlySpan) / 2;
  }

  // Uniform resampling (~60 Hz) on radial signal high-passed by subtracting moving mean for DFT 4-12 Hz
  const uniformFs = 60;
  const nUniform = Math.min(600, Math.floor(totalDuration * uniformFs));
  let tremorPeakHz: number | null = null;
  let tremorSnrDb: number | null = null;

  if (nUniform >= 64) {
    const resampled: number[] = [];
    const t0 = mmPoints[0].t;
    let ptr = 0;
    for (let k = 0; k < nUniform; k++) {
      const tk = t0 + k / uniformFs;
      while (ptr < mmPoints.length - 2 && mmPoints[ptr + 1].t < tk) {
        ptr++;
      }
      const pA = mmPoints[ptr];
      const pB = mmPoints[Math.min(mmPoints.length - 1, ptr + 1)];
      const alpha = pB.t > pA.t ? (tk - pA.t) / (pB.t - pA.t) : 0;
      const rx = pA.x + alpha * (pB.x - pA.x);
      const ry = pA.y + alpha * (pB.y - pA.y);
      resampled.push(Math.hypot(rx - origin.x, ry - origin.y));
    }

    // Moving average subtraction (~0.5s window => high-pass > ~1.5 Hz)
    const win = 15;
    const detrended = resampled.map((val, idx) => {
      const start = Math.max(0, idx - win);
      const end = Math.min(resampled.length, idx + win + 1);
      let sum = 0;
      for (let i = start; i < end; i++) sum += resampled[i];
      return val - sum / (end - start);
    });

    // DFT power spectrum at 0.5 Hz bins across 1.5 - 20 Hz
    const freqs: { f: number; p: number }[] = [];
    for (let f = 1.5; f <= 20.0; f += 0.5) {
      let re = 0;
      let im = 0;
      for (let n = 0; n < detrended.length; n++) {
        const w = 0.5 * (1 - Math.cos((2 * Math.PI * n) / (detrended.length - 1)));
        const angle = (2 * Math.PI * f * n) / uniformFs;
        re += detrended[n] * w * Math.cos(angle);
        im -= detrended[n] * w * Math.sin(angle);
      }
      freqs.push({ f, p: (re * re + im * im) / detrended.length });
    }

    const band4to12 = freqs.filter((b) => b.f >= 3.5 && b.f <= 12.0);
    const peak = band4to12.reduce((best, cur) => (cur.p > best.p ? cur : best), band4to12[0]);
    const signalPower = freqs
      .filter((b) => Math.abs(b.f - peak.f) <= 1.0)
      .reduce((acc, b) => acc + b.p, 0);
    const noisePower = freqs
      .filter((b) => (b.f >= 1.5 && b.f < 3.5) || (b.f > 12.0 && b.f <= 20.0))
      .reduce((acc, b) => acc + b.p, 0);

    tremorPeakHz = Number(peak.f.toFixed(1));
    tremorSnrDb = Number((10 * Math.log10((signalPower + 1e-9) / (noisePower + 1e-9))).toFixed(1));
  }

  const quality: 'HIGH' | 'MODERATE' | 'LOW' =
    totalDuration >= 4 && totalLength >= 40 ? 'HIGH' : totalDuration >= 2 ? 'MODERATE' : 'LOW';

  return {
    durationSec: Number(totalDuration.toFixed(2)),
    pathLengthMm: Number(totalLength.toFixed(1)),
    meanVelocityMmPerSec: Number(meanVelocity.toFixed(1)),
    pauseRatioPct: Number(pauseRatioPct.toFixed(1)),
    normalizedJerk: Number(Math.min(9999, normalizedJerk).toFixed(1)),
    micrographiaSlopeMmPerTurn: Number(slope.toFixed(2)),
    tremorPeakHz,
    tremorSnrDb,
    quality,
    sampleCount: points.length,
  };
}

export interface TapAnalysisResult {
  tapCount: number;
  durationSec: number;
  frequencyHz: number;
  intervalCvPct: number;
  decrementPct: number;
  haltsCount: number;
  quality: 'HIGH' | 'MODERATE' | 'LOW';
}

export function analyzeTapCadence(timestampsMs: number[]): TapAnalysisResult {
  if (timestampsMs.length < 4) {
    return {
      tapCount: timestampsMs.length,
      durationSec: 0,
      frequencyHz: 0,
      intervalCvPct: 0,
      decrementPct: 0,
      haltsCount: 0,
      quality: 'LOW',
    };
  }
  const intervals: number[] = [];
  let haltsCount = 0;
  for (let i = 1; i < timestampsMs.length; i++) {
    const dt = timestampsMs[i] - timestampsMs[i - 1];
    intervals.push(dt);
    if (dt > 500) haltsCount++;
  }
  const durationSec = (timestampsMs[timestampsMs.length - 1] - timestampsMs[0]) / 1000;
  const meanInterval = intervals.reduce((a, b) => a + b, 0) / intervals.length;
  const sd = Math.sqrt(
    intervals.reduce((a, b) => a + Math.pow(b - meanInterval, 2), 0) / intervals.length,
  );
  const intervalCvPct = meanInterval > 0 ? (sd / meanInterval) * 100 : 0;
  const frequencyHz = durationSec > 0 ? (timestampsMs.length - 1) / durationSec : 0;

  // Compare first 3 tap rates vs final 3 tap rates (speed decrement proxy)
  let decrementPct = 0;
  if (intervals.length >= 6) {
    const first3 = (intervals[0] + intervals[1] + intervals[2]) / 3;
    const last3 =
      (intervals[intervals.length - 1] +
        intervals[intervals.length - 2] +
        intervals[intervals.length - 3]) /
      3;
    const rateEarly = 1000 / Math.max(1, first3);
    const rateLate = 1000 / Math.max(1, last3);
    decrementPct = ((rateEarly - rateLate) / rateEarly) * 100;
  }

  return {
    tapCount: timestampsMs.length,
    durationSec: Number(durationSec.toFixed(2)),
    frequencyHz: Number(frequencyHz.toFixed(2)),
    intervalCvPct: Number(intervalCvPct.toFixed(1)),
    decrementPct: Number(decrementPct.toFixed(1)),
    haltsCount,
    quality: timestampsMs.length >= 10 && durationSec >= 4 ? 'HIGH' : 'MODERATE',
  };
}

export interface AcousticAnalysisResult {
  rmsDbfs: number;
  f0Hz: number | null;
  jitterPct: number | null;
  shimmerPct: number | null;
  hnrDb: number | null;
  voicedDurationSec: number;
  quality: 'HIGH' | 'MODERATE' | 'LOW';
}

/**
 * Volatile-RAM sustained vowel /a/ DSP (RMS dBFS + YIN-style normalized difference F0 + Jitter/Shimmer/HNR).
 */
export function analyzeVocalBuffer(
  samples: Float32Array,
  sampleRate: number,
): AcousticAnalysisResult {
  if (samples.length < sampleRate * 0.6) {
    return {
      rmsDbfs: -90,
      f0Hz: null,
      jitterPct: null,
      shimmerPct: null,
      hnrDb: null,
      voicedDurationSec: 0,
      quality: 'LOW',
    };
  }

  // Trim 200ms leading/trailing edge transients
  const trim = Math.min(Math.floor(sampleRate * 0.2), Math.floor(samples.length * 0.15));
  const core = samples.subarray(trim, samples.length - trim);

  let sumSq = 0;
  for (let i = 0; i < core.length; i++) {
    sumSq += core[i] * core[i];
  }
  const rms = Math.sqrt(sumSq / core.length);
  const rmsDbfs = 20 * Math.log10(Math.max(1e-6, rms));

  if (rmsDbfs < -55) {
    return {
      rmsDbfs: Number(rmsDbfs.toFixed(1)),
      f0Hz: null,
      jitterPct: null,
      shimmerPct: null,
      hnrDb: null,
      voicedDurationSec: Number((core.length / sampleRate).toFixed(2)),
      quality: 'LOW',
    };
  }

  // Windowed YIN cumulative mean normalized difference across voiced frames
  const frameLen = Math.floor(sampleRate * 0.03); // 30ms
  const tauMin = Math.floor(sampleRate / 350);
  const tauMax = Math.floor(sampleRate / 65);
  const periods: number[] = [];
  const amps: number[] = [];
  const hnrs: number[] = [];

  for (let start = 0; start + frameLen + tauMax < core.length; start += frameLen) {
    const diff = new Float32Array(tauMax + 1);
    const cmnd = new Float32Array(tauMax + 1);
    cmnd[0] = 1;
    let runningSum = 0;

    for (let tau = 1; tau <= tauMax; tau++) {
      let d = 0;
      for (let j = 0; j < frameLen; j++) {
        const delta = core[start + j] - core[start + j + tau];
        d += delta * delta;
      }
      diff[tau] = d;
      runningSum += d;
      cmnd[tau] = runningSum > 0 ? (d * tau) / runningSum : 1;
    }

    let bestTau = -1;
    let bestVal = 1;
    for (let tau = tauMin; tau <= tauMax; tau++) {
      if (cmnd[tau] < 0.25 && cmnd[tau] < bestVal) {
        bestVal = cmnd[tau];
        bestTau = tau;
      }
    }

    if (bestTau > 0) {
      periods.push(bestTau / sampleRate);
      let peakAmp = 0;
      for (let j = 0; j < frameLen; j++) {
        peakAmp = Math.max(peakAmp, Math.abs(core[start + j]));
      }
      amps.push(peakAmp);
      const rNorm = Math.max(0.01, Math.min(0.99, 1 - bestVal));
      hnrs.push(10 * Math.log10(rNorm / (1 - rNorm)));
    }
  }

  if (periods.length < 4) {
    return {
      rmsDbfs: Number(rmsDbfs.toFixed(1)),
      f0Hz: null,
      jitterPct: null,
      shimmerPct: null,
      hnrDb: null,
      voicedDurationSec: Number((core.length / sampleRate).toFixed(2)),
      quality: 'LOW',
    };
  }

  const meanPeriod = periods.reduce((a, b) => a + b, 0) / periods.length;
  const f0Hz = 1 / meanPeriod;

  let periodDiffSum = 0;
  for (let i = 1; i < periods.length; i++) {
    periodDiffSum += Math.abs(periods[i] - periods[i - 1]);
  }
  const jitterPct = ((periodDiffSum / (periods.length - 1)) / meanPeriod) * 100;

  const meanAmp = amps.reduce((a, b) => a + b, 0) / amps.length;
  let ampDiffSum = 0;
  for (let i = 1; i < amps.length; i++) {
    ampDiffSum += Math.abs(amps[i] - amps[i - 1]);
  }
  const shimmerPct = meanAmp > 0 ? ((ampDiffSum / (amps.length - 1)) / meanAmp) * 100 : 0;
  const hnrDb = hnrs.reduce((a, b) => a + b, 0) / hnrs.length;

  return {
    rmsDbfs: Number(rmsDbfs.toFixed(1)),
    f0Hz: Number(f0Hz.toFixed(1)),
    jitterPct: Number(jitterPct.toFixed(2)),
    shimmerPct: Number(shimmerPct.toFixed(2)),
    hnrDb: Number(hnrDb.toFixed(1)),
    voicedDurationSec: Number((core.length / sampleRate).toFixed(2)),
    quality: periods.length >= 12 ? 'HIGH' : 'MODERATE',
  };
}
