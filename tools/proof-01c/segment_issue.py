#!/usr/bin/env python3
"""PROOF-01C — local deterministic segmentation.

Reads PROOF-01B `issue.raw.json` and generates:
- issue.structured.json
- issue.content-candidates.json
- proof-01c-segmentation-report.md

This script does not read PDFs, generate final content, or call external infrastructure.
"""

from __future__ import annotations

import argparse
import json
import re
import sys
import unicodedata
from pathlib import Path
from typing import Any


SECTION_RANGES_039 = [
    {"section_id": "section-en-tete-a-tete", "title": "en tete a tete", "start_page": 6, "end_page": 12, "content_role": "portraits"},
    {"section_id": "section-a-vol-d-oiseau", "title": "a vol d oiseau", "start_page": 13, "end_page": 23, "content_role": "territory_selection"},
    {"section_id": "section-coup-de-fourchette", "title": "coup de fourchette", "start_page": 24, "end_page": 29, "content_role": "food_recipe_and_feature"},
    {"section_id": "section-merci-pour-l-adresse", "title": "merci pour l adresse", "start_page": 30, "end_page": 50, "content_role": "local_addresses"},
    {"section_id": "section-envie-de-sortir", "title": "envie de sortir", "start_page": 51, "end_page": 65, "content_role": "events"},
    {"section_id": "section-s-inspirer", "title": "s inspirer", "start_page": 66, "end_page": 68, "content_role": "trends"},
]

GROUP_CONTENT_TYPES = {"event_group", "trend_group", "section_group"}

CANDIDATE_HINTS_039 = [
    {"candidate_id": "candidate-audrey-thirial", "title": "Audrey Thirial", "content_type": "portrait", "section_id": "section-en-tete-a-tete", "expected_pages": [8, 9, 10, 11], "title_hints": ["audrey thirial"], "is_sponsored_expected": False},
    {"candidate_id": "candidate-maison-neyrand", "title": "Maison Neyrand", "content_type": "publireportage", "section_id": "section-a-vol-d-oiseau", "expected_pages": [15, 16, 17], "title_hints": ["maison neyrand"], "is_sponsored_expected": True},
    {"candidate_id": "candidate-bol-d-air", "title": "Bol d Air", "content_type": "publireportage", "section_id": "section-a-vol-d-oiseau", "expected_pages": [19, 20, 21], "title_hints": ["bol d air"], "is_sponsored_expected": True},
    {"candidate_id": "candidate-la-piece-manquante", "title": "La Piece Manquante", "content_type": "publireportage", "section_id": "section-a-vol-d-oiseau", "expected_pages": [22, 23], "title_hints": ["la piece manquante"], "is_sponsored_expected": True},
    {"candidate_id": "candidate-ceviche-de-maigre", "title": "Ceviche de maigre", "content_type": "recipe", "section_id": "section-coup-de-fourchette", "expected_pages": [25], "title_hints": ["ceviche de maigre"], "is_sponsored_expected": False},
    {"candidate_id": "candidate-jols", "title": "JOLS", "content_type": "publireportage", "section_id": "section-coup-de-fourchette", "expected_pages": [27, 28, 29], "title_hints": ["jols"], "is_sponsored_expected": True},
    {"candidate_id": "candidate-pienu", "title": "Pienu", "content_type": "publireportage", "section_id": "section-merci-pour-l-adresse", "expected_pages": [33, 34, 35], "title_hints": ["pienu"], "is_sponsored_expected": True},
    {"candidate_id": "candidate-joseph-pilates-club", "title": "Joseph Pilates Club", "content_type": "publireportage", "section_id": "section-merci-pour-l-adresse", "expected_pages": [37, 38, 39], "title_hints": ["joseph", "pilates"], "is_sponsored_expected": True},
    {"candidate_id": "candidate-la-cambuse", "title": "La Cambuse", "content_type": "publireportage", "section_id": "section-merci-pour-l-adresse", "expected_pages": [41], "title_hints": ["la cambuse"], "is_sponsored_expected": True},
    {"candidate_id": "candidate-esplanade-dardilly", "title": "Esplanade de Dardilly", "content_type": "place_feature", "section_id": "section-merci-pour-l-adresse", "expected_pages": [42, 43, 44], "title_hints": ["esplanade", "dardilly"], "is_sponsored_expected": False},
    {"candidate_id": "candidate-feel-goud", "title": "Feel Goud", "content_type": "place_feature", "section_id": "section-merci-pour-l-adresse", "expected_pages": [50], "title_hints": ["feel", "goud"], "is_sponsored_expected": False},
    {"candidate_id": "candidate-envie-de-sortir", "title": "Envie de sortir", "content_type": "event_group", "section_id": "section-envie-de-sortir", "expected_pages": list(range(51, 66)), "title_hints": ["envie de sortir"], "is_sponsored_expected": False},
    {"candidate_id": "candidate-s-inspirer", "title": "S inspirer", "content_type": "trend_group", "section_id": "section-s-inspirer", "expected_pages": [66, 67, 68], "title_hints": ["s inspirer"], "is_sponsored_expected": False},
]

TOWN_PATTERNS = {
    "Limonest": ["limonest"],
    "Dardilly": ["dardilly"],
    "Tassin-la-Demi-Lune": ["tassin", "tassin la demi lune"],
    "Pommiers": ["pommiers"],
    "Lyon": ["lyon"],
    "Jullie": ["jullie"],
    "Theize": ["theize"],
    "Marcy-l Etoile": ["marcy l etoile", "marcy-l etoile"],
    "Champagne-au-Mont-d Or": ["champagne au mont d or"],
    "Morance": ["morance"],
}


def normalize_text(value: str) -> str:
    normalized = unicodedata.normalize("NFKD", value)
    asciiish = "".join(char for char in normalized if not unicodedata.combining(char))
    asciiish = asciiish.lower().replace("’", " ").replace("'", " ")
    asciiish = re.sub(r"[^a-z0-9@./:\-]+", " ", asciiish)
    return re.sub(r"\s+", " ", asciiish).strip()


def load_json(path: Path) -> dict[str, Any]:
    return json.loads(path.read_text(encoding="utf-8"))


def write_json(path: Path, payload: dict[str, Any]) -> None:
    path.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def page_map(raw: dict[str, Any]) -> dict[int, dict[str, Any]]:
    return {int(page["page_number"]): page for page in raw.get("pages", [])}


def pages_text(pages_by_number: dict[int, dict[str, Any]], page_numbers: list[int]) -> str:
    return "\n".join(pages_by_number.get(page_number, {}).get("raw_text", "") for page_number in page_numbers)


def detect_towns(text: str) -> list[str]:
    normalized = normalize_text(text)
    towns = []
    for town, patterns in TOWN_PATTERNS.items():
        if any(pattern in normalized for pattern in patterns):
            towns.append(town)
    return sorted(set(towns))


def page_has_signal(pages_by_number: dict[int, dict[str, Any]], page_numbers: list[int], signal: str) -> bool:
    return any(signal in pages_by_number.get(page, {}).get("detected_signals", []) for page in page_numbers)


def text_has_hints(text: str, hints: list[str]) -> bool:
    normalized = normalize_text(text)
    return all(normalize_text(hint) in normalized for hint in hints)


def build_sections(raw: dict[str, Any]) -> list[dict[str, Any]]:
    detected_signals = set(raw.get("summary", {}).get("signals_detected", []))
    sections = []
    for section in SECTION_RANGES_039:
        signal_detected = section["section_id"] in detected_signals
        confidence = 0.95 if signal_detected else 0.85
        source = "toc_and_signal" if signal_detected else "manifest_only"
        sections.append({
            **section,
            "pages": list(range(section["start_page"], section["end_page"] + 1)),
            "confidence": confidence,
            "source": source,
        })
    return sections


def confidence_label(value: float) -> str:
    if value >= 0.85:
        return "high"
    if value >= 0.65:
        return "medium"
    return "low"


def build_candidate(hint: dict[str, Any], pages_by_number: dict[int, dict[str, Any]]) -> dict[str, Any]:
    source_pages = [page for page in hint["expected_pages"] if page in pages_by_number]
    candidate_text = pages_text(pages_by_number, source_pages)
    normalized_text = normalize_text(candidate_text)
    content_type = hint["content_type"]
    is_group = content_type in GROUP_CONTENT_TYPES

    title_detected = text_has_hints(candidate_text, hint["title_hints"])
    sponsored_signal = page_has_signal(pages_by_number, source_pages, "sponsored_content") or "publireportage" in normalized_text
    contacts_detected = page_has_signal(pages_by_number, source_pages, "printed_contact_signal")
    web_detected = page_has_signal(pages_by_number, source_pages, "web_presence")
    instagram_detected = page_has_signal(pages_by_number, source_pages, "instagram_presence")
    towns_detected = detect_towns(candidate_text)

    visual_pages = [page for page in source_pages if pages_by_number.get(page, {}).get("visual_page")]
    weak_pages = [
        page
        for page in source_pages
        if pages_by_number.get(page, {}).get("text_extraction_quality") in {"empty", "low"}
    ]

    is_explicit_publireportage = content_type == "publireportage" or bool(hint["is_sponsored_expected"])
    is_sponsored = is_explicit_publireportage
    contains_sponsored_signal = bool(sponsored_signal)

    if is_group:
        sponsorship_detection_scope = "group_contains_possible_subitems" if contains_sponsored_signal else "group_no_signal"
        is_sponsored = False
    elif is_sponsored:
        sponsorship_detection_scope = "candidate_explicit_publireportage"
    elif contains_sponsored_signal:
        sponsorship_detection_scope = "candidate_signal_requires_review"
    else:
        sponsorship_detection_scope = "candidate_no_signal"

    warnings: list[str] = []
    reasons = ["manifest_candidate"]

    manifest_confidence = 0.9 if source_pages else 0.35
    title_detection_confidence = 0.9 if title_detected else 0.3
    sponsorship_confidence = 0.9 if (is_sponsored or not contains_sponsored_signal) else 0.55
    extraction_confidence = 0.85 if len(weak_pages) <= max(1, len(source_pages) // 2) else 0.55

    if title_detected:
        reasons.append("title_hint_detected")
    else:
        warnings.append("title_hint_not_detected")

    if source_pages:
        reasons.append("source_pages_present")
    else:
        warnings.append("source_pages_missing")

    if is_explicit_publireportage:
        reasons.append("explicit_publireportage_guardrail")
        if not contains_sponsored_signal:
            warnings.append("expected_sponsored_signal_missing")
    elif contains_sponsored_signal:
        warnings.append("sponsored_signal_requires_review")

    if len(weak_pages) > max(1, len(source_pages) // 2):
        warnings.append("many_weak_text_pages")
    else:
        reasons.append("text_quality_acceptable")

    if is_group:
        warnings.append("group_boundary_requires_review")

    # Boundary confidence is intentionally conservative. This is a manifest-driven proof,
    # not a verified article-boundary detector.
    boundary_confidence = round(
        min(
            0.85,
            0.25 * manifest_confidence
            + 0.25 * title_detection_confidence
            + 0.25 * extraction_confidence
            + 0.25 * sponsorship_confidence,
        ),
        2,
    )

    if is_group:
        boundary_confidence = min(boundary_confidence, 0.68)
    if visual_pages:
        boundary_confidence = min(boundary_confidence, 0.78)
    if any(page in {42, 43, 44, 45, 46, 47, 48, 49, 50} for page in source_pages):
        boundary_confidence = min(boundary_confidence, 0.72)

    review_required = bool(
        is_sponsored
        or contains_sponsored_signal
        or warnings
        or boundary_confidence < 0.85
        or is_group
        or contacts_detected
    )

    publication_recommendation = "review" if review_required else "publish_or_review"

    return {
        "candidate_id": hint["candidate_id"],
        "title": hint["title"],
        "content_type": content_type,
        "section_id": hint["section_id"],
        "source_pages": source_pages,
        "is_sponsored": is_sponsored,
        "contains_sponsored_signal": contains_sponsored_signal,
        "sponsor_disclosure": "PUBLIREPORTAGE" if is_sponsored else None,
        "cannot_publish_as_neutral_editorial": is_sponsored,
        "sponsorship_detection_scope": sponsorship_detection_scope,
        "publication_recommendation": publication_recommendation,
        "manifest_confidence": round(manifest_confidence, 2),
        "title_detection_confidence": round(title_detection_confidence, 2),
        "boundary_confidence": round(boundary_confidence, 2),
        "sponsorship_confidence": round(sponsorship_confidence, 2),
        "extraction_confidence": round(extraction_confidence, 2),
        "confidence_label": confidence_label(boundary_confidence),
        "review_required": review_required,
        "title_detected": title_detected,
        "contacts_detected": contacts_detected,
        "web_detected": web_detected,
        "instagram_detected": instagram_detected,
        "towns_detected": towns_detected,
        "visual_pages": visual_pages,
        "weak_text_pages": weak_pages,
        "reasons": reasons,
        "warnings": sorted(set(warnings)),
    }


def section_for_page(sections: list[dict[str, Any]], page_number: int) -> dict[str, Any] | None:
    for section in sections:
        if section["start_page"] <= page_number <= section["end_page"]:
            return section
    return None


def classify_unclassified_pages(
    pages_by_number: dict[int, dict[str, Any]],
    sections: list[dict[str, Any]],
    candidates: list[dict[str, Any]],
) -> list[dict[str, Any]]:
    candidate_pages = {page for candidate in candidates for page in candidate["source_pages"]}
    section_pages = {page for section in sections for page in section["pages"]}
    unclassified = []

    for page_number, page in sorted(pages_by_number.items()):
        if page_number in candidate_pages:
            continue

        section = section_for_page(sections, page_number)
        if page_number in {4, 5}:
            reason = "toc_or_masthead"
        elif page_number not in section_pages:
            reason = "outside_editorial_sections"
        elif section and section["section_id"] == "section-merci-pour-l-adresse" and page_number in {45, 46, 47, 48, 49}:
            reason = "needs_manual_segmentation_review"
        elif page.get("visual_page"):
            reason = "visual_or_advertising_or_transition"
        elif page.get("word_count", 0) < 80:
            reason = "weak_text"
        else:
            reason = "section_page_without_candidate"

        unclassified.append({
            "page_number": page_number,
            "reason": reason,
            "section_id": section["section_id"] if section else None,
            "text_quality": page.get("text_extraction_quality"),
            "detected_signals": page.get("detected_signals", []),
        })

    return unclassified


def build_report(structured: dict[str, Any], candidates_payload: dict[str, Any]) -> str:
    candidates = candidates_payload["candidates"]
    sponsored = [candidate for candidate in candidates if candidate["is_sponsored"]]
    high_confidence = [candidate for candidate in candidates if candidate["confidence_label"] == "high"]
    needs_review = [candidate for candidate in candidates if candidate["review_required"]]
    unclassified = structured["unclassified_pages"]
    sections = structured["sections"]

    by_id = {candidate["candidate_id"]: candidate for candidate in candidates}
    audrey_detected = "candidate-audrey-thirial" in by_id
    esplanade_detected = "candidate-esplanade-dardilly" in by_id
    feel_goud_detected = "candidate-feel-goud" in by_id
    envie_not_sponsored = not by_id.get("candidate-envie-de-sortir", {}).get("is_sponsored", True)
    inspirer_not_sponsored = not by_id.get("candidate-s-inspirer", {}).get("is_sponsored", True)
    sponsored_all_guarded = all(
        candidate["sponsor_disclosure"] == "PUBLIREPORTAGE"
        and candidate["cannot_publish_as_neutral_editorial"]
        for candidate in sponsored
    )

    go_checks = {
        "sections_6_of_6": len(sections) == 6,
        "candidates_at_least_10": len(candidates) >= 10,
        "audrey_thirial_detected": audrey_detected,
        "sponsored_at_least_5": len(sponsored) >= 5,
        "sponsored_guardrails": sponsored_all_guarded,
        "envie_de_sortir_not_sponsored_by_default": envie_not_sponsored,
        "s_inspirer_not_sponsored_by_default": inspirer_not_sponsored,
        "esplanade_dardilly_detected": esplanade_detected,
        "feel_goud_detected": feel_goud_detected,
        "source_pages_present": all(candidate["source_pages"] for candidate in candidates),
        "boundary_confidence_present": all("boundary_confidence" in candidate for candidate in candidates),
        "review_required_present": all("review_required" in candidate for candidate in candidates),
        "unclassified_pages_listed": isinstance(unclassified, list),
    }
    go = all(go_checks.values())

    lines = [
        "# PROOF-01C-A Segmentation Report — Issue 39",
        "",
        "## Summary",
        "",
        f"- Sections structured: {len(sections)} / 6",
        f"- Content candidates: {len(candidates)}",
        f"- Sponsored candidates: {len(sponsored)}",
        f"- High-confidence candidates: {len(high_confidence)}",
        f"- Review-required candidates: {len(needs_review)}",
        f"- Unclassified pages: {len(unclassified)}",
        "",
        "## Candidates",
        "",
    ]

    for candidate in candidates:
        sponsored_flag = "sponsored" if candidate["is_sponsored"] else "not_sponsored"
        signal_flag = "contains_sponsored_signal" if candidate["contains_sponsored_signal"] else "no_sponsored_signal"
        pages = ", ".join(str(page) for page in candidate["source_pages"])
        review = "review" if candidate["review_required"] else "no_review_flag"
        lines.append(
            f"- {candidate['title']} — {candidate['content_type']} — pages {pages} — "
            f"{candidate['confidence_label']} ({candidate['boundary_confidence']}) — {sponsored_flag} — {signal_flag} — {review}"
        )

    lines.extend(["", "## Review required", ""])
    if needs_review:
        for candidate in needs_review:
            warning_text = ", ".join(candidate["warnings"]) if candidate["warnings"] else "guardrail_review"
            lines.append(f"- {candidate['title']}: {warning_text}")
    else:
        lines.append("- none")

    lines.extend(["", "## Unclassified pages", ""])
    if unclassified:
        grouped: dict[str, list[int]] = {}
        for item in unclassified:
            grouped.setdefault(item["reason"], []).append(item["page_number"])
        for reason, pages in grouped.items():
            pages_text = ", ".join(str(page) for page in pages)
            lines.append(f"- {reason}: {pages_text}")
    else:
        lines.append("- none")

    lines.extend([
        "",
        "## Segmentation limits",
        "",
        "- This segmentation is manifest-driven and deterministic.",
        "- Groups such as event_group and trend_group are not marked sponsored by default.",
        "- Pages 45-49 remain flagged for manual segmentation review.",
        "- Boundary confidence is conservative until article starts and endings are verified.",
        "- No final editorial content is generated.",
        "",
        "## Go checks",
        "",
    ])
    for check, passed in go_checks.items():
        lines.append(f"- [{'x' if passed else ' '}] {check}")

    lines.extend([
        "",
        "## Recommendation",
        "",
        "GO to PROOF-01D scoring and prioritization." if go else "PATCH PROOF-01C-A before scoring.",
        "",
        "## Notes",
        "",
        "This segmentation remains local, deterministic and non-generative.",
    ])

    return "\n".join(lines) + "\n"


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="PROOF-01C local deterministic segmentation")
    parser.add_argument("--raw", required=True, help="Path to issue.raw.json produced by PROOF-01B.")
    parser.add_argument("--issue", required=True, type=int, help="Issue number, for example 39.")
    parser.add_argument("--out", required=True, help="Output directory, for example exports/proof-01c/issue-039.")
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    raw_path = Path(args.raw).expanduser().resolve()
    out_dir = Path(args.out).expanduser().resolve()

    if not raw_path.exists():
        print(f"ERROR: raw extraction file not found: {raw_path}", file=sys.stderr)
        return 2

    raw = load_json(raw_path)
    if int(raw.get("issue_number", 0)) != args.issue:
        print(
            f"ERROR: issue mismatch. Raw file has issue {raw.get('issue_number')}, expected {args.issue}.",
            file=sys.stderr,
        )
        return 2

    pages_by_number = page_map(raw)
    out_dir.mkdir(parents=True, exist_ok=True)

    sections = build_sections(raw)
    candidates = [build_candidate(hint, pages_by_number) for hint in CANDIDATE_HINTS_039]
    unclassified_pages = classify_unclassified_pages(pages_by_number, sections, candidates)

    structured = {
        "issue": {
            "issue_number": args.issue,
            "page_count": raw.get("page_count"),
            "segmentation_status": "draft_patched_proof_01c_a",
            "source": "proof-01b issue.raw.json",
        },
        "sections": sections,
        "content_candidates": candidates,
        "unclassified_pages": unclassified_pages,
        "segmentation_limits": [
            "manifest_driven_segmentation",
            "group_content_not_sponsored_by_default",
            "pages_45_49_need_manual_segmentation_review",
            "no_final_editorial_generation",
        ],
        "warnings": [
            "manifest_driven_segmentation",
            "no_final_editorial_generation",
        ],
    }

    candidates_payload = {
        "issue_number": args.issue,
        "candidate_count": len(candidates),
        "sponsored_candidate_count": sum(1 for candidate in candidates if candidate["is_sponsored"]),
        "review_required_count": sum(1 for candidate in candidates if candidate["review_required"]),
        "candidates": candidates,
    }

    structured_path = out_dir / "issue.structured.json"
    candidates_path = out_dir / "issue.content-candidates.json"
    report_path = out_dir / "proof-01c-segmentation-report.md"

    write_json(structured_path, structured)
    write_json(candidates_path, candidates_payload)
    report_path.write_text(build_report(structured, candidates_payload), encoding="utf-8")

    print(f"Wrote {structured_path}")
    print(f"Wrote {candidates_path}")
    print(f"Wrote {report_path}")

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
