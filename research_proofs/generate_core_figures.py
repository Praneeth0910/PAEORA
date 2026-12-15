import os
import numpy as np
import matplotlib.pyplot as plt
from matplotlib.lines import Line2D
from matplotlib.patches import Patch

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


def fig1_clinical_effect_sizes():
    # Ordered bottom-to-top to match canonical visual order
    labels = [
        "Sleep Actigraphy: Turn Velocity\n(Mijnsbergen 2026, 70 Studies, SMD)",
        "Sleep Actigraphy: Sleep Efficiency\n(Mijnsbergen 2026, 70 Studies, SMD)",
        "Sleep Actigraphy: WASO Wakefulness\n(Mijnsbergen 2026, 70 Studies, SMD)",
        "Sleep Actigraphy: Activity Counts\n(Mijnsbergen 2026, 70 Studies, SMD)",
        "Cognitive Training: Executive Function\n(Leung 2015, Meta-Analysis)",
        "Cognitive Training: Processing Speed\n(Leung 2015, Meta-Analysis)",
        "Cognitive Training: Working Memory\n(Leung 2015, Meta-Analysis)",
        "DopApp + L-DOPA: MDS-UPDRS Part II\n(Catalogna 2026, N=42, ADL)",
        "DopApp + L-DOPA: BDI-II Depression\n(Catalogna 2026, N=42)",
        "DopApp + L-DOPA: MDS-UPDRS Part III\n(Catalogna 2026, N=42, Motor)",
        "DopApp + L-DOPA: MDS-UPDRS Total\n(Catalogna 2026, N=42, 3-wk RCT)",
        "RAS Digital Music vs Active Control\n(Porciuncula 2025, N=41, 6-wk Walk)",
    ]
    vals = [-1.19, -0.76, 0.91, 1.08, 0.30, 0.31, 0.74, 0.68, 0.76, 1.16, 1.22, 1.20]
    colors = [
        "#DC2626", "#DC2626", "#EA7356", "#EA7356",
        "#6D559C", "#6D559C", "#6D559C",
        "#38A39D", "#38A39D", "#38A39D", "#38A39D",
        "#256FB4",
    ]

    fig, ax = plt.subplots(figsize=(13.6, 8.2), dpi=300)
    y = np.arange(len(labels))
    bars = ax.barh(y, vals, color=colors, height=0.64, edgecolor="#1E293B", linewidth=0.6)

    ax.axvline(0.0, color="#0F172A", linewidth=1.1)
    ax.set_yticks(y)
    ax.set_yticklabels(labels, fontsize=8.8, color="#1E293B")
    ax.set_xlim(-1.55, 1.55)
    ax.set_xlabel("Published Effect Size (Cohen's d / Hedges' g / SMD)", fontsize=10, fontweight="bold", color="#0F172A")
    ax.set_title(
        "NEUROSYNC Evidence Base: Published Clinical & Digital Effect Sizes (Verified Data)",
        fontsize=12.5, fontweight="bold", color="#0F172A", pad=12
    )
    ax.grid(axis="x", linestyle="--", alpha=0.45)

    for bar, v in zip(bars, vals):
        if v >= 0:
            ax.text(v + 0.03, bar.get_y() + bar.get_height() / 2, f"+{v:.2f}",
                    va="center", ha="left", fontsize=8.8, fontweight="bold", color="#0F172A")
        else:
            ax.text(v - 0.03, bar.get_y() + bar.get_height() / 2, f"{v:.2f}",
                    va="center", ha="right", fontsize=8.8, fontweight="bold", color="#0F172A")

    # Place legend in lower-right positive quadrant (completely clear of all bars and labels)
    legend_handles = [
        Patch(facecolor="#256FB4", edgecolor="#1E293B", label="Module 1: Music RAS RCT (Cohen's d)"),
        Patch(facecolor="#38A39D", edgecolor="#1E293B", label="Cross-Cutting Digital Rehab RCT (Cohen's d)"),
        Patch(facecolor="#6D559C", edgecolor="#1E293B", label="Module 6: Cognitive Training Meta-Analysis (Hedges' g)"),
        Patch(facecolor="#EA7356", edgecolor="#1E293B", label="Module 6: Nocturnal Sleep Elevation (SMD > 0)"),
        Patch(facecolor="#DC2626", edgecolor="#1E293B", label="Module 6: Nocturnal Sleep Deficit (SMD < 0)"),
    ]
    ax.legend(handles=legend_handles, loc="lower right", frameon=True, facecolor="white",
              edgecolor="#CBD5E1", fontsize=8.3, framealpha=0.96)

    plt.tight_layout(rect=[0.0, 0.04, 1.0, 0.98])
    fig.text(
        0.5, 0.012,
        "Sources: Porciuncula et al. (2025, PMID: 40301366); Catalogna et al. (2026, DOI: 10.1093/braincomms/fcag148, PMID: 42169775); "
        "Leung et al. (2015, PMID: 26519540); Mijnsbergen et al. (2026, PMID: 42425997).",
        ha="center", fontsize=7.6, color="#475569"
    )
    plt.savefig(os.path.join(OUT_DIR, "fig1_clinical_effect_sizes_forest.png"), dpi=300)
    plt.close(fig)


def fig2_diagnostic_accuracy():
    labels = [
        "Orthostatic Tremor Specificity vs sEMG\n(Calvo 2021, N=59, Accelerometry)",
        "Stroke Gait vs Vicon (R^2 x100)\n(Sun 2024, N=19, Smartphone)",
        "Rear-Cam Contact PPG vs ECG (r x100)\n(Yan 2017, N=40, Resting HR)",
        "Contactless CV Rigidity (UE ICC x100)\n(Zhu 2023, N=135, Indirect Proxy)",
        "Contactless CV Rigidity (Neck ICC x100)\n(Zhu 2023, N=135, Indirect Proxy)",
        "FOG Enhanced Cadence Specificity\n(Capecci 2016, IMU)",
        "FOG Enhanced Cadence Sensitivity\n(Capecci 2016, IMU)",
        "Micrographia CNN: Early vs Mid-Adv PD\n(Asci 2025, N=57, Accuracy)",
        "Touchscreen Spiral+Wave 1D-CNN+BiGRU\n(Zhu 2025, N=58, Accuracy)",
        "Micrographia CNN: PD vs HC\n(Asci 2025, N=82, Accuracy)",
    ]
    vals = [100.0, 99.0, 99.7, 66.0, 70.0, 95.0, 87.6, 77.0, 91.2, 91.0]
    colors = [
        "#5484A4", "#5484A4",
        "#6E4F96",
        "#EA7356", "#EA7356",
        "#256FB4", "#256FB4",
        "#38A39D", "#38A39D", "#38A39D",
    ]

    fig, ax = plt.subplots(figsize=(13.6, 8.4), dpi=300)
    y = np.arange(len(labels))
    bars = ax.barh(y, vals, color=colors, height=0.64, edgecolor="#1E293B", linewidth=0.6)
    ax.set_yticks(y)
    ax.set_yticklabels(labels, fontsize=8.8, color="#1E293B")
    ax.set_xlim(0, 112)
    ax.set_xlabel("Published Performance Metric (% / Scaled x100)", fontsize=10, fontweight="bold", color="#0F172A")
    ax.set_title("Published Smartphone & Digital Motor/Biosensing Validation Benchmarks",
                 fontsize=12.8, fontweight="bold", color="#0F172A", pad=12)
    ax.grid(axis="x", linestyle="--", alpha=0.45)

    for bar, v in zip(bars, vals):
        ax.text(v + 1.0, bar.get_y() + bar.get_height() / 2, f"{v:.1f}",
                va="center", ha="left", fontsize=8.8, fontweight="bold", color="#0F172A")

    # Place legend cleanly outside bottom of plot area so it never overlaps Calvo 2021 (100.0)
    legend_handles = [
        Patch(facecolor="#38A39D", edgecolor="#1E293B", label="Module 3: Handwriting / Touchscreen AI"),
        Patch(facecolor="#256FB4", edgecolor="#1E293B", label="Module 5: Smartphone IMU FOG Detection"),
        Patch(facecolor="#EA7356", edgecolor="#1E293B", label="Module 4 Critique: Indirect CV Rigidity (ICC 0.66–0.70)"),
        Patch(facecolor="#6E4F96", edgecolor="#1E293B", label="Optional Feature: Rear-Camera Contact PPG"),
        Patch(facecolor="#5484A4", edgecolor="#1E293B", label="Related Disorders: Stroke Gait & Tremor Differential"),
    ]
    ax.legend(handles=legend_handles, loc="upper center", bbox_to_anchor=(0.48, -0.09),
              ncol=2, frameon=True, facecolor="white", edgecolor="#CBD5E1", fontsize=8.2)

    plt.tight_layout(rect=[0.0, 0.10, 1.0, 0.98])
    fig.text(
        0.5, 0.014,
        "Sources: Asci et al. (2025, PMID: 40622366); Zhu et al. (2025, PMID: 40658696); Capecci et al. (2016, PMID: 27567449);\n"
        "Zhu et al. (2023, PMID: 37341660); Yan et al. (2017, PMID: 28288955); Sun et al. (2024, PMID: 40039724); Calvo & Ferrara (2021, PMID: 34809610).",
        ha="center", fontsize=7.5, color="#475569"
    )
    plt.savefig(os.path.join(OUT_DIR, "fig2_diagnostic_accuracy_comparison.png"), dpi=300)
    plt.close(fig)


def fig3_sensor_heatmap():
    sensors = [
        "Rear/Front Camera (50MP/32MP)",
        "6-Axis IMU (200-500 Hz)",
        "165Hz Touch + History",
        "X+Z Dual-Axis Linear Motor",
        "Multi-Mic Array (16-48 kHz)",
        "Ambient Light & Color Temp",
        "NavIC L1/L5 GNSS",
        "Proximity Sensor",
        "3D Ultrasonic Fingerprint",
        "BLE 6.0 / Health Connect",
        "IR Blaster (ConsumerIr)",
    ]
    modules = [
        "Mod 1:\nMusic RAS",
        "Mod 2:\nEnv Rehab",
        "Mod 3:\nMicrographia",
        "Mod 4:\nMotor & Voice",
        "Mod 5:\nBalance & Gait",
        "Mod 6:\nCog/Sleep/GI",
        "Optional:\nHR / Vault",
    ]
    # 3: Core, 2: Gate/Supp, 1: Optional, 0: -
    grid = np.array([
        [0, 3, 0, 3, 3, 0, 3],
        [3, 2, 2, 1, 3, 0, 0],
        [0, 0, 3, 0, 0, 3, 0],
        [3, 2, 1, 1, 2, 0, 0],
        [1, 2, 0, 3, 0, 3, 0],
        [0, 2, 1, 2, 0, 2, 0],
        [1, 0, 0, 0, 2, 0, 0],
        [2, 2, 0, 0, 2, 0, 0],
        [0, 0, 0, 0, 0, 0, 3],
        [1, 0, 0, 0, 1, 2, 2],
        [0, 1, 0, 0, 1, 0, 0],
    ])

    color_map = {
        0: "#FEFCE8",  # light cream
        1: "#93D2B3",  # soft mint
        2: "#1678B5",  # medium blue
        3: "#0B245B",  # deep navy
    }
    text_map = {0: "-", 1: "Optional", 2: "Gate/Supp", 3: "Core"}
    text_col = {0: "#334155", 1: "#0F172A", 2: "white", 3: "white"}

    fig, ax = plt.subplots(figsize=(13.6, 8.6), dpi=300)
    n_rows, n_cols = grid.shape
    for r in range(n_rows):
        for c in range(n_cols):
            val = grid[r, c]
            rect = plt.Rectangle((c, n_rows - 1 - r), 1, 1, facecolor=color_map[val], edgecolor="#E2E8F0", linewidth=0.6)
            ax.add_patch(rect)
            ax.text(
                c + 0.5, n_rows - 1 - r + 0.5, text_map[val],
                ha="center", va="center", fontsize=8.8,
                fontweight="bold" if val in (2, 3) else "normal",
                color=text_col[val]
            )

    ax.set_xlim(0, n_cols)
    ax.set_ylim(0, n_rows)
    ax.set_xticks(np.arange(n_cols) + 0.5)
    ax.set_xticklabels(modules, fontsize=9.0, fontweight="bold", color="#0F172A")
    ax.set_yticks(np.arange(n_rows) + 0.5)
    ax.set_yticklabels(list(reversed(sensors)), fontsize=9.2, color="#1E293B")
    ax.set_title("iQOO 16 Hardware & Sensor Utilization Matrix Across NEUROSYNC Modules",
                 fontsize=12.8, fontweight="bold", color="#0F172A", pad=12)

    legend_handles = [
        Patch(facecolor="#0B245B", edgecolor="#CBD5E1", label="Core Primary Sensor"),
        Patch(facecolor="#1678B5", edgecolor="#CBD5E1", label="Safety Gate / Support"),
        Patch(facecolor="#93D2B3", edgecolor="#CBD5E1", label="Optional Enhancement"),
        Patch(facecolor="#FEFCE8", edgecolor="#CBD5E1", label="Not Used (-)"),
    ]
    ax.legend(handles=legend_handles, loc="upper center", bbox_to_anchor=(0.5, -0.09),
              ncol=4, frameon=True, facecolor="white", edgecolor="#CBD5E1", fontsize=8.5)

    plt.tight_layout(rect=[0.0, 0.06, 1.0, 0.98])
    fig.text(
        0.5, 0.010,
        "Sources: iQOO 16 Hardware Spec (iqoo.com/my; Barometer TYPE_PRESSURE & UWB omitted; 3D Ultrasonic Fingerprint TEE-locked via Android BiometricPrompt); "
        "Android 17 API 37 SensorManager / CameraX / Health Connect.",
        ha="center", fontsize=7.4, color="#475569"
    )
    plt.savefig(os.path.join(OUT_DIR, "fig3_iqoo16_sensor_module_heatmap.png"), dpi=300)
    plt.close(fig)


def fig4_model_footprint_latency():
    # (name, size_mb, latency_ms, measured_bool, subtitle, dx_pts, dy_pts, ha)
    points = [
        ("YOLO26n (w8a8 NPU)", 3.0, 1.5, False, "[Est (1.88ms ref)]", 8, 4, "left"),
        ("MediaPipe Hands (GPU/NPU)", 8.4, 7.5, False, "[Est (16.7ms ref)]", 8, -4, "left"),
        ("MediaPipe Pose (GPU/NPU)", 9.4, 14.0, False, "[Est (40ms ref)]", 8, 4, "left"),
        ("Depth-Anything-V2-S (NPU)", 28.0, 22.0, False, "[Est (13.1-96.8ms ref)]", -10, 16, "right"),
        ("Piper VITS TTS (CPU, 1s)", 40.0, 90.0, False, "[Est (RTF<0.12)]", 8, 4, "left"),
        ("Moonshine-Base (CPU ONNX)", 75.0, 32.0, False, "[Est (RTF<0.05)]", 10, -16, "left"),
        ("IndicConformer/lang (CPU, 1s)", 160.0, 45.0, False, "[Est (RTF<0.06)]", 10, 6, "left"),
        ("EmbeddingGemma-300M (NPU)", 200.0, 7.8, True, "[Measured (Android)]", 10, -4, "left"),
        ("Gemma-4-E2B-it (GPU TTFT)", 2580.0, 300.0, True, "[Measured (S26U TTFT)]", -12, -16, "right"),
    ]

    fig, ax = plt.subplots(figsize=(13.6, 8.0), dpi=300)
    ax.set_xscale("log")
    ax.set_yscale("log")

    for name, size, lat, is_meas, sub, dx, dy, ha in points:
        col = "#1D6FA5" if is_meas else "#E76F51"
        ax.scatter(size, lat, s=180, color=col, edgecolors="#1E293B", linewidth=1.1, zorder=4)
        ax.annotate(
            f"{name}\n{sub}",
            xy=(size, lat),
            xytext=(dx, dy),
            textcoords="offset points",
            ha=ha, va="center",
            fontsize=8.3, color="#0F172A",
            bbox=dict(boxstyle="round,pad=0.22", facecolor="white", edgecolor="#E2E8F0", alpha=0.90),
            arrowprops=dict(arrowstyle="-", color="#64748B", lw=0.8, shrinkA=0, shrinkB=6),
            zorder=5,
        )

    ax.set_xlim(2.0, 3800)
    ax.set_ylim(1.0, 480)
    ax.set_xlabel("Model Disk / Quantized Weight Size (MB, log scale)", fontsize=10, fontweight="bold", color="#0F172A")
    ax.set_ylabel("Inference / TTFT Latency (ms, log scale)", fontsize=10, fontweight="bold", color="#0F172A")
    ax.set_title("NEUROSYNC On-Device AI Stack: Model Footprint vs. Latency (Measured Ref vs. iQOO 16 Est.)",
                 fontsize=12.4, fontweight="bold", color="#0F172A", pad=12)
    ax.grid(True, which="both", linestyle="--", alpha=0.4)

    legend_handles = [
        Line2D([0], [0], marker="o", color="w", label="Measured Reference Hardware Benchmark",
               markerfacecolor="#1D6FA5", markeredgecolor="#1E293B", markersize=10),
        Line2D([0], [0], marker="o", color="w", label="iQOO 16 (SM8975) [Engineering Estimate]",
               markerfacecolor="#E76F51", markeredgecolor="#1E293B", markersize=10),
    ]
    ax.legend(handles=legend_handles, loc="upper left", frameon=True, facecolor="white",
              edgecolor="#CBD5E1", fontsize=8.8)

    plt.tight_layout(rect=[0.0, 0.04, 1.0, 0.98])
    fig.text(
        0.5, 0.011,
        "Sources: Qualcomm AI Hub (YOLO26n, Depth-Anything-V2-Small); Google LiteRT-LM (Gemma-4-E2B-it S26U); EmbeddingGemma-300M (arXiv:2509.20354); "
        "Moonshine-Base (arXiv:2410.15608); AI4Bharat IndicConformer; Piper VITS; MediaPipe Tasks.",
        ha="center", fontsize=7.4, color="#475569"
    )
    plt.savefig(os.path.join(OUT_DIR, "fig4_on_device_model_footprint_latency.png"), dpi=300)
    plt.close(fig)


if __name__ == "__main__":
    fig1_clinical_effect_sizes()
    fig2_diagnostic_accuracy()
    fig3_sensor_heatmap()
    fig4_model_footprint_latency()
    print("Generated fig1 through fig4 successfully.")
