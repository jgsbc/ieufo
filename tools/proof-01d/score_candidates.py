#!/usr/bin/env python3
"""PROOF-01D — local deterministic candidate scoring.

Reads PROOF-01C-A candidates and generates:
- issue.scored-candidates.json
- proof-01d-scoring-report.md

This script does not generate editorial content, enrich via internet or call external infrastructure.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Any


BASE_SCORES_BY_TYPE: dict[str, dict[str, float]] = {
    "portrait": {
        "seo_local_score": 6,
        "geo_ai_score": 7,
        "social_score": 8,
        "linkedin_score": 5,
        "commercial_score": 4,
        "evergreen_score": 8,
        "editorial_identity_score": 10,
        "publication_readiness_score": 6,
    },
    "publireportage": {
        "seo_local_score": 8,
        "geo_ai_score": 7,
        "social_score": 7,
        "linkedin_score": 6,
        "commercial_score": 9,
        "evergreen_score": 7,
        "editorial_identity_score": 5,
        "publication_readiness_score": 5,
    },
    "recipe": {
        "seo_local_score": 6,
        "geo_ai_score": 5,
        "social_score": 8,
        "linkedin_score": 3,
        "commercial_score": 4,
        "evergreen_score": 8,
        "editorial_identity_score": 6,
        "publication_readiness_score": 7,
    },
    "place_feature": {
        "seo_local_score": 8,
        "geo_ai_score": 7,
        "social_score": 7,
        "linkedin_score": 4,
        "commercial_score": 7,
        "evergreen_score": 6,
        "editorial_identity_score": 6,
        "publication_readiness_score": 5,
    },
    "event_group": {
        "seo_local_score": 5,
        "geo_ai_score": 6,
        "social_score": 8,
        "linkedin_score": 4,
        "commercial_score": 4,
        "evergreen_score": 2,
        "editorial_identity_score": 5,
        "publication_readiness_score": 3,
    },
    "trend_group": {
        "seo_local_score": 3,
        "geo_ai_score": 4,
        "social_score": 6,
        "linkedin_score": 3,
        "commercial_score": 3,
        "evergreen_score": 3,
        "editorial_identity_score": 4,
        "publication_readiness_score": 3,
    },
}

DEFAULT_BASE_SCORES = {
    "seo_local_score": 5,
    "geo_ai_score": 5,
    "social_score": 5,
    "linkedin_score": 4,
    "commercial_score": 5,
    "evergreen_score": 5,
    "editorial_identity_score": 5,
    "publication_readiness_score": 4,
}

RISK_KEYS = [
    "rights_risk_score",
    "contact_risk_score",
    "sponsorship_risk_score",
    "segmentation_risk_score",
    "timeliness_risk_score",
    "validation_effort_score",
]

POTENTIAL_KEYS = [
    "seo_local_score",
    "geo_ai_score",
    "social_score",
    "linkedin_score",
    "commercial_score",
    "evergreen_score",
    "editorial_identity_score",
]


def clamp_score(value: float) -> float:
    return round(max(0.0, min(10.0, value)), 1)


def load_json(path: Path) -> dict[str, Any]:
    return json.loads(path.read_text(encoding="utf-8"))


def write_json(path: Path, payload: dict[str, Any]) -> None:
    path.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def base_scores(candidate: dict[str, Any]) -> dict[str, float]:
    return dict(BASE_SCORES_BY_TYPE.get(candidate.get("content_type"), DEFAULT_BASE_SCORES))


def score_risks(candidate: dict[str, Any], global_warnings: list[str]) -> dict[str, float]:
    content_type = candidate.get("content_type", "")
    weak_pages = candidate.get("weak_text_pages", [])
    visual_pages = candidate.get("visual_pages", [])
    warnings = candidate.get("warnings", [])
    boundary = float(candidate.get("boundary_confidence", 0.5))

    rights_risk = 5.0
    contact_risk = 2.0
    sponsorship_risk = 1.0
    segmentation_risk = 2.0
    timeliness_risk = 2.0
    validation_effort = 3.0

    if candidate.get("contacts_detected"):
        contact_risk += 4
        validation_effort += 1

    if candidate.get("is_sponsored"):
        sponsorship_risk += 6
        validation_effort += 1.5
        rights_risk += 1
    elif candidate.get("contains_sponsored_signal"):
        sponsorship_risk += 4
        validation_effort += 1.5

    if candidate.get("review_required"):
        validation_effort += 1.0

    if boundary < 0.75:
        segmentation_risk += 3
        validation_effort += 1.5
    elif boundary < 0.85:
        segmentation_risk += 1.5
        validation_effort += 0.5

    if weak_pages:
        segmentation_risk += min(2.5, len(weak_pages) * 0.5)
        validation_effort += min(2.0, len(weak_pages) * 0.35)

    if visual_pages:
        rights_risk += min(2.0, len(visual_pages) * 0.4)
        validation_effort += min(1.5, len(visual_pages) * 0.25)

    if "title_hint_not_detected" in warnings:
        segmentation_risk += 2
        validation_effort += 2
    if "group_boundary_requires_review" in warnings:
        segmentation_risk += 2
        validation_effort += 2
    if "many_weak_text_pages" in warnings:
        segmentation_risk += 2
        validation_effort += 1.5
    if "sponsored_signal_requires_review" in warnings:
        sponsorship_risk += 2
        validation_effort += 1

    if content_type == "event_group":
        timeliness_risk += 6
        segmentation_risk += 2
        validation_effort += 1
    elif content_type == "trend_group":
        timeliness_risk += 4
        segmentation_risk += 2
    elif content_type == "recipe":
        timeliness_risk -= 1
    elif content_type in {"portrait", "publireportage", "place_feature"}:
        timeliness_risk += 1

    if any("pages_45_49" in warning for warning in global_warnings):
        if any(page in {45, 46, 47, 48, 49, 50} for page in candidate.get("source_pages", [])):
            segmentation_risk += 1.5
            validation_effort += 1

    return {
        "rights_risk_score": clamp_score(rights_risk),
        "contact_risk_score": clamp_score(contact_risk),
        "sponsorship_risk_score": clamp_score(sponsorship_risk),
        "segmentation_risk_score": clamp_score(segmentation_risk),
        "timeliness_risk_score": clamp_score(timeliness_risk),
        "validation_effort_score": clamp_score(validation_effort),
    }


def adjust_potential_scores(candidate: dict[str, Any], scores: dict[str, float]) -> dict[str, float]:
    scores = dict(scores)
    towns = candidate.get("towns_detected", [])
    warnings = candidate.get("warnings", [])
    content_type = candidate.get("content_type", "")

    if towns:
        scores["seo_local_score"] += 1.0
        scores["geo_ai_score"] += 1.0
        scores["commercial_score"] += 0.5

    if candidate.get("web_detected"):
        scores["seo_local_score"] += 0.5
        scores["publication_readiness_score"] += 0.5
    if candidate.get("instagram_detected"):
        scores["social_score"] += 1.0
    if candidate.get("contacts_detected"):
        scores["commercial_score"] += 0.75
        scores["publication_readiness_score"] += 0.5

    if candidate.get("is_sponsored"):
        scores["commercial_score"] += 1.0
        scores["linkedin_score"] += 0.5
        scores["editorial_identity_score"] -= 0.5

    if content_type == "portrait":
        scores["editorial_identity_score"] += 1.0
        scores["social_score"] += 0.5
    elif content_type == "event_group":
        scores["evergreen_score"] -= 1.0
        scores["publication_readiness_score"] -= 1.0
    elif content_type == "trend_group":
        scores["evergreen_score"] -= 0.5
        scores["publication_readiness_score"] -= 0.5
    elif content_type == "recipe":
        scores["evergreen_score"] += 1.0
        scores["social_score"] += 0.5

    if "title_hint_not_detected" in warnings:
        scores["publication_readiness_score"] -= 2.5
        scores["seo_local_score"] -= 0.5
    if "many_weak_text_pages" in warnings:
        scores["publication_readiness_score"] -= 1.5
    if "group_boundary_requires_review" in warnings:
        scores["publication_readiness_score"] -= 1.5

    return {key: clamp_score(value) for key, value in scores.items()}


def compute_priority_score(potential: dict[str, float], risks: dict[str, float]) -> float:
    positive = (
        0.18 * potential["seo_local_score"]
        + 0.12 * potential["geo_ai_score"]
        + 0.14 * potential["social_score"]
        + 0.10 * potential["linkedin_score"]
        + 0.18 * potential["commercial_score"]
        + 0.10 * potential["evergreen_score"]
        + 0.18 * potential["editorial_identity_score"]
    )
    penalty = (
        0.08 * risks["rights_risk_score"]
        + 0.06 * risks["contact_risk_score"]
        + 0.08 * risks["sponsorship_risk_score"]
        + 0.08 * risks["segmentation_risk_score"]
        + 0.06 * risks["timeliness_risk_score"]
        + 0.06 * risks["validation_effort_score"]
    )
    return clamp_score(positive - penalty + 2.0)


def priority_tier(candidate: dict[str, Any], priority: float, risks: dict[str, float]) -> str:
    if risks["segmentation_risk_score"] >= 8 or "title_hint_not_detected" in candidate.get("warnings", []):
        return "R"
    if priority >= 7.0:
        return "A"
    if priority >= 5.5:
        return "B"
    return "C"


def recommended_next_action(candidate: dict[str, Any], tier: str) -> str:
    if tier == "A":
        return "human_review_then_article_brief"
    if tier == "B":
        return "human_review_then_decide"
    if tier == "R":
        return "manual_segmentation_review_first"
    return "archive_or_low_priority_review"


def why(candidate: dict[str, Any], potential: dict[str, float], risks: dict[str, float], tier: str) -> list[str]:
    reasons: list[str] = []
    content_type = candidate.get("content_type")

    reasons.append(f"content_type:{content_type}")
    if candidate.get("towns_detected"):
        reasons.append("local_towns_detected")
    if candidate.get("is_sponsored"):
        reasons.append("commercial_value_with_sponsorship_review")
    if candidate.get("contacts_detected"):
        reasons.append("contact_details_require_validation")
    if candidate.get("instagram_detected"):
        reasons.append("social_signal_detected")
    if content_type == "portrait":
        reasons.append("strong_editorial_identity")
    if content_type == "event_group":
        reasons.append("dated_group_content")
    if content_type == "trend_group":
        reasons.append("light_inspiration_group")
    if "title_hint_not_detected" in candidate.get("warnings", []):
        reasons.append("title_not_detected_penalty")
    if risks["segmentation_risk_score"] >= 7:
        reasons.append("high_segmentation_risk")
    if tier == "A":
        reasons.append("high_priority_after_risk_penalties")
    elif tier == "R":
        reasons.append("review_required_before_prioritization")

    return reasons


def score_candidate(candidate: dict[str, Any], global_warnings: list[str]) -> dict[str, Any]:
    potential = adjust_potential_scores(candidate, base_scores(candidate))
    risks = score_risks(candidate, global_warnings)
    priority = compute_priority_score(potential, risks)
    tier = priority_tier(candidate, priority, risks)

    scores = {
        **potential,
        **risks,
        "priority_score": priority,
    }

    return {
        "candidate_id": candidate["candidate_id"],
        "title": candidate["title"],
        "content_type": candidate["content_type"],
        "section_id": candidate.get("section_id"),
        "source_pages": candidate.get("source_pages", []),
        "is_sponsored": candidate.get("is_sponsored", False),
        "contains_sponsored_signal": candidate.get("contains_sponsored_signal", False),
        "review_required": candidate.get("review_required", False),
        "candidate_warnings": candidate.get("warnings", []),
        "scores": scores,
        "priority_tier": tier,
        "recommended_next_action": recommended_next_action(candidate, tier),
        "why": why(candidate, potential, risks, tier),
    }


def build_report(scored: list[dict[str, Any]], structured: dict[str, Any] | None) -> str:
    sorted_candidates = sorted(scored, key=lambda item: item["scores"]["priority_score"], reverse=True)
    tiers = {"A": [], "B": [], "C": [], "R": []}
    for candidate in sorted_candidates:
        tiers[candidate["priority_tier"]].append(candidate)

    review_required = [candidate for candidate in scored if candidate["review_required"] or candidate["priority_tier"] == "R"]
    highest_editorial = max(scored, key=lambda item: item["scores"]["editorial_identity_score"])
    highest_commercial = max(scored, key=lambda item: item["scores"]["commercial_score"])
    highest_risk = max(scored, key=lambda item: item["scores"]["segmentation_risk_score"] + item["scores"]["sponsorship_risk_score"])

    global_limits = []
    if structured:
        global_limits = structured.get("segmentation_limits", [])

    lines = [
        "# PROOF-01D Scoring Report — Issue 39",
        "",
        "## Summary",
        "",
        f"- Candidates scored: {len(scored)}",
        f"- Tier A: {len(tiers['A'])}",
        f"- Tier B: {len(tiers['B'])}",
        f"- Tier C: {len(tiers['C'])}",
        f"- Tier R: {len(tiers['R'])}",
        f"- Review before use: {len(review_required)}",
        f"- Highest priority: {sorted_candidates[0]['title']} ({sorted_candidates[0]['scores']['priority_score']})",
        f"- Highest editorial identity: {highest_editorial['title']} ({highest_editorial['scores']['editorial_identity_score']})",
        f"- Highest commercial value: {highest_commercial['title']} ({highest_commercial['scores']['commercial_score']})",
        f"- Highest risk: {highest_risk['title']}",
        "",
        "## Ranked priorities",
        "",
    ]

    for index, candidate in enumerate(sorted_candidates, start=1):
        scores = candidate["scores"]
        lines.append(
            f"{index}. {candidate['title']} — {scores['priority_score']} — Tier {candidate['priority_tier']} — "
            f"SEO {scores['seo_local_score']} / Social {scores['social_score']} / Commercial {scores['commercial_score']} / "
            f"Risk seg {scores['segmentation_risk_score']}"
        )

    lines.extend(["", "## Tier A", ""])
    if tiers["A"]:
        for candidate in tiers["A"]:
            lines.append(f"- {candidate['title']} — {candidate['scores']['priority_score']} — {candidate['recommended_next_action']}")
    else:
        lines.append("- none")

    lines.extend(["", "## Review warnings", ""])
    warnings_found = False
    for candidate in sorted_candidates:
        warning_parts = []
        if candidate["candidate_warnings"]:
            warning_parts.extend(candidate["candidate_warnings"])
        if candidate["priority_tier"] == "R":
            warning_parts.append("tier_r_manual_review")
        if warning_parts:
            warnings_found = True
            lines.append(f"- {candidate['title']}: {', '.join(sorted(set(warning_parts)))}")
    if not warnings_found:
        lines.append("- none")

    lines.extend(["", "## Segmentation limits carried forward", ""])
    if global_limits:
        for limit in global_limits:
            lines.append(f"- {limit}")
    else:
        lines.append("- none")

    go_checks = {
        "candidates_scored_13": len(scored) == 13,
        "priority_score_present": all("priority_score" in candidate["scores"] for candidate in scored),
        "priority_tier_present": all(candidate.get("priority_tier") for candidate in scored),
        "risks_separated_from_potentials": all(all(key in candidate["scores"] for key in RISK_KEYS + POTENTIAL_KEYS) for candidate in scored),
        "no_content_generated": True,
        "not_all_tier_a": len(tiers["A"]) < len(scored),
    }

    lines.extend(["", "## Go checks", ""])
    for check, passed in go_checks.items():
        lines.append(f"- [{'x' if passed else ' '}] {check}")

    lines.extend(["", "## Recommendation", ""])
    if all(go_checks.values()):
        lines.append("GO to PROOF-01E brief generation for selected Tier A or Tier B candidates only.")
    else:
        lines.append("PATCH PROOF-01D before any brief generation.")

    lines.extend([
        "",
        "## Notes",
        "",
        "This report scores and prioritizes candidates. It does not generate final editorial or social content.",
    ])

    return "\n".join(lines) + "\n"


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="PROOF-01D local deterministic scoring")
    parser.add_argument("--candidates", required=True, help="Path to issue.content-candidates.json produced by PROOF-01C-A.")
    parser.add_argument("--structured", required=False, help="Optional path to issue.structured.json produced by PROOF-01C-A.")
    parser.add_argument("--issue", required=True, type=int, help="Issue number, for example 39.")
    parser.add_argument("--out", required=True, help="Output directory, for example exports/proof-01d/issue-039.")
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    candidates_path = Path(args.candidates).expanduser().resolve()
    structured_path = Path(args.structured).expanduser().resolve() if args.structured else None
    out_dir = Path(args.out).expanduser().resolve()

    if not candidates_path.exists():
        print(f"ERROR: candidates file not found: {candidates_path}", file=sys.stderr)
        return 2

    candidates_payload = load_json(candidates_path)
    if int(candidates_payload.get("issue_number", 0)) != args.issue:
        print(
            f"ERROR: issue mismatch. Candidates file has issue {candidates_payload.get('issue_number')}, expected {args.issue}.",
            file=sys.stderr,
        )
        return 2

    structured = None
    if structured_path:
        if not structured_path.exists():
            print(f"ERROR: structured file not found: {structured_path}", file=sys.stderr)
            return 2
        structured = load_json(structured_path)

    out_dir.mkdir(parents=True, exist_ok=True)

    global_warnings = []
    if structured:
        global_warnings = list(structured.get("segmentation_limits", [])) + list(structured.get("warnings", []))

    candidates = candidates_payload.get("candidates", [])
    scored = [score_candidate(candidate, global_warnings) for candidate in candidates]
    scored_sorted = sorted(scored, key=lambda item: item["scores"]["priority_score"], reverse=True)

    scored_payload = {
        "issue_number": args.issue,
        "candidate_count": len(scored_sorted),
        "scoring_model": "proof-01d-deterministic-v1",
        "scoring_limits": [
            "heuristic_scores_for_prioritization_only",
            "not_a_publication_decision",
            "no_content_generation",
            "no_web_enrichment",
        ],
        "scored_candidates": scored_sorted,
    }

    scored_path = out_dir / "issue.scored-candidates.json"
    report_path = out_dir / "proof-01d-scoring-report.md"

    write_json(scored_path, scored_payload)
    report_path.write_text(build_report(scored_sorted, structured), encoding="utf-8")

    print(f"Wrote {scored_path}")
    print(f"Wrote {report_path}")

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
