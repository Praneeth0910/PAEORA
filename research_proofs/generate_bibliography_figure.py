import os
import re
from collections import Counter
import numpy as np
import matplotlib.pyplot as plt
import matplotlib.patches as patches
from matplotlib.gridspec import GridSpec

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
BIB_PATH = os.path.abspath(os.path.join(SCRIPT_DIR, "..", "docs", "07_comprehensive_literature_bibliography.md"))
OUT_PATH = os.path.join(SCRIPT_DIR, "fig16_evidence_pyramid_and_literature_coverage.png")

plt.rcParams.update({
    "font.family": "sans-serif",
    "font.sans-serif": ["DejaVu Sans", "Arial"],
    "axes.edgecolor": "#334155",
    "axes.linewidth": 0.9,
    "figure.facecolor": "white",
    "axes.facecolor": "#F8FAFC",
})

SECTION_SHORT_LABELS = {
    1: "Sec 1: Mod 1 RAS & WSOLA",
    2: "Sec 2: Mod 2 Rehab & Edge CV",
    3: "Sec 3: Mod 3 165 Hz Spiral",
    4: "Sec 4: Mod 4 Tap, Voice & ASR",
    5: "Sec 5: Mod 5 Gait, FOG & Falls",
    6: "Sec 6: Mod 6 Cog/GI/Sleep/PPG",
    7: "Sec 7: Cross-Condition Cohorts",
    8: "Sec 8: Indian Epidemiology",
    9: "Sec 9: SM8975/OS/AI Systems",
    10: "Sec 10: Regulatory & Ethics",
}

CONDITION_KEYS = [
    ("PD", "Parkinson's Disease (PD)"),
    ("Atypical (PSP/MSA/CBS)", "Atypical (PSP / MSA / CBS)"),
    ("ET", "Essential Tremor (ET)"),
    ("Cerebellar Ataxia", "Cerebellar Ataxia"),
    ("Post-Stroke", "Post-Stroke Rehab"),
]


def parse_bibliography(md_path):
    if not os.path.exists(md_path):
        raise FileNotFoundError(f"Bibliography not found: {md_path}")

    section_counts = Counter()
    tier_counts = Counter()
    condition_counts = Counter()
    platform_count = 0
    seen_ids = []

    current_sec = None
    sec_re = re.compile(r"^##\s+(\d+)\.\s+(.+)$")
    row_re = re.compile(r"^\|\s*(\d+)\s*\|")
    id_re = re.compile(r"(PMID:|PMCID:|DOI:|arXiv:|URL:)", re.IGNORECASE)
    tag_re = re.compile(
        r"\[(Established Clinical Evidence|Preliminary Research|Technical Benchmark|Regulatory Framework)\]"
    )

    with open(md_path, "r", encoding="utf-8") as f:
        for line in f:
            line_s = line.strip()
            m_sec = sec_re.match(line_s)
            if m_sec:
                current_sec = int(m_sec.group(1))
                continue

            m_row = row_re.match(line_s)
            if not m_row or current_sec is None:
                continue

            # Split table row columns cleanly while handling escaped \| inside cells
            safe_line = line_s.replace(r"\|", ";;IDSEP;;")
            parts = [p.strip().replace(";;IDSEP;;", "|") for p in safe_line.strip("|").split("|")]
            if len(parts) < 6:
                raise ValueError(f"Malformed table row in Section {current_sec}: {line_s}")

            entry_id = int(parts[0])
            citation_cell = parts[1]
            condition_cell = parts[2].strip("` ")
            tag_cell = parts[5]

            if not id_re.search(citation_cell):
                raise ValueError(f"Missing primary identifier in entry #{entry_id}")

            m_tag = tag_re.search(tag_cell)
            if not m_tag:
                raise ValueError(f"Missing/invalid epistemic tag in entry #{entry_id}: {tag_cell}")
            ep_tag = m_tag.group(1)

            seen_ids.append(entry_id)
            section_counts[current_sec] += 1
            tier_counts[ep_tag] += 1

            tokens = [t.strip() for t in condition_cell.split(",")]
            if "Platform / Cross-Condition" in tokens:
                platform_count += 1
            else:
                for ck, _ in CONDITION_KEYS:
                    if ck in tokens:
                        condition_counts[ck] += 1

    total_n = len(seen_ids)
    expected_ids = list(range(1, total_n + 1))
    if seen_ids != expected_ids:
        raise AssertionError(f"Non-sequential or duplicate IDs in docs/07: got {len(seen_ids)} IDs")

    for ck, cname in CONDITION_KEYS:
        if condition_counts[ck] < 4:
            raise AssertionError(f"Condition {cname} below >=4 floor: {condition_counts[ck]}")

    return total_n, section_counts, tier_counts, condition_counts, platform_count


def draw_fig16():
    total_n, section_counts, tier_counts, condition_counts, platform_count = parse_bibliography(BIB_PATH)

    fig = plt.figure(figsize=(15.4, 8.6), dpi=300)
    gs = GridSpec(2, 2, width_ratios=[1.02, 1.28], height_ratios=[1.22, 0.88], hspace=0.36, wspace=0.25)

    ax_pyr = fig.add_subplot(gs[:, 0])
    ax_sec = fig.add_subplot(gs[0, 1])
    ax_cond = fig.add_subplot(gs[1, 1])

    fig.suptitle(
        f"NEUROSYNC Evidence Pyramid & Reconciled Literature Coverage (N = {total_n} Unique Verified Sources)",
        fontsize=13.4, fontweight="bold", color="#0F172A", y=0.968
    )

    # Panel A: Epistemic Evidence Pyramid (Apex = highest clinical level, Base = statutory/technical foundations)
    ax_pyr.set_xlim(0, 100)
    ax_pyr.set_ylim(0, 100)
    ax_pyr.axis("off")
    ax_pyr.set_title("A. Epistemic Evidence Tier Hierarchy (Parsed from docs/07)",
                     fontsize=10.8, fontweight="bold", color="#0F172A", pad=8)

    # Bottom-to-top pyramid layers (wide base -> structured apex)
    tiers_bottom_to_top = [
        ("Regulatory Framework", "Regulatory & Bioethics\n(CDSCO / ICMR / DPDP)", "#64748B", "white"),
        ("Technical Benchmark", "Technical Benchmarks\n(DSP / AI / SM8975 / OS)", "#0284C7", "white"),
        ("Preliminary Research", "Preliminary Research\n(Validation & Pilots)", "#D97706", "white"),
        ("Established Clinical Evidence", "Established Clinical\n(Meta-Analyses, RCTs, Guidelines)", "#0B245B", "white"),
    ]

    # Geometry: 4 stacked trapezoids from y=8 to y=92 (gap=2.5)
    y_starts = [8.0, 29.0, 50.0, 71.0]
    h = 19.0
    half_widths_bot = [46.0, 39.5, 33.0, 26.5]
    half_widths_top = [40.2, 33.7, 27.2, 19.5]
    cx = 50.0

    for idx, (tag_key, label_txt, fc, tc) in enumerate(tiers_bottom_to_top):
        yb = y_starts[idx]
        yt = yb + h
        wb = half_widths_bot[idx]
        wt = half_widths_top[idx]
        verts = [
            (cx - wb, yb),
            (cx + wb, yb),
            (cx + wt, yt),
            (cx - wt, yt),
        ]
        poly = patches.Polygon(verts, closed=True, facecolor=fc, edgecolor="white", linewidth=2.2)
        ax_pyr.add_patch(poly)

        cnt = tier_counts[tag_key]
        pct = 100.0 * cnt / total_n
        ax_pyr.text(
            cx, yb + h * 0.52,
            f"{label_txt}\nn = {cnt} ({pct:.1f}%)",
            ha="center", va="center", fontsize=8.8 if idx < 3 else 8.1,
            fontweight="bold", color=tc
        )

    ax_pyr.text(
        cx, 2.5,
        f"Total Reconciled Unique Entries: N = {total_n}  |  Zero Bundled/Vague Citations",
        ha="center", va="center", fontsize=8.5, fontweight="bold", color="#0F172A",
        bbox=dict(boxstyle="round,pad=0.35", facecolor="#E2E8F0", edgecolor="#94A3B8")
    )

    # Panel B: Domain / Section Coverage (Sections 1..10)
    sec_nums = list(range(1, 11))
    sec_labels = [SECTION_SHORT_LABELS[s] for s in reversed(sec_nums)]
    sec_vals = [section_counts[s] for s in reversed(sec_nums)]
    sec_cols = [
        "#64748B", "#0284C7", "#0EA5E9", "#7C3AED",
        "#059669", "#2563EB", "#1D4ED8", "#38A39D", "#1678B5", "#0B245B"
    ]
    y_s = np.arange(len(sec_labels))
    bars_s = ax_sec.barh(y_s, sec_vals, color=sec_cols, height=0.66, edgecolor="#1E293B", linewidth=0.6)
    ax_sec.set_yticks(y_s)
    ax_sec.set_yticklabels(sec_labels, fontsize=8.4, color="#1E293B", fontweight="bold")
    ax_sec.set_xlim(0, max(sec_vals) * 1.18)
    ax_sec.set_xlabel("Unique Verified Entries in Section (count)", fontsize=9.2, fontweight="bold", color="#0F172A")
    ax_sec.set_title("B. Reconciled Bibliography Breakdown by Domain (Sections 1–10)",
                     fontsize=10.6, fontweight="bold", color="#0F172A")
    ax_sec.grid(axis="x", linestyle="--", alpha=0.4)
    for b, v in zip(bars_s, sec_vals):
        ax_sec.text(v + 0.45, b.get_y() + b.get_height() / 2, f"{v}",
                    va="center", ha="left", fontsize=8.6, fontweight="bold", color="#0F172A")

    # Panel C: 5 Neurological Conditions Coverage
    cond_sorted = sorted(CONDITION_KEYS, key=lambda kv: condition_counts[kv[0]])
    cond_labels = [cname for _, cname in cond_sorted]
    cond_vals = [condition_counts[ck] for ck, _ in cond_sorted]
    cond_cols = ["#0EA5E9", "#8B5CF6", "#10B981", "#D97706", "#0B245B"]
    y_c = np.arange(len(cond_labels))
    bars_c = ax_cond.barh(y_c, cond_vals, color=cond_cols, height=0.58, edgecolor="#1E293B", linewidth=0.6)
    ax_cond.axvline(4, color="#DC2626", linestyle="--", linewidth=1.3, label="Min Floor (>=4 studies / non-PD cohort)")
    ax_cond.set_yticks(y_c)
    ax_cond.set_yticklabels(cond_labels, fontsize=8.6, color="#1E293B", fontweight="bold")
    ax_cond.set_xlim(0, max(cond_vals) * 1.18)
    ax_cond.set_xlabel("Condition-Tagged Primary & Validation Entries (count)", fontsize=9.2, fontweight="bold", color="#0F172A")
    ax_cond.set_title(
        f"C. Coverage Across All 5 Neurological Conditions (+{platform_count} Platform/DSP Entries)",
        fontsize=10.5, fontweight="bold", color="#0F172A"
    )
    ax_cond.legend(loc="lower right", fontsize=8.0, frameon=True, facecolor="white")
    ax_cond.grid(axis="x", linestyle="--", alpha=0.4)
    for b, v in zip(bars_c, cond_vals):
        ax_cond.text(v + 0.7, b.get_y() + b.get_height() / 2, f"{v}",
                     va="center", ha="left", fontsize=8.8, fontweight="bold", color="#0F172A")

    plt.subplots_adjust(left=0.03, right=0.98, top=0.89, bottom=0.09)
    fig.text(
        0.5, 0.015,
        f"Source: Programmatically parsed at runtime from docs/07_comprehensive_literature_bibliography.md "
        f"(N = {total_n} unique entries: Established={tier_counts['Established Clinical Evidence']}, "
        f"Preliminary={tier_counts['Preliminary Research']}, Technical={tier_counts['Technical Benchmark']}, "
        f"Regulatory={tier_counts['Regulatory Framework']}).",
        ha="center", fontsize=7.6, color="#475569"
    )
    plt.savefig(OUT_PATH, dpi=300)
    plt.close(fig)

    print(f"Parsed docs/07 successfully: N = {total_n} unique verified entries.")
    print("  Epistemic Tiers:", dict(tier_counts))
    print("  Section Counts:", {s: section_counts[s] for s in range(1, 11)})
    print("  Condition Counts:", {ck: condition_counts[ck] for ck, _ in CONDITION_KEYS}, f"(Platform: {platform_count})")
    print(f"Saved {OUT_PATH}")


if __name__ == "__main__":
    draw_fig16()
