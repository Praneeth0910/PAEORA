import os
import numpy as np
import matplotlib.pyplot as plt
import matplotlib.patches as patches

OUT_DIR = os.path.dirname(os.path.abspath(__file__))
os.makedirs(OUT_DIR, exist_ok=True)

plt.rcParams.update({
    "font.family": "sans-serif",
    "font.sans-serif": ["DejaVu Sans", "Arial"],
    "axes.edgecolor": "#334155",
    "axes.linewidth": 0.9,
    "figure.facecolor": "white",
    "axes.facecolor": "#F8FAFC",
})


def fig5_gait_ras():
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(14.4, 6.2), dpi=300)
    fig.suptitle("NEUROSYNC Module 1 & 4: Published RAS Gait & LSVT Voice Clinical Evidence",
                 fontsize=13.2, fontweight="bold", color="#0F172A", y=0.97)

    # Panel A: Effect sizes
    labels = [
        "Ghai et al. (2018) Gait Velocity\n[N=1,892, Hedges' g]",
        "Ghai et al. (2018) Pref. Cadence\n[N=1,892, Hedges' g]",
        "Ghai et al. (2018) Stride Length\n[N=1,892, Hedges' g]",
        "Porciuncula et al. (2025) Follow-on\n[N=41 RCT, Cohen's d]",
        "Ramig et al. (2018) LSVT LOUD\n[Powered SPL d, p<0.05]",
        "Porciuncula et al. (2025) 6-Wk RAS\n[N=41 RCT, Cohen's d]",
    ]
    vals = [0.43, 0.46, 0.60, 0.82, 1.00, 1.20]
    colors = ["#3B82F6", "#3B82F6", "#2563EB", "#0EA5E9", "#8B5CF6", "#059669"]
    y = np.arange(len(labels))
    bars = ax1.barh(y, vals, color=colors, height=0.6, edgecolor="#1E293B", linewidth=0.6)
    ax1.set_yticks(y)
    ax1.set_yticklabels(labels, fontsize=8.8, color="#1E293B")
    ax1.set_xlabel("Published Effect Size (Hedges' g / Cohen's d)", fontsize=9.5, fontweight="bold")
    ax1.set_title("A. Meta-Analytic & RCT Effect Sizes", fontsize=10.8, fontweight="bold", color="#0F172A")
    ax1.set_xlim(0, 1.45)
    ax1.axvline(0.5, color="#94A3B8", linestyle="--", linewidth=0.8, label="Medium (0.5)")
    ax1.axvline(0.8, color="#475569", linestyle=":", linewidth=0.9, label="Large (0.8)")
    ax1.legend(loc="lower right", fontsize=8)
    ax1.grid(axis="x", alpha=0.35)
    for bar, v in zip(bars, vals):
        ax1.text(v + 0.03, bar.get_y() + bar.get_height() / 2, f"{v:.2f}",
                 va="center", fontsize=8.8, fontweight="bold", color="#0F172A")

    # Panel B: Smartphone RAS % changes (explicitly signed: gains +, falls drop -)
    metrics = [
        "BeatWalk: Cadence\n(118.0->121.1 spm)",
        "BeatWalk: Velocity\n(1.28->1.32 m/s)",
        "BeatWalk: 6MWT\n(452.7->470.3 m)",
        "BeatWalk: Falls Rate\n(11.1%->8.9% rel. change)",
        "Listenmee: Cadence\n(Smartphone+Watch)",
        "Listenmee: Speed\n(Smartphone+Watch)",
        "Listenmee: Stride\n(Smartphone+Watch)",
    ]
    pcts = [2.6, 3.1, 3.9, -19.8, 28.1, 38.1, 44.5]
    c2 = ["#0284C7", "#0284C7", "#0284C7", "#10B981", "#F59E0B", "#EA580C", "#DC2626"]
    y2 = np.arange(len(metrics))
    bars2 = ax2.barh(y2, pcts, color=c2, height=0.6, edgecolor="#1E293B", linewidth=0.6)
    ax2.axvline(0.0, color="#0F172A", linewidth=1.0)
    ax2.set_yticks(y2)
    ax2.set_yticklabels(metrics, fontsize=8.8, color="#1E293B")
    ax2.set_xlabel("Published Relative Change (%): Gain (+) vs. Falls Drop (-)", fontsize=9.2, fontweight="bold")
    ax2.set_title("B. Smartphone RAS Gains (BeatWalk & Listenmee)", fontsize=10.8, fontweight="bold", color="#0F172A")
    ax2.set_xlim(-31, 56)
    ax2.grid(axis="x", alpha=0.35)
    for bar, v in zip(bars2, pcts):
        if v >= 0:
            ax2.text(v + 0.9, bar.get_y() + bar.get_height() / 2, f"+{v:.1f}%",
                     va="center", ha="left", fontsize=8.8, fontweight="bold", color="#0F172A")
        else:
            ax2.text(v - 0.9, bar.get_y() + bar.get_height() / 2, f"{v:.1f}%",
                     va="center", ha="right", fontsize=8.8, fontweight="bold", color="#047857")

    plt.tight_layout(rect=[0.0, 0.04, 1.0, 0.93])
    fig.text(
        0.5, 0.010,
        "Sources: Ghai et al. (2018, PMID: 29323122); Porciuncula et al. (2025, PMID: 40301366); Cochen De Cock et al. (2021, PMID: 33981279); "
        "Contreras Lopez et al. (2014, PMID: 25215623); Ramig et al. (2018, PMID: 30264896).",
        ha="center", fontsize=7.4, color="#475569"
    )
    plt.savefig(os.path.join(OUT_DIR, "fig5_gait_ras_meta_analysis.png"), dpi=300)
    plt.close(fig)


def fig6_epidemiology_india():
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(14.4, 6.2), dpi=300)
    fig.suptitle("Parkinson's Disease: Fall/Fracture Epidemiology, Non-Motor Burden & Indian Cohort Profile",
                 fontsize=13.0, fontweight="bold", color="#0F172A", y=0.97)

    cats = [
        "10-Yr Hip Fracture\nCumulative Rate",
        "Recurrent Fallers\n(Range 18-65%)",
        "Hip Share of Fall\nFractures (28-50%)",
        "Constipation Burden\n(Range 20-80%)",
        "PD Patients w/ >=1 Fall\n(Range 35-90%)",
    ]
    mid = [27.0, 39.0, 39.0, 50.0, 60.0]
    err_low = [0, 39.0 - 18.0, 39.0 - 28.0, 50.0 - 20.0, 60.0 - 35.0]
    err_high = [0, 65.0 - 39.0, 50.0 - 39.0, 80.0 - 50.0, 90.0 - 60.0]
    y = np.arange(len(cats))
    ax1.barh(y, mid, xerr=[err_low, err_high], color="#E11D48", alpha=0.85,
             height=0.55, edgecolor="#1E293B", capsize=4, error_kw={"ecolor": "#0F172A", "lw": 1.2})
    ax1.set_yticks(y)
    ax1.set_yticklabels(cats, fontsize=8.8, color="#1E293B")
    ax1.set_xlabel("Published Prevalence / Incidence (%)", fontsize=9.5, fontweight="bold")
    ax1.set_title("A. Falls, Fractures & GI Non-Motor Burden", fontsize=11, fontweight="bold", color="#0F172A")
    ax1.set_xlim(0, 102)
    ax1.grid(axis="x", alpha=0.35)
    for i, (v, eh) in enumerate(zip(mid, err_high)):
        ax1.text(v + eh + 1.8, i, f"{v:.0f}%", va="center", fontsize=8.8, fontweight="bold", color="#0F172A")

    ax2.axis("off")
    cards = [
        ("India Share of Global PD", "~10%", "High absolute burden; crude prevalence 15-43 / 100k", "#0284C7"),
        ("Early-Onset PD in India", "40-45%", "Motor onset age 22-49 (~10 yrs younger than West: ~51 vs ~61 yrs)", "#7C3AED"),
        ("Hip Fracture Hazard Ratio", "2.70-3.13x", "10.4% at 8 yrs, up to 27% at 10 yrs; drives Mod 2 & 5 safety gates", "#DC2626"),
        ("Prodromal Constipation OR", "2.0-2.4x", "Predates motor diagnosis by 10+ yrs; drives Mod 6 1-tap Bristol/Rome IV", "#059669"),
    ]
    for idx, (title, stat, desc, col) in enumerate(cards):
        y_pos = 0.76 - idx * 0.23
        rect = patches.FancyBboxPatch((0.02, y_pos), 0.96, 0.18, boxstyle="round,pad=0.02",
                                      facecolor="#F1F5F9", edgecolor=col, linewidth=2)
        ax2.add_patch(rect)
        ax2.text(0.05, y_pos + 0.11, title, fontsize=10.5, fontweight="bold", color="#0F172A")
        ax2.text(0.95, y_pos + 0.10, stat, fontsize=13, fontweight="bold", color=col, ha="right")
        ax2.text(0.05, y_pos + 0.035, desc, fontsize=8.3, color="#334155")
    ax2.set_title("B. Indian PD Profile & Published Risk Ratios", fontsize=11, fontweight="bold", color="#0F172A")

    plt.tight_layout(rect=[0.0, 0.045, 1.0, 0.93])
    fig.text(
        0.5, 0.010,
        "Sources: Fasano et al. (2017, PMID: 29067726); Allen et al. (2013, PMID: 23533953); Hip Fracture Meta-Analysis (2018, PMID: 29767373); "
        "Taiwan 8-Yr Cohort (2012, PMID: 22297125); Yao et al. (2023, PMID: 36470230); NIMHANS EOPD Cohort (2022, PMID: 36410307).",
        ha="center", fontsize=7.2, color="#475569"
    )
    plt.savefig(os.path.join(OUT_DIR, "fig6_epidemiology_and_burden_india.png"), dpi=300)
    plt.close(fig)


def fig7_dsp_pipelines():
    fig, ax = plt.subplots(figsize=(14.4, 7.6), dpi=300)
    ax.set_xlim(0, 100)
    ax.set_ylim(0, 100)
    ax.axis("off")
    ax.set_title("NEUROSYNC Deterministic DSP & Kinematic Pipelines (Oryon CPU — Zero Cloud)",
                 fontsize=13.2, fontweight="bold", color="#0F172A", pad=10)

    rows = [
        ("Mod 1: RAS", "200 Hz IMU + 48 kHz PCM", "0.5-3 Hz Step Peak\n+ WSOLA (+/-15% BPM)", "Hann 50% COLA Grid\nAAudio (<5 ms callback)", "X+Z Linear Motor\nPRIMITIVE_TICK (<10 ms)", "#2563EB"),
        ("Mod 3: Spiral", "165 Hz MotionEvent\nDisplayMetrics DPI cal.", "Cubic Spline Resample\n+ 1.5 Hz HP Detrend", "Normalized Jerk, Pause%\n& 4-12 Hz Welch PSD", "Micrographia Slope\n& Tremor SNR (>=12 dB)", "#7C3AED"),
        ("Mod 4: Tap/Voice", "CameraX 60fps +\n48 kHz Mic (RAM, 30cm)", "MediaPipe 21 Landmarks\n+ Silero VAD (~2 MB)", "Palm-Norm Aperture\n+ YIN F0 / dBFS SPL", "Amplitude Decrement\n& Jitter/Shimmer/HNR", "#059669"),
        ("Mod 5: 5A / 5B", "5A: Propped Pose Cam\n5B: 200-500 Hz IMU", "5A: Trunk Tilt & Wrist\n5B: 2.5s Welch PSD", "FI = P(3-8 Hz)/P(0.5-3 Hz)\n+ Locomotor Power Gate", "FOG Trigger (FI>tau)\n& >12 deg / >45 deg/s Abort", "#DC2626"),
        ("Opt: Contact PPG", "Rear Cam ID 0 +\nLED Flash (30-60 fps)", "Central 50% ROI\nR/G Mean + IMU Gate", "0.5-4.0 Hz 4th-Order\nButterworth (30-240 BPM)", "Resting HR (r=0.997)\n& HRV RMSSD", "#D97706"),
    ]

    x_cols = [2, 20, 40, 61, 81]
    widths = [16, 18, 19, 18, 17]
    for i, (mod, s1, s2, s3, s4, col) in enumerate(rows):
        y = 83 - i * 18.8
        texts = [mod, s1, s2, s3, s4]
        for j, (txt, x, w) in enumerate(zip(texts, x_cols, widths)):
            fc = col if j == 0 else "#F8FAFC"
            tc = "white" if j == 0 else "#0F172A"
            fw = "bold" if j in (0, 4) else "normal"
            box = patches.FancyBboxPatch((x, y), w, 13.0, boxstyle="round,pad=0.6",
                                         facecolor=fc, edgecolor=col, linewidth=1.6)
            ax.add_patch(box)
            ax.text(x + w / 2, y + 6.5, txt, ha="center", va="center", fontsize=8.1,
                    fontweight=fw, color=tc)
            if j < 4:
                ax.annotate("", xy=(x_cols[j + 1] - 0.5, y + 6.5), xytext=(x + w + 0.5, y + 6.5),
                            arrowprops=dict(arrowstyle="->", color="#475569", lw=1.5))

    plt.tight_layout(rect=[0.0, 0.04, 1.0, 0.98])
    fig.text(
        0.5, 0.012,
        "Sources: Verhelst & Roelands (1993, DOI: 10.1109/ICASSP.1993.319366); Teulings et al. (1997, PMID: 9225749); "
        "de Cheveigne & Kawahara (2002, DOI: 10.1121/1.1458024); Moore et al. (2008, PMID: 17928063); Yan et al. (2017, PMID: 28288955).",
        ha="center", fontsize=7.4, color="#475569"
    )
    plt.savefig(os.path.join(OUT_DIR, "fig7_dsp_signal_processing_pipelines.png"), dpi=300)
    plt.close(fig)


def fig8_safety_and_thermal():
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(14.6, 6.6), dpi=300, gridspec_kw={"width_ratios": [1.45, 1]})
    fig.suptitle("NEUROSYNC Safety Architecture: Support-Gated Rehab & Android 17 Thermal Governance",
                 fontsize=13.0, fontweight="bold", color="#0F172A", y=0.97)

    # Panel A: Safety gate state machine (wider gap between columns to eliminate text collisions)
    ax1.set_xlim(0, 100)
    ax1.set_ylim(0, 100)
    ax1.axis("off")
    ax1.set_title("A. Module 2 & 5 Support-Gated Safety Decision Flow", fontsize=10.5, fontweight="bold")

    nodes = [
        (3, 83, 39, 12, "1. Photometric Gate\nTYPE_LIGHT >= 50 lux, No Glare/Blur", "#0284C7", "#E0F2FE"),
        (3, 62, 39, 12, "2. Floor Hazard Scan (YOLO26n)\nCords, Rugs, Clutter, Pets?", "#2563EB", "#EFF6FF"),
        (3, 40, 39, 12, "3. Ordinal Depth + Support Gate\nDepth-Anything-V2 + Wall/Table?", "#7C3AED", "#F5F3FF"),
        (3, 12, 39, 14, "4. Standing / Wall-Balance (5A/5B)\nPose >12 deg & IMU >45 deg/s Guard", "#059669", "#ECFDF5"),
        (59, 51, 38, 23, "SAFE FALLBACK:\nSeated-Only Upper-Limb\n& Finger Tasks\n(Locked Standing)", "#D97706", "#FEF3C7"),
        (59, 11, 38, 16, "AUTO-ABORT TRIGGER:\nTrunk Tilt >12 deg, >45 deg/s,\nor Wall-Reach -> Voice/Haptic Stop", "#DC2626", "#FEE2E2"),
    ]
    for x, y, w, h, txt, ec, fc in nodes:
        b = patches.FancyBboxPatch((x, y), w, h, boxstyle="round,pad=0.8", facecolor=fc, edgecolor=ec, lw=1.8)
        ax1.add_patch(b)
        ax1.text(x + w / 2, y + h / 2, txt, ha="center", va="center", fontsize=8.1, fontweight="bold", color="#0F172A")

    # Vertical sequential arrows (clear gaps)
    ax1.annotate("", xy=(22.5, 74.8), xytext=(22.5, 82.2), arrowprops=dict(arrowstyle="->", lw=1.5, color="#334155"))
    ax1.annotate("", xy=(22.5, 52.8), xytext=(22.5, 61.2), arrowprops=dict(arrowstyle="->", lw=1.5, color="#334155"))
    ax1.annotate("", xy=(22.5, 26.8), xytext=(22.5, 39.2), arrowprops=dict(arrowstyle="->", lw=1.7, color="#059669"))
    ax1.text(22.5, 33.0, "PASS", ha="center", va="center", fontsize=7.6, fontweight="bold", color="#059669",
             bbox=dict(boxstyle="round,pad=0.2", facecolor="white", edgecolor="#059669", lw=0.8))

    # Branching arrows into SAFE FALLBACK and AUTO-ABORT with clean centered pill labels
    ax1.annotate("", xy=(58.2, 68), xytext=(42.8, 68), arrowprops=dict(arrowstyle="->", lw=1.5, color="#D97706"))
    ax1.text(50.5, 71.5, "HAZARD / DIM", ha="center", va="center", fontsize=7.0, fontweight="bold", color="#B45309",
             bbox=dict(boxstyle="round,pad=0.18", facecolor="white", edgecolor="#F59E0B", lw=0.7))

    ax1.annotate("", xy=(58.2, 56), xytext=(42.8, 46), arrowprops=dict(arrowstyle="->", lw=1.5, color="#D97706"))
    ax1.text(50.5, 48.0, "NO SUPPORT", ha="center", va="center", fontsize=7.0, fontweight="bold", color="#B45309",
             bbox=dict(boxstyle="round,pad=0.18", facecolor="white", edgecolor="#F59E0B", lw=0.7))

    ax1.annotate("", xy=(58.2, 19), xytext=(42.8, 19), arrowprops=dict(arrowstyle="->", lw=1.6, color="#DC2626"))
    ax1.text(50.5, 22.8, "WOBBLE", ha="center", va="center", fontsize=7.2, fontweight="bold", color="#DC2626",
             bbox=dict(boxstyle="round,pad=0.18", facecolor="white", edgecolor="#DC2626", lw=0.7))

    # Panel B: Thermal Headroom Tiers
    tiers = [
        "Tier 1: Full NPU+GPU\n(Headroom < 0.85)",
        "Tier 2: Reduced FPS\n(0.85 <= Headroom < 0.95)",
        "Tier 3: DSP-Only Cooldown\n(Headroom >= 0.95)",
    ]
    thresholds = [0.85, 0.95, 1.10]
    cols = ["#10B981", "#F59E0B", "#EF4444"]
    y_t = np.arange(len(tiers))
    ax2.barh(y_t, thresholds, color=cols, height=0.5, edgecolor="#1E293B")
    ax2.set_yticks(y_t)
    ax2.set_yticklabels(tiers, fontsize=8.8, fontweight="bold")
    ax2.set_xlabel("PowerManager.getThermalHeadroom(10) Index", fontsize=9.2, fontweight="bold")
    ax2.set_title("B. Android 17 ThermalMemoryGovernor Tiers", fontsize=10.5, fontweight="bold")
    ax2.set_xlim(0, 1.25)
    ax2.axvline(0.85, color="#059669", linestyle="--", lw=1)
    ax2.axvline(0.95, color="#DC2626", linestyle="--", lw=1)
    notes = ["60fps CV + VLM + RAS", "30fps CV, Pause VLM", "Pause CV/VLM; IMU+Audio Only"]
    for i, note in enumerate(notes):
        ax2.text(0.03, i, note, va="center", fontsize=8.2, fontweight="bold", color="white")
    ax2.grid(axis="x", alpha=0.3)

    plt.tight_layout(rect=[0.0, 0.04, 1.0, 0.93])
    fig.text(
        0.5, 0.010,
        "Sources: Ozinga et al. (2017, PMID: 28527232); Android 17 ADPF PowerManager.getThermalHeadroom(10) (developer.android.com); "
        "YOLO26n (Ultralytics) & Depth-Anything-V2-Small (arXiv:2406.09414).",
        ha="center", fontsize=7.4, color="#475569"
    )
    plt.savefig(os.path.join(OUT_DIR, "fig8_safety_support_gate_decision_tree.png"), dpi=300)
    plt.close(fig)


def fig9_asr_cv_benchmarks():
    fig, (ax1, ax2, ax3) = plt.subplots(1, 3, figsize=(15, 5.4), dpi=300)
    fig.suptitle("Published Edge ASR, Vision Model & Finger-Tapping Accuracy Benchmarks",
                 fontsize=13, fontweight="bold", color="#0F172A", y=0.97)

    # Panel A: ASR WER (canonical 3.23% Clean / 8.18% Other per arXiv:2410.15608)
    datasets = ["LibriSpeech Clean", "LibriSpeech Other"]
    moonshine = [3.23, 8.18]
    whisper = [4.25, 10.35]
    x = np.arange(len(datasets))
    w = 0.34
    b1 = ax1.bar(x - w / 2, moonshine, w, label="Moonshine-Base (61.5M)", color="#2563EB", edgecolor="#1E293B")
    b2 = ax1.bar(x + w / 2, whisper, w, label="Whisper-Base.en", color="#94A3B8", edgecolor="#1E293B")
    ax1.set_xticks(x)
    ax1.set_xticklabels(datasets, fontsize=9, fontweight="bold")
    ax1.set_ylabel("Word Error Rate (WER % — Lower is Better)", fontsize=9)
    ax1.set_title("A. Offline English ASR (Moonshine vs Whisper)", fontsize=10, fontweight="bold")
    ax1.set_ylim(0, 12.8)
    ax1.legend(fontsize=8)
    ax1.grid(axis="y", alpha=0.3)
    for b in list(b1) + list(b2):
        ax1.text(b.get_x() + b.get_width() / 2, b.get_height() + 0.25, f"{b.get_height():.2f}%",
                 ha="center", fontsize=8.2, fontweight="bold")

    # Panel B: Vision Model Parameters
    models = ["YOLO26n\n(Detect)", "YOLO26n-depth\n(Metric)", "Depth-Anything\nV2-Small"]
    params = [2.4, 6.3, 24.8]
    cols_b = ["#10B981", "#0EA5E9", "#8B5CF6"]
    bars_b = ax2.bar(models, params, color=cols_b, width=0.52, edgecolor="#1E293B")
    ax2.set_ylabel("Parameters (Millions)", fontsize=9)
    ax2.set_title("B. Module 2 Edge Vision Model Sizes", fontsize=10, fontweight="bold")
    ax2.set_ylim(0, 29)
    ax2.grid(axis="y", alpha=0.3)
    for b, p in zip(bars_b, params):
        ax2.text(b.get_x() + b.get_width() / 2, p + 0.6, f"{p:.1f}M", ha="center", fontsize=8.8, fontweight="bold")

    # Panel C: Finger-Tap MAE (Islam et al. 2023)
    raters = ["Expert\nNeurologist", "MediaPipe +\nLightGBM", "Non-Expert\nRater"]
    maes = [0.53, 0.58, 0.83]
    cols_c = ["#059669", "#2563EB", "#F59E0B"]
    bars_c = ax3.bar(raters, maes, color=cols_c, width=0.52, edgecolor="#1E293B")
    ax3.set_ylabel("MDS-UPDRS 3.4 MAE (Lower is Better)", fontsize=9)
    ax3.set_title("C. Finger-Tap Severity MAE (Islam et al., N=250)", fontsize=10, fontweight="bold")
    ax3.set_ylim(0, 1.0)
    ax3.grid(axis="y", alpha=0.3)
    for b, m in zip(bars_c, maes):
        ax3.text(b.get_x() + b.get_width() / 2, m + 0.02, f"{m:.2f}", ha="center", fontsize=8.8, fontweight="bold")

    plt.tight_layout(rect=[0.0, 0.045, 1.0, 0.92])
    fig.text(
        0.5, 0.010,
        "Sources: Jeffries et al. Moonshine (2024, arXiv:2410.15608); Ultralytics YOLO26 Docs (docs.ultralytics.com/models/yolo26/); "
        "Yang et al. Depth-Anything-V2 (2024, arXiv:2406.09414); Islam et al. (2023, PMID: 37608206, DOI: 10.1038/s41746-023-00905-9).",
        ha="center", fontsize=7.3, color="#475569"
    )
    plt.savefig(os.path.join(OUT_DIR, "fig9_asr_multilingual_and_cv_benchmarks.png"), dpi=300)
    plt.close(fig)


def fig10_architecture():
    fig, ax = plt.subplots(figsize=(14.2, 8.0), dpi=300)
    ax.set_xlim(0, 100)
    ax.set_ylim(0, 100)
    ax.axis("off")
    ax.set_title("NEUROSYNC 6-Layer On-Device Architecture (iQOO 16 — SM8975 / Android 17)",
                 fontsize=13.2, fontweight="bold", color="#0F172A", pad=10)

    layers = [
        (84, "Layer 6: PD-Accessible UX & Clinician Export",
         "56-64 dp Targets | >=16 dp Gutters | 350 ms Debounce | 5s Undo | <90s Daily Loop | Encrypted Offline PDF/QR", "#0F172A", "#E2E8F0"),
        (68, "Layer 5: Hardware-Backed Privacy Vault (Zero Cloud Raw Media)",
         "SQLCipher (4.6.1@aar) AES-256 DB | Android KeyStore/StrongBox | 3D Ultrasonic BiometricPrompt | Volatile RAM PCM/Video", "#1E3A8A", "#DBEAFE"),
        (52, "Layer 4: Clinical Safety, Support Gate & Thermal Governance",
         "Photometric Gate | Wall/Table Support Gate | Mode 5A/5B Auto-Abort | ThermalMemoryGovernor (3-Tier ADPF)", "#7C2D12", "#FFEDD5"),
        (36, "Layer 3: On-Device AI Stack (NPU + GPU + Dynamic 1-Lang ASR)",
         "Hexagon NPU: YOLO26n + Depth-Anything-V2-S + EmbeddingGemma | Adreno 850: Gemma-4-E2B-it + MediaPipe | Oryon CPU: Moonshine / IndicConformer", "#4C1D95", "#EDE9FE"),
        (20, "Layer 2: Deterministic DSP & Kinematics (Oryon CPU)",
         "WSOLA Audio RAS (<5 ms) | 165 Hz Spiral Jerk & Tremor PSD | YIN/Shimmer/HNR | 3-8 Hz FOG Freeze Index | Contact PPG 0.5-4 Hz BP", "#065F46", "#D1FAE5"),
        (4, "Layer 1: iQOO 16 Hardware & Android 17 Sensor HAL",
         "Cam ID 0/1 (Fixed FPS) | 200-500 Hz IMU | 165 Hz Touch | X+Z Linear Motor | Multi-Mic | TYPE_LIGHT | NavIC L1/L5 | Health Connect", "#334155", "#F1F5F9"),
    ]

    for y, title, body, ec, fc in layers:
        box = patches.FancyBboxPatch((3, y), 94, 12.5, boxstyle="round,pad=0.6",
                                     facecolor=fc, edgecolor=ec, linewidth=2)
        ax.add_patch(box)
        ax.text(5, y + 8.6, title, fontsize=10, fontweight="bold", color=ec)
        ax.text(5, y + 3.2, body, fontsize=8.2, color="#1E293B")
        if y > 4:
            ax.annotate("", xy=(50, y), xytext=(50, y - 3.5),
                        arrowprops=dict(arrowstyle="<->", color="#475569", lw=1.6))

    plt.tight_layout(rect=[0.0, 0.04, 1.0, 0.98])
    fig.text(
        0.5, 0.011,
        "Sources: Qualcomm SM8975 Platform Spec (qualcomm.com); Android 17 API 37 Behavior Changes (developer.android.com); "
        "iQOO 16 Hardware Spec (iqoo.com/my); LiteRT / QNN / sherpa-onnx / SQLCipher 4.6.1.",
        ha="center", fontsize=7.4, color="#475569"
    )
    plt.savefig(os.path.join(OUT_DIR, "fig10_six_module_system_architecture.png"), dpi=300)
    plt.close(fig)


if __name__ == "__main__":
    fig5_gait_ras()
    fig6_epidemiology_india()
    fig7_dsp_pipelines()
    fig8_safety_and_thermal()
    fig9_asr_cv_benchmarks()
    fig10_architecture()
    print("Generated fig5 through fig10 successfully.")
