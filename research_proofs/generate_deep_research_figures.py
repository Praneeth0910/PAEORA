import os
import numpy as np
import matplotlib.pyplot as plt
import matplotlib.patches as patches
from matplotlib.patches import Patch
from scipy import signal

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


def fig11_cross_condition_heatmap():
    conditions = [
        "Parkinson's Disease",
        "Essential Tremor",
        "Atypical Parkinsonism\n(PSP / MSA / CBS)",
        "Post-Stroke Rehab",
        "Cerebellar Ataxia",
    ]
    modules = [
        "Mod 1:\nRAS",
        "Mod 2:\nSupport-Gated\nRehab",
        "Mod 3:\n165 Hz Spiral /\nTremor",
        "Mod 4:\nBradykinesia &\nVoice",
        "Mod 5:\nGait / FOG /\nWall Balance",
        "Mod 6:\nCognitive / GI /\nSleep / PPG",
    ]

    # 5 Locked Tiers (SPEC.md §3.1):
    # 0 = Primary / Established
    # 1 = Validated Extension
    # 2 = Seated-Only / Guarded
    # 3 = Adjunct / Non-Motor
    # 4 = Not Indicated / Contraindicated Standing
    tier_grid = np.array([
        [0, 0, 0, 0, 0, 0],  # Parkinson's Disease (H&Y I-III; IV-V seated-only note)
        [4, 2, 0, 1, 2, 3],  # Essential Tremor
        [2, 2, 1, 1, 4, 3],  # Atypical Parkinsonism (PSP/MSA/CBS)
        [0, 2, 1, 1, 1, 3],  # Post-Stroke Rehab
        [2, 2, 1, 1, 2, 3],  # Cerebellar Ataxia
    ])

    notes = [
        ["Primary\n(CTC bypass)", "Primary\n(H&Y IV-V seated)", "Primary\n(4-6 Hz + decay)", "Primary\n(Tap + LSVT SPL)", "Primary\n(5A/5B FOG+Sway)", "Primary\n(Cog/GI/Sleep/PPG)"],
        ["Not Indicated\n(No PD gait cue)", "Seated-Only\n(Upper-limb reach)", "Primary\n(6-10 Hz FTM-TRS)", "Validated Ext.\n(Vocal/postural)", "Seated/Guarded\n(OT differential)", "Adjunct\n(Sleep / PPG / Cog)"],
        ["Seated/Guarded\n(Backward-fall risk)", "Seated-Only\n(Eye-level; OH gate)", "Validated Ext.\n(Apraxia / decay)", "Validated Ext.\n(Stridor / hypophonia)", "Contraindicated\nStanding (5A unsafe)", "Adjunct\n(Autonomic GI/PPG)"],
        ["Primary\n(Hemiparetic RAS)", "Seated/Guarded\n(Support-gated)", "Validated Ext.\n(Affected vs intact)", "Validated Ext.\n(Aphasia touch mode)", "Validated Ext.\n(Gait ML, R^2=0.99)", "Adjunct\n(Cog / Sleep / PPG)"],
        ["Seated/Guarded\n(Irregular rhythm)", "Seated-Only\n(Dysmetria reach)", "Validated Ext.\n(High J_norm, overshoot)", "Validated Ext.\n(Scanning speech)", "Seated/Guarded\n(False-FOG filter)", "Adjunct\n(Cog / Sleep / PPG)"],
    ]

    tier_colors = {
        0: "#0B245B",  # Primary / Established
        1: "#1678B5",  # Validated Extension
        2: "#D97706",  # Seated-Only / Guarded
        3: "#6D559C",  # Adjunct / Non-Motor
        4: "#B91C1C",  # Not Indicated / Contraindicated Standing
    }
    tier_text_colors = {0: "white", 1: "white", 2: "white", 3: "white", 4: "white"}

    fig, ax = plt.subplots(figsize=(15.0, 8.2), dpi=300)
    n_rows, n_cols = tier_grid.shape
    for r in range(n_rows):
        for c in range(n_cols):
            t = tier_grid[r, c]
            rect = plt.Rectangle((c, n_rows - 1 - r), 1, 1,
                                 facecolor=tier_colors[t], edgecolor="white", linewidth=2.2)
            ax.add_patch(rect)
            ax.text(
                c + 0.5, n_rows - 1 - r + 0.5, notes[r][c],
                ha="center", va="center", fontsize=8.4, fontweight="bold",
                color=tier_text_colors[t]
            )

    ax.set_xlim(0, n_cols)
    ax.set_ylim(0, n_rows)
    ax.set_xticks(np.arange(n_cols) + 0.5)
    ax.set_xticklabels(modules, fontsize=9.2, fontweight="bold", color="#0F172A")
    ax.set_yticks(np.arange(n_rows) + 0.5)
    ax.set_yticklabels(list(reversed(conditions)), fontsize=9.4, fontweight="bold", color="#0F172A")
    ax.set_title("NEUROSYNC Cross-Condition Applicability & Biomarker Safety Matrix (5 Cohorts x 6 Modules)",
                 fontsize=13.0, fontweight="bold", color="#0F172A", pad=14)

    legend_handles = [
        Patch(facecolor="#0B245B", edgecolor="white", label="Primary / Established"),
        Patch(facecolor="#1678B5", edgecolor="white", label="Validated Extension"),
        Patch(facecolor="#D97706", edgecolor="white", label="Seated-Only / Guarded"),
        Patch(facecolor="#6D559C", edgecolor="white", label="Adjunct / Non-Motor"),
        Patch(facecolor="#B91C1C", edgecolor="white", label="Not Indicated / Contraindicated Standing"),
    ]
    ax.legend(handles=legend_handles, loc="upper center", bbox_to_anchor=(0.5, -0.10),
              ncol=3, frameon=True, facecolor="white", edgecolor="#CBD5E1", fontsize=8.6)

    plt.tight_layout(rect=[0.0, 0.08, 1.0, 0.98])
    fig.text(
        0.5, 0.011,
        "Sources: Ghai et al. (2018, PMID: 29323122); NetMD ET (2018, PMID: 29481820); Sun et al. Stroke (2024, PMID: 40039724); "
        "Calvo & Ferrara Ataxia/OT (2021, PMID: 34809610); Goldman et al. MDS Consensus (2024, PMID: 38277303).",
        ha="center", fontsize=7.4, color="#475569"
    )
    plt.savefig(os.path.join(OUT_DIR, "fig11_cross_condition_biomarker_heatmap.png"), dpi=300)
    plt.close(fig)


def fig12_nyquist_and_tremor_psd():
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(14.6, 5.8), dpi=300)
    fig.suptitle("Proof Set 3: 165 Hz vs. 60 Hz Nyquist Aliasing & Welch Tremor PSD Discrimination",
                 fontsize=13.0, fontweight="bold", color="#0F172A", y=0.97)

    # Panel A: Analytical multi-harmonic tremor + 34 Hz micro-jerk sampled at 60 Hz vs 165 Hz
    T = 4.0
    t_165 = np.arange(0, T, 1.0 / 165.0)
    t_60 = np.arange(0, T, 1.0 / 60.0)

    def sig_fn(t):
        return (1.0 * np.sin(2 * np.pi * 5.5 * t) +
                0.45 * np.sin(2 * np.pi * 11.0 * t) +
                0.25 * np.sin(2 * np.pi * 16.5 * t) +
                0.40 * np.sin(2 * np.pi * 34.0 * t))

    x_165 = sig_fn(t_165)
    x_60 = sig_fn(t_60)

    f_165, p_165 = signal.periodogram(x_165, fs=165.0, window="hann", scaling="spectrum")
    f_60, p_60 = signal.periodogram(x_60, fs=60.0, window="hann", scaling="spectrum")

    ax1.plot(f_165, 10 * np.log10(p_165 + 1e-12), color="#1D6FA5", lw=1.8, label="165 Hz Digitizer (f_N = 82.5 Hz)")
    ax1.plot(f_60, 10 * np.log10(p_60 + 1e-12), color="#DC2626", lw=1.6, linestyle="--", label="60 Hz Digitizer (f_N = 30.0 Hz)")
    ax1.axvline(30.0, color="#DC2626", linestyle=":", lw=1.2)
    ax1.axvline(82.5, color="#1D6FA5", linestyle=":", lw=1.2)
    ax1.annotate("34 Hz micro-jerk\naliases to 26 Hz!", xy=(26.0, -7.5), xytext=(15.5, 4.0),
                 fontsize=8.2, fontweight="bold", color="#B91C1C",
                 bbox=dict(boxstyle="round,pad=0.2", facecolor="#FEE2E2", edgecolor="#DC2626"),
                 arrowprops=dict(arrowstyle="->", color="#B91C1C", lw=1.2))
    ax1.annotate("True 34 Hz component\npreserved at 165 Hz", xy=(34.0, -7.5), xytext=(41.0, 1.5),
                 fontsize=8.2, fontweight="bold", color="#0F4C81",
                 bbox=dict(boxstyle="round,pad=0.2", facecolor="#DBEAFE", edgecolor="#1D6FA5"),
                 arrowprops=dict(arrowstyle="->", color="#1D6FA5", lw=1.2))
    ax1.annotate("60 Hz Nyquist\n(30.0 Hz)", xy=(30.2, -32.5), xytext=(37.5, -32.5),
                 fontsize=7.8, color="#DC2626", fontweight="bold", ha="left", va="center",
                 bbox=dict(boxstyle="round,pad=0.18", facecolor="white", edgecolor="#FCA5A5", alpha=0.92),
                 arrowprops=dict(arrowstyle="->", color="#DC2626", lw=1.0))
    ax1.text(72.0, -33, "165 Hz Nyquist\n(82.5 Hz)", fontsize=7.8, color="#1D6FA5", fontweight="bold", ha="right")

    ax1.set_xlim(0, 82.5)
    ax1.set_ylim(-38, 10)
    ax1.set_xlabel("Frequency (Hz)", fontsize=9.8, fontweight="bold")
    ax1.set_ylabel("Spectral Power (dB rel. units)", fontsize=9.8, fontweight="bold")
    ax1.set_title("A. Nyquist Foldback (60 Hz) vs. Clean Capture (165 Hz)", fontsize=10.6, fontweight="bold")
    ax1.legend(loc="upper right", fontsize=8.0)
    ax1.grid(True, alpha=0.35)

    # Panel B: Welch PSD (2s Hann, df=0.5 Hz) PD vs ET vs 0.5s smeared window
    rng = np.random.default_rng(42)
    fs = 165.0
    t = np.arange(0, 12.0, 1.0 / fs)
    noise = 0.35 * rng.standard_normal(len(t))
    pd_sig = 1.15 * np.sin(2 * np.pi * 5.2 * t) + 0.35 * np.sin(2 * np.pi * 10.4 * t) + noise
    et_sig = 1.05 * np.sin(2 * np.pi * 8.0 * t) + 0.25 * np.sin(2 * np.pi * 16.0 * t) + noise

    f_pd, P_pd = signal.welch(pd_sig, fs=fs, window="hann", nperseg=330, noverlap=165)
    f_et, P_et = signal.welch(et_sig, fs=fs, window="hann", nperseg=330, noverlap=165)
    f_sm, P_sm = signal.welch(pd_sig, fs=fs, window="hann", nperseg=82, noverlap=41)

    ax2.plot(f_pd, 10 * np.log10(P_pd + 1e-12), color="#2563EB", lw=2.0, label="PD 5.2 Hz (2.0s Hann, df=0.5 Hz)")
    ax2.plot(f_et, 10 * np.log10(P_et + 1e-12), color="#059669", lw=2.0, label="ET 8.0 Hz (2.0s Hann, df=0.5 Hz)")
    ax2.plot(f_sm, 10 * np.log10(P_sm + 1e-12), color="#F59E0B", lw=1.6, linestyle="--", label="PD 5.2 Hz (0.5s Hann, df=2.0 Hz smeared)")

    ax2.axvspan(4.0, 6.0, color="#DBEAFE", alpha=0.45, label="PD Rest Band (4-6 Hz)")
    ax2.axvspan(6.0, 10.0, color="#D1FAE5", alpha=0.35, label="ET Action Peak Band (6-10 Hz)")
    ax2.set_xlim(1.5, 20.0)
    ax2.set_ylim(-32, 6)
    ax2.set_xlabel("Frequency (Hz)", fontsize=9.8, fontweight="bold")
    ax2.set_ylabel("Welch PSD (dB/Hz rel.)", fontsize=9.8, fontweight="bold")
    ax2.set_title("B. Welch PSD Resolution (2.0s vs. 0.5s Window) & PD vs. ET", fontsize=10.6, fontweight="bold")
    ax2.legend(loc="upper right", fontsize=7.6)
    ax2.grid(True, alpha=0.35)

    plt.tight_layout(rect=[0.0, 0.04, 1.0, 0.92])
    fig.text(
        0.5, 0.011,
        "Sources: Analytical Nyquist-Shannon & Welch PSD derivation (fs = 165 Hz vs 60 Hz, N_seg = 330); "
        "Zhu et al. (2025, PMID: 40658696); NetMD ET (2018, PMID: 29481820).",
        ha="center", fontsize=7.4, color="#475569"
    )
    plt.savefig(os.path.join(OUT_DIR, "fig12_nyquist_sampling_and_tremor_psd_proof.png"), dpi=300)
    plt.close(fig)


def fig13_wsola_and_freeze_index():
    fig, (ax1, ax2, ax3) = plt.subplots(1, 3, figsize=(15.4, 5.4), dpi=300)
    fig.suptitle("Proof Sets 1 & 5: WSOLA Hann COLA Property, Cross-Correlation & Moore Freeze Index",
                 fontsize=12.8, fontweight="bold", color="#0F172A", y=0.97)

    # Panel A: Periodic Hann 50% COLA identity
    L = 1920  # 40 ms @ 48 kHz
    H = L // 2
    w = signal.windows.hann(L, sym=False)
    n_total = 3 * L
    total = np.zeros(n_total)
    t_ms = np.arange(n_total) / 48.0
    for k in range(5):
        start = k * H
        if start + L <= n_total:
            seg = np.zeros(n_total)
            seg[start:start + L] = w
            total += seg
            ax1.plot(t_ms, seg, color="#64748B", lw=1.0, alpha=0.65, label="Shifted Hann w_k[n]" if k == 0 else None)

    ax1.plot(t_ms, total, color="#2563EB", lw=2.2, label="Sum (COLA = 1.000 in overlap)")
    ax1.set_xlim(0, 120)
    ax1.set_ylim(-0.05, 1.18)
    ax1.set_xlabel("Time at 48 kHz (ms)", fontsize=9.2, fontweight="bold")
    ax1.set_ylabel("Window Amplitude", fontsize=9.2, fontweight="bold")
    ax1.set_title("A. WSOLA 50% Hann COLA Identity", fontsize=10.2, fontweight="bold")
    ax1.legend(loc="lower right", fontsize=7.6)
    ax1.grid(True, alpha=0.35)

    # Panel B: Normalized cross-correlation search over tolerance [-Delta_max, +Delta_max]
    lags_ms = np.linspace(-10.0, 10.0, 241)
    # Synthetic periodic audio frame (125 Hz fundamental + harmonics) shifted by +2.5 ms optimal alignment
    rho = np.cos(2 * np.pi * 0.125 * (lags_ms - 2.5)) * np.exp(-0.015 * (lags_ms - 2.5) ** 2)
    idx_star = np.argmax(rho)
    ax2.plot(lags_ms, rho, color="#7C3AED", lw=2.0, label="Normalized Cross-Corr C(Delta)")
    ax2.scatter([lags_ms[idx_star]], [rho[idx_star]], color="#DC2626", s=70, zorder=5, label=f"Optimal Delta* = +{lags_ms[idx_star]:.1f} ms")
    ax2.axvline(0.0, color="#64748B", linestyle=":", lw=1.0, label="Nominal Hop (Delta = 0)")
    ax2.set_xlim(-10.2, 10.2)
    ax2.set_ylim(-1.1, 1.2)
    ax2.set_xlabel("Search Offset Delta (ms)", fontsize=9.2, fontweight="bold")
    ax2.set_ylabel("Normalized Cross-Correlation", fontsize=9.2, fontweight="bold")
    ax2.set_title("B. WSOLA Phase Alignment Search", fontsize=10.2, fontweight="bold")
    ax2.legend(loc="upper left", fontsize=7.6)
    ax2.grid(True, alpha=0.35)

    # Panel C: Moore Freeze Index separation (PD FOG vs Ataxia Irregular Gait vs Normal Walk)
    rng = np.random.default_rng(7)
    fs = 200.0
    t = np.arange(0, 2.5, 1.0 / fs)
    # Normal walk: strong 1.8 Hz locomotor peak
    a_norm = 0.38 * np.sin(2 * np.pi * 1.8 * t) + 0.06 * np.sin(2 * np.pi * 4.5 * t) + 0.03 * rng.standard_normal(len(t))
    # Cerebellar Ataxia irregular cadence: broad 1.1-2.4 Hz + 3.5 Hz wobble, but preserved locomotor power!
    a_atax = 0.28 * np.sin(2 * np.pi * 1.4 * t) + 0.16 * np.sin(2 * np.pi * 2.3 * t) + 0.25 * np.sin(2 * np.pi * 4.2 * t) + 0.05 * rng.standard_normal(len(t))
    # PD FOG trembling-in-place: collapsed 0.5-3 Hz + dominant 5.2 Hz trembling
    a_fog = 0.08 * np.sin(2 * np.pi * 1.5 * t) + 0.34 * np.sin(2 * np.pi * 5.2 * t) + 0.04 * rng.standard_normal(len(t))

    regimes = [("Normal Walk", a_norm, "#059669"), ("Ataxia Irregular", a_atax, "#D97706"), ("PD FOG Episode", a_fog, "#DC2626")]
    fi_vals, pwalk_vals, cols_c, names_c = [], [], [], []
    for name, sig_a, col in regimes:
        f_w, p_w = signal.welch(sig_a, fs=fs, window="hann", nperseg=500, noverlap=0)
        p_loc = np.trapezoid(p_w[(f_w >= 0.5) & (f_w <= 3.0)], f_w[(f_w >= 0.5) & (f_w <= 3.0)])
        p_frz = np.trapezoid(p_w[(f_w >= 3.0) & (f_w <= 8.0)], f_w[(f_w >= 3.0) & (f_w <= 8.0)])
        fi_vals.append(p_frz / p_loc)
        pwalk_vals.append(p_loc)
        cols_c.append(col)
        names_c.append(name)

    x_c = np.arange(len(names_c))
    bars_c = ax3.bar(x_c, fi_vals, color=cols_c, width=0.50, edgecolor="#1E293B")
    ax3.axhline(2.5, color="#DC2626", linestyle="--", lw=1.2, label="FI Threshold tau_FI = 2.5")
    ax3.set_xticks(x_c)
    ax3.set_xticklabels(names_c, fontsize=8.4, fontweight="bold")
    ax3.set_ylabel("Moore Freeze Index FI = P(3-8)/P(0.5-3)", fontsize=9.0, fontweight="bold")
    ax3.set_title("C. FOG vs. Ataxia Locomotor Gate", fontsize=10.2, fontweight="bold")
    ax3.set_ylim(0, max(fi_vals) * 1.28)
    ax3.legend(loc="upper left", fontsize=7.6)
    ax3.grid(axis="y", alpha=0.35)
    for b, fi, pw in zip(bars_c, fi_vals, pwalk_vals):
        y_text = fi + 0.35 if fi > 3.0 else 3.1
        if fi <= 3.0:
            ax3.annotate(
                f"FI={fi:.2f}\nP_walk={pw:.3f}",
                xy=(b.get_x() + b.get_width() / 2, fi + 0.05),
                xytext=(b.get_x() + b.get_width() / 2, y_text),
                ha="center", va="bottom", fontsize=7.5, fontweight="bold", color="#0F172A",
                bbox=dict(boxstyle="round,pad=0.18", facecolor="white", edgecolor="#CBD5E1"),
                arrowprops=dict(arrowstyle="->", color="#475569", lw=0.8),
            )
        else:
            ax3.text(b.get_x() + b.get_width() / 2, y_text, f"FI={fi:.2f}\nP_walk={pw:.3f}",
                     ha="center", va="bottom", fontsize=7.6, fontweight="bold", color="#0F172A")

    plt.tight_layout(rect=[0.0, 0.045, 1.0, 0.92])
    fig.text(
        0.5, 0.011,
        "Sources: Verhelst & Roelands (1993, DOI: 10.1109/ICASSP.1993.319366); Moore et al. (2008, PMID: 17928063); "
        "Capecci et al. (2016, PMID: 27567449); Cockx et al. (2023, PMID: 37106388).",
        ha="center", fontsize=7.4, color="#475569"
    )
    plt.savefig(os.path.join(OUT_DIR, "fig13_wsola_and_freeze_index_dsp_proof.png"), dpi=300)
    plt.close(fig)


def fig14_roofline_and_ram_budget():
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(15.0, 6.2), dpi=300, gridspec_kw={"width_ratios": [1.05, 1.25]})
    fig.suptitle("Proof Set 6: SM8975 LPDDR5X Decode Roofline & 12/16 GB Android 17 RAM Budget",
                 fontsize=13.0, fontweight="bold", color="#0F172A", y=0.97)

    # Panel A: LPDDR5X 84.8 GB/s Roofline
    bw_gbs = 84.8
    b_active = np.linspace(0.45, 3.2, 200)
    for eta, col, ls in [(0.85, "#059669", "-"), (0.75, "#2563EB", "--"), (0.60, "#64748B", ":")]:
        toks = (bw_gbs * eta) / b_active
        ax1.plot(b_active, toks, color=col, linestyle=ls, lw=1.8, label=f"Roofline eta={int(eta*100)}% (84.8 GB/s)")

    # Reference & estimated points (name, active_GB, toks, color, dx, dy)
    pts = [
        ("Llama-3.2-1B\n(SD8E w4 ref: 35+)", 0.75, 36.0, "#0EA5E9", 10, -24),
        ("Gemma-4-E2B-it\n(S26U GPU ref: 52.1)", 1.29, 52.1, "#1D4ED8", 12, 8),
        ("Llama-3.2-3B\n(iQOO 16 Est: ~22)", 1.80, 22.0, "#F59E0B", 10, -18),
        ("Qwen3-4B\n(iQOO 16 Est: ~19)", 2.40, 19.0, "#EA580C", -18, 16),
    ]
    for label, bx, ty, col, dx, dy in pts:
        ax1.scatter(bx, ty, s=90, color=col, edgecolors="#0F172A", zorder=5)
        ax1.annotate(label, xy=(bx, ty), xytext=(dx, dy), textcoords="offset points",
                     fontsize=7.6, fontweight="bold", color="#0F172A",
                     bbox=dict(boxstyle="round,pad=0.18", facecolor="white", edgecolor="#CBD5E1", alpha=0.92),
                     arrowprops=dict(arrowstyle="-", color="#475569", lw=0.8))

    ax1.set_xlim(0.4, 3.2)
    ax1.set_ylim(0, 155)
    ax1.set_xlabel("Active Quantized Bytes Fetched per Decode Step (GB)", fontsize=9.4, fontweight="bold")
    ax1.set_ylabel("Memory-Bound Decode Ceiling (tok/s)", fontsize=9.4, fontweight="bold")
    ax1.set_title("A. LPDDR5X (84.8 GB/s) Autoregressive Decode Roofline", fontsize=10.5, fontweight="bold")
    ax1.legend(loc="upper right", fontsize=7.8)
    ax1.grid(True, alpha=0.35)

    # Panel B: 12 GB vs 16 GB Per-App REASON_MEMORY_LIMITER vs System-Wide Physical RAM
    modes = [
        "Mod 4 / 5A:\nCV + 1-Lang ASR",
        "Mod 2 Rehab:\nGPU VLM + NPU + RAG",
        "Mod 2 Worst-Case:\nCPU VLM + 640MB Depth",
    ]
    # All values in GB; Gemma-4-E2B-it ~2.58 GB mmap is file-backed page cache (NOT double-counted!)
    sys_os = np.array([3.10, 3.10, 3.10])       # System-wide OS + OriginOS 7 + Camera/DSP HAL
    app_base = np.array([0.36, 0.36, 0.36])     # App shell + SQLCipher + CameraX AHardwareBuffer ring (140 MB)
    cv_npu = np.array([0.075, 0.220, 0.685])    # Mod 4/5A: MediaPipe (75MB); Mod 2: YOLO26n (40MB) + Depth (180MB typ / 640MB peak)
    asr_rag = np.array([0.412, 0.241, 0.272])   # Mod 4/5A: 1-lang IndicConformer (300) + Piper (110) + Silero (2); Mod 2: EmbeddingGemma-300M (241/272 MB)
    vlm_active = np.array([0.00, 0.676, 1.733]) # Gemma-4-E2B-it active working set ONLY (676 MB GPU / 1,733 MB CPU)

    x = np.arange(len(modes))
    w = 0.48
    b1 = ax2.bar(x, sys_os, w, label="System-Wide OS / OriginOS 7 / HAL (~3.1 GB)", color="#94A3B8", edgecolor="#1E293B")
    b2 = ax2.bar(x, app_base, w, bottom=sys_os, label="Per-App Base + SQLCipher + CameraX (0.36 GB)", color="#0284C7", edgecolor="#1E293B")
    b3 = ax2.bar(x, cv_npu, w, bottom=sys_os + app_base, label="CV/NPU: MediaPipe or YOLO26n + Depth", color="#10B981", edgecolor="#1E293B")
    b4 = ax2.bar(x, asr_rag, w, bottom=sys_os + app_base + cv_npu, label="1-Lang ASR/TTS or EmbeddingGemma-300M RAG", color="#8B5CF6", edgecolor="#1E293B")
    b5 = ax2.bar(x, vlm_active, w, bottom=sys_os + app_base + cv_npu + asr_rag, label="Gemma-4-E2B-it Active Working Set (No mmap 2x-count)", color="#F59E0B", edgecolor="#1E293B")

    totals = sys_os + app_base + cv_npu + asr_rag + vlm_active
    app_totals = app_base + cv_npu + asr_rag + vlm_active
    for idx, (tot, app_t) in enumerate(zip(totals, app_totals)):
        ax2.text(idx, tot + 0.18, f"Sys: {tot:.2f} GB\n(App: {app_t:.2f} GB)",
                 ha="center", va="bottom", fontsize=7.8, fontweight="bold", color="#0F172A")

    ax2.axhline(7.6, color="#DC2626", linestyle="--", lw=1.2, label="12 GB SKU Safe Cap (OS 3.1 + App ~4.5 GB cgroup)")
    ax2.axhline(12.0, color="#7F1D1D", linestyle=":", lw=1.2, label="12 GB Total Physical DRAM (16 GB SKU = 16.0 GB)")

    ax2.set_xticks(x)
    ax2.set_xticklabels(modes, fontsize=8.4, fontweight="bold")
    ax2.set_ylim(0, 13.5)
    ax2.set_ylabel("Physical RAM Occupancy (GB)", fontsize=9.4, fontweight="bold")
    ax2.set_title("B. Per-App REASON_MEMORY_LIMITER vs. System RAM", fontsize=10.5, fontweight="bold")
    ax2.legend(loc="upper left", fontsize=7.0, ncol=1, framealpha=0.95)
    ax2.grid(axis="y", alpha=0.35)

    plt.tight_layout(rect=[0.0, 0.045, 1.0, 0.92])
    fig.text(
        0.5, 0.011,
        "Sources: Qualcomm SM8975 LPDDR5X (84.8 GB/s); Android 17 REASON_MEMORY_LIMITER (developer.android.com); "
        "LiteRT-LM S26U Gemma-4-E2B-it (676 MB GPU / 1,733 MB CPU; 2.58 GB file mmap excluded); EmbeddingGemma-300M (206-272 MB RSS, arXiv:2509.20354).",
        ha="center", fontsize=7.1, color="#475569"
    )
    plt.savefig(os.path.join(OUT_DIR, "fig14_memory_bandwidth_roofline_and_ram_budget.png"), dpi=300)
    plt.close(fig)


def fig15_spl_distance_and_ppg_filter():
    fig, (ax1, ax2, ax3) = plt.subplots(1, 3, figsize=(15.4, 5.4), dpi=300)
    fig.suptitle("Proof Sets 4 & 6: Acoustic SPL Distance Sensitivity (d0=30 cm) & Contact PPG Butterworth Filter",
                 fontsize=12.6, fontweight="bold", color="#0F172A", y=0.97)

    d = np.linspace(15.0, 55.0, 300)
    d0 = 30.0
    p_ratio = d0 / d
    delta_db = 20.0 * np.log10(d0 / d)

    # Panel A: Linear RMS pressure ratio (CV < 8% tolerance around d0 = 30 cm)
    ax1.plot(d, p_ratio * 100.0, color="#2563EB", lw=2.2, label="Linear RMS Pressure (% of 30 cm ref)")
    ax1.axhspan(92.0, 108.0, color="#D1FAE5", alpha=0.65, label="+/-8% Linear RMS Zone")
    ax1.axvspan(30.0 / 1.08, 30.0 / 0.92, color="#FEF3C7", alpha=0.55, label="Distance Tol. [27.8, 32.6] cm")
    ax1.axvline(30.0, color="#0F172A", linestyle="--", lw=1.0)
    ax1.scatter([30.0], [100.0], color="#DC2626", s=55, zorder=5)
    ax1.set_xlim(15, 55)
    ax1.set_ylim(50, 210)
    ax1.set_xlabel("Mouth-to-Microphone Distance d (cm)", fontsize=9.2, fontweight="bold")
    ax1.set_ylabel("Relative RMS Pressure (%)", fontsize=9.2, fontweight="bold")
    ax1.set_title("A. Linear RMS Pressure Tolerance (CV < 8%)", fontsize=10.1, fontweight="bold")
    ax1.legend(loc="upper right", fontsize=7.4)
    ax1.grid(True, alpha=0.35)

    # Panel B: Logarithmic dBFS SPL shift
    # Suppose baseline speech is -20 dBFS at 30 cm; |delta_dB| <= 1.6 dB keeps dBFS CV < 8% around -20 dBFS
    ax2.plot(d, -20.0 + delta_db, color="#7C3AED", lw=2.2, label="SPL_dBFS (Ref = -20 dBFS @ 30 cm)")
    ax2.axhspan(-21.6, -18.4, color="#EDE9FE", alpha=0.65, label="+/-1.6 dB (+/-8% of |-20 dBFS|)")
    ax2.axvline(30.0, color="#0F172A", linestyle="--", lw=1.0)
    ax2.scatter([30.0], [-20.0], color="#DC2626", s=55, zorder=5)
    ax2.set_xlim(15, 55)
    ax2.set_ylim(-27, -12)
    ax2.set_xlabel("Mouth-to-Microphone Distance d (cm)", fontsize=9.2, fontweight="bold")
    ax2.set_ylabel("Calibrated Level (dBFS)", fontsize=9.2, fontweight="bold")
    ax2.set_title("B. Logarithmic dBFS SPL vs. Distance", fontsize=10.1, fontweight="bold")
    ax2.legend(loc="upper right", fontsize=7.4)
    ax2.grid(True, alpha=0.35)

    # Panel C: 4th-order Butterworth (0.5-4.0 Hz) Contact PPG Bandpass (zero-phase sosfiltfilt = 8th-order effective)
    fs_ppg = 60.0
    sos = signal.butter(4, [0.5, 4.0], btype="bandpass", fs=fs_ppg, output="sos")
    w_hz, h = signal.sosfreqz(sos, worN=2048, fs=fs_ppg)
    mag_single = 20.0 * np.log10(np.maximum(np.abs(h), 1e-8))
    mag_filtfilt = 2.0 * mag_single  # zero-phase forward-backward cascade

    ax3.plot(w_hz, mag_single, color="#94A3B8", lw=1.5, linestyle="--", label="Single-Pass 4th-Order Butter.")
    ax3.plot(w_hz, mag_filtfilt, color="#059669", lw=2.2, label="Zero-Phase sosfiltfilt (Eff. 8th-Ord)")
    ax3.axvspan(0.5, 4.0, color="#D1FAE5", alpha=0.55, label="Cardiac Band (30-240 BPM)")
    ax3.axhline(-3.0, color="#DC2626", linestyle=":", lw=1.0, label="-3 dB Cutoff")
    ax3.set_xlim(0, 12.0)
    ax3.set_ylim(-65, 4)
    ax3.set_xlabel("Frequency (Hz)", fontsize=9.2, fontweight="bold")
    ax3.set_ylabel("Magnitude Response (dB)", fontsize=9.2, fontweight="bold")
    ax3.set_title("C. Contact PPG Bandpass (0.5-4.0 Hz)", fontsize=10.1, fontweight="bold")
    ax3.legend(loc="upper right", fontsize=7.2)
    ax3.grid(True, alpha=0.35)

    plt.tight_layout(rect=[0.0, 0.045, 1.0, 0.92])
    fig.text(
        0.5, 0.011,
        "Sources: Inverse-square acoustic derivation (d0 = 30 cm, Ramig et al. 2018 LSVT LOUD PMID: 30264896); "
        "4th-order zero-phase Butterworth PPG derivation (Yan et al. 2017 PMID: 28288955; Comfort et al. 2026 DOI: 10.1007/s00406-026-02239-5).",
        ha="center", fontsize=7.2, color="#475569"
    )
    plt.savefig(os.path.join(OUT_DIR, "fig15_acoustic_spl_distance_and_ppg_filter_proof.png"), dpi=300)
    plt.close(fig)


if __name__ == "__main__":
    fig11_cross_condition_heatmap()
    fig12_nyquist_and_tremor_psd()
    fig13_wsola_and_freeze_index()
    fig14_roofline_and_ram_budget()
    fig15_spl_distance_and_ppg_filter()
    print("Generated fig11 through fig15 successfully.")
