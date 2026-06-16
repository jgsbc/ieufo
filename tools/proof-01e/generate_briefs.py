#!/usr/bin/env python3
"""PROOF-01E — local deterministic brief generation.

Reads PROOF-01D-A scored candidates and source extraction, then generates internal
work briefs. Briefs are not final articles, not final social posts and not
publication-ready artifacts.
"""

from __future__ import annotations

import argparse
import json
import re
import sys
import unicodedata
from pathlib import Path
from typing import Any


EMAIL_RE = re.compile(r"[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}", re.IGNORECASE)
PHONE_RE = re.compile(r"(?:(?:\+33|0)\s?)[1-9](?:[\s.\-]?\d{2}){4}")


FORMAT_BY_TYPE = {
    "portrait": "portrait web / article long / capsule sociale",
    "publireportage": "fiche partenaire / article partenaire / archive publireportage",
    "recipe": "recette web / fiche pratique / capsule sociale",
    "place_feature": "fiche adresse / breve locale / article court",
    "event_group": "agenda / selection sorties / contenu date",
    "trend_group": "inspiration / selection courte / archive tendance",
}

EDITORIAL_ANGLE_BY_TYPE = {
    "portrait": "Mettre en avant le parcours, la sensibilite, le geste, l ancrage territorial et ce que la personne raconte du territoire.",
    "publireportage": "Presenter le partenaire clairement comme contenu sponsorise ou partenaire, en gardant un angle utile pour le lecteur.",
    "recipe": "Valoriser une recette, un chef, un produit ou une adresse gourmande, sans transformer la recette en article commercial non valide.",
    "place_feature": "Rendre l adresse lisible pour un lecteur local : quoi, pour qui, ou, pourquoi y aller, avec validation des informations.",
    "event_group": "Structurer les rendez-vous par date, lieu et public, apres verification de l actualite des evenements.",
    "trend_group": "Transformer la selection en inspiration courte, avec prudence sur les sources et les droits visuels.",
}

SOCIAL_ANGLE_BY_TYPE = {
    "portrait": "Piste sociale : portrait visuel, coulisses, citation validee, carrousel avant/apres ou focus metier.",
    "publireportage": "Piste sociale : mise en avant partenaire clairement identifiee, carrousel lieu/service, rappel disclosure a valider.",
    "recipe": "Piste sociale : format recette etapes, ingredient phare, conseil du chef, image plat si droits valides.",
    "place_feature": "Piste sociale : nouvelle adresse, ambiance, pourquoi y aller, localisation, visuel valide.",
    "event_group": "Piste sociale : agenda court, stories, rappel dates, mais verification temporelle obligatoire.",
    "trend_group": "Piste sociale : inspiration visuelle courte, selection, moodboard, droits images a verifier.",
}


def load_json(path: Path) -> dict[str, Any]:
    return json.loads(path.read_text(encoding="utf-8"))


def write_json(path: Path, payload: dict[str, Any]) -> None:
    path.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def slugify(value: str) -> str:
    normalized = unicodedata.normalize("NFKD", value)
    asciiish = "".join(char for char in normalized if not unicodedata.combining(char))
    asciiish = asciiish.lower().replace("’", " ").replace("'", " ")
    asciiish = re.sub(r"[^a-z0-9]+", "-", asciiish).strip("-")
    return asciiish or "candidate"


def redact_contacts(text: str) -> str:
    text = EMAIL_RE.sub("[email masque]", text)
    text = PHONE_RE.sub("[telephone masque]", text)
    return text


def page_map(raw: dict[str, Any]) -> dict[int, dict[str, Any]]:
    return {int(page["page_number"]): page for page in raw.get("pages", [])}


def page_texts(raw_pages: dict[int, dict[str, Any]], source_pages: list[int]) -> list[dict[str, Any]]:
    output = []
    for page_number in source_pages:
        page = raw_pages.get(page_number, {})
        output.append({
            "page_number": page_number,
            "raw_text": page.get("raw_text", ""),
            "text_quality": page.get("text_extraction_quality"),
            "word_count": page.get("word_count", 0),
            "signals": page.get("detected_signals", []),
        })
    return output


def clean_source_lines(text: str, max_lines: int = 24) -> list[str]:
    lines = []
    seen = set()
    for raw_line in text.splitlines():
        line = re.sub(r"\s+", " ", raw_line).strip()
        if len(line) < 8:
            continue
        if line.isdigit():
            continue
        line = redact_contacts(line)
        line = line[:220]
        key = line.lower()
        if key in seen:
            continue
        seen.add(key)
        lines.append(line)
        if len(lines) >= max_lines:
            break
    return lines


def source_snapshot(raw_pages: dict[int, dict[str, Any]], source_pages: list[int]) -> list[str]:
    combined = "\n".join(raw_pages.get(page, {}).get("raw_text", "") for page in source_pages)
    return clean_source_lines(combined)


def merge_candidate(scored: dict[str, Any], original: dict[str, Any] | None) -> dict[str, Any]:
    merged = dict(original or {})
    merged.update(scored)
    # Preserve useful raw candidate details if scored payload did not copy them.
    if original:
        for key in [
            "title_detected",
            "contacts_detected",
            "web_detected",
            "instagram_detected",
            "towns_detected",
            "visual_pages",
            "weak_text_pages",
            "sponsorship_detection_scope",
            "sponsor_disclosure",
        ]:
            if key not in merged and key in original:
                merged[key] = original[key]
    return merged


def seo_geo_keywords(candidate: dict[str, Any]) -> list[str]:
    title = candidate.get("title", "")
    content_type = candidate.get("content_type", "")
    towns = candidate.get("towns_detected", []) or []
    keywords = [title]
    keywords.extend(towns)
    if content_type == "portrait":
        keywords.extend(["portrait local", "artisanat", "createur local"])
    elif content_type == "publireportage":
        keywords.extend(["adresse locale", "partenaire", "ouest lyonnais"])
    elif content_type == "recipe":
        keywords.extend(["recette", "chef", "gastronomie locale"])
    elif content_type == "place_feature":
        keywords.extend(["nouvelle adresse", "adresse locale", "ouest lyonnais"])
    elif content_type == "event_group":
        keywords.extend(["sorties", "agenda local", "evenements"])
    elif content_type == "trend_group":
        keywords.extend(["inspiration", "tendance", "selection"])
    return [item for item in dict.fromkeys(keyword for keyword in keywords if keyword)]


def sponsor_warning(candidate: dict[str, Any]) -> list[str]:
    warnings = []
    if candidate.get("is_sponsored"):
        warnings.append("Contenu sponsorise / publireportage detecte : ne pas publier comme editorial neutre.")
        warnings.append("Disclosure obligatoire a valider avant toute reprise web ou sociale.")
    elif candidate.get("contains_sponsored_signal"):
        warnings.append("Signal sponsorise detecte dans la zone source : verifier le statut exact avant production.")
    return warnings


def risk_lines(candidate: dict[str, Any]) -> list[str]:
    scores = candidate.get("scores", {})
    lines = []
    for key in [
        "rights_risk_score",
        "contact_risk_score",
        "sponsorship_risk_score",
        "segmentation_risk_score",
        "timeliness_risk_score",
        "validation_effort_score",
    ]:
        if key in scores:
            lines.append(f"{key}: {scores[key]}")
    for warning in candidate.get("candidate_warnings", []) or candidate.get("warnings", []):
        lines.append(f"warning: {warning}")
    return lines or ["Aucun risque specifique detecte par le scoring, mais revue humaine obligatoire."]


def validation_checklist(candidate: dict[str, Any]) -> list[str]:
    items = [
        "Relire les pages source dans le PDF original.",
        "Verifier noms propres, fonctions, lieux et orthographe.",
        "Verifier credits photo et droits de reprise web/social.",
        "Verifier accord de reprise web du contenu papier.",
        "Verifier que le format recommande correspond a la ligne editoriale.",
    ]
    if candidate.get("contacts_detected"):
        items.append("Verifier les coordonnees avant toute publication ; ne pas exposer email/telephone sans accord.")
    if candidate.get("is_sponsored") or candidate.get("contains_sponsored_signal"):
        items.append("Valider le statut sponsorise / partenaire et la mention de disclosure.")
    if candidate.get("priority_tier") == "R":
        items.append("Corriger la segmentation avant tout brief editorial.")
    return items


def build_brief(candidate: dict[str, Any], raw_pages: dict[int, dict[str, Any]], structured_limits: list[str]) -> str:
    title = candidate.get("title", candidate.get("candidate_id", "Sans titre"))
    content_type = candidate.get("content_type", "unknown")
    scores = candidate.get("scores", {})
    source_pages = candidate.get("source_pages", [])
    pages = ", ".join(str(page) for page in source_pages)
    snapshot = source_snapshot(raw_pages, source_pages)
    keywords = seo_geo_keywords(candidate)
    sponsor_warnings = sponsor_warning(candidate)

    lines = [
        f"# Brief — {title}",
        "",
        "## Statut",
        "",
        f"- Candidate ID : `{candidate.get('candidate_id')}`",
        f"- Type : `{content_type}`",
        f"- Tier : `{candidate.get('priority_tier')}`",
        f"- Work queue rank : {candidate.get('work_queue_rank')}",
        f"- Pages source : {pages}",
        f"- Sponsorise : {'oui' if candidate.get('is_sponsored') else 'non'}",
        f"- Signal sponsorise dans la zone : {'oui' if candidate.get('contains_sponsored_signal') else 'non'}",
        f"- Revue humaine : {'obligatoire' if candidate.get('review_required') else 'recommandee'}",
        "",
        "## Scores utiles",
        "",
        f"- Priority score : {scores.get('priority_score')}",
        f"- Content depth : {scores.get('content_depth_score')}",
        f"- Brief suitability : {scores.get('brief_suitability_score')}",
        f"- SEO local : {scores.get('seo_local_score')}",
        f"- Social : {scores.get('social_score')}",
        f"- Commercial : {scores.get('commercial_score')}",
        "",
    ]

    if sponsor_warnings:
        lines.extend(["## Alerte sponsorise", ""])
        for warning in sponsor_warnings:
            lines.append(f"- {warning}")
        lines.append("")

    lines.extend([
        "## Resume source automatique — a relire",
        "",
        "Ce bloc est un extrait structure du texte source. Il ne constitue pas un article.",
        "",
    ])
    if snapshot:
        for line in snapshot:
            lines.append(f"- {line}")
    else:
        lines.append("- Aucun extrait source exploitable detecte automatiquement.")

    lines.extend([
        "",
        "## Angle editorial possible",
        "",
        EDITORIAL_ANGLE_BY_TYPE.get(content_type, "Identifier l angle humain, local et utile avant toute production."),
        "",
        "## Angle SEO / GEO",
        "",
        "Mots-cles et intentions possibles, a valider humainement :",
        "",
    ])
    for keyword in keywords:
        lines.append(f"- {keyword}")

    lines.extend([
        "",
        "## Angle social possible",
        "",
        SOCIAL_ANGLE_BY_TYPE.get(content_type, "Piste sociale a definir apres validation du contenu source et des droits."),
        "",
        "## Format recommande",
        "",
        FORMAT_BY_TYPE.get(content_type, "brief editorial interne"),
        "",
        "## Points a valider",
        "",
    ])
    for item in validation_checklist(candidate):
        lines.append(f"- {item}")

    lines.extend(["", "## Risques", ""])
    for risk in risk_lines(candidate):
        lines.append(f"- {risk}")

    lines.extend(["", "## Limites globales reportees", ""])
    if structured_limits:
        for limit in structured_limits:
            lines.append(f"- {limit}")
    else:
        lines.append("- Aucune limite globale fournie.")

    lines.extend([
        "",
        "## Prochaine action humaine",
        "",
        "Relire les pages source dans le PDF, valider les droits et le statut editorial/sponsorise, puis decider du format de production.",
        "",
        "## Garde-fou",
        "",
        "Ce fichier est un brief interne. Il ne doit pas etre publie tel quel.",
    ])

    return "\n".join(lines) + "\n"


def select_candidates(
    scored: list[dict[str, Any]],
    tier: str,
    max_count: int,
    include: list[str],
    exclude: list[str],
) -> list[dict[str, Any]]:
    include_set = set(include)
    exclude_set = set(exclude)

    selected = [candidate for candidate in scored if candidate.get("priority_tier") == tier]
    selected_ids = {candidate.get("candidate_id") for candidate in selected}

    for candidate in scored:
        if candidate.get("candidate_id") in include_set and candidate.get("candidate_id") not in selected_ids:
            selected.append(candidate)
            selected_ids.add(candidate.get("candidate_id"))

    selected = [candidate for candidate in selected if candidate.get("candidate_id") not in exclude_set]
    selected = sorted(selected, key=lambda item: int(item.get("work_queue_rank", 9999)))

    if max_count > 0:
        selected = selected[:max_count]

    return selected


def build_report(generated: list[dict[str, Any]], out_dir: Path, tier: str, structured_limits: list[str]) -> str:
    sponsored = [item for item in generated if item.get("is_sponsored")]
    contact_warnings = [item for item in generated if item.get("contacts_detected")]

    lines = [
        "# PROOF-01E Brief Report — Issue 39",
        "",
        "## Summary",
        "",
        f"- Briefs generated: {len(generated)}",
        f"- Tier used: {tier}",
        "- Generated artifact type: internal work briefs",
        "- Final articles generated: no",
        "- Final social posts generated: no",
        "- Web enrichment: no",
        "",
        "## Candidates",
        "",
    ]
    for item in generated:
        lines.append(f"- {item['title']} — {item['candidate_id']} — {item['brief_path']}")

    lines.extend(["", "## Sponsor warnings", ""])
    if sponsored:
        for item in sponsored:
            lines.append(f"- {item['title']}")
    else:
        lines.append("- none")

    lines.extend(["", "## Rights/contact warnings", ""])
    if contact_warnings:
        for item in contact_warnings:
            lines.append(f"- {item['title']}: contact signals detected, validate before publication")
    else:
        lines.append("- none detected in selected briefs")

    lines.extend(["", "## Segmentation limits carried forward", ""])
    if structured_limits:
        for limit in structured_limits:
            lines.append(f"- {limit}")
    else:
        lines.append("- none")

    go_checks = {
        "briefs_generated": len(generated) > 0,
        "tier_a_only_requested": tier == "A",
        "brief_index_json_present": True,
        "no_final_articles": True,
        "no_final_social_posts": True,
        "no_web_enrichment": True,
        "source_pages_mentioned": all(item.get("source_pages") for item in generated),
        "sponsor_status_visible": all("is_sponsored" in item for item in generated),
    }

    lines.extend(["", "## Go checks", ""])
    for check, passed in go_checks.items():
        lines.append(f"- [{'x' if passed else ' '}] {check}")

    lines.extend([
        "",
        "## Generated files",
        "",
        f"- {out_dir / 'issue.brief-index.json'}",
        f"- {out_dir / 'proof-01e-brief-report.md'}",
    ])
    for item in generated:
        lines.append(f"- {out_dir / item['brief_path']}")

    lines.extend([
        "",
        "## Recommendation",
        "",
        "Human review before PROOF-01F. Do not generate publishable drafts until briefs are checked.",
        "",
        "## Notes",
        "",
        "These briefs are internal preparation artifacts only.",
    ])

    return "\n".join(lines) + "\n"


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="PROOF-01E local deterministic brief generation")
    parser.add_argument("--scored", required=True, help="Path to issue.scored-candidates.json from PROOF-01D-A.")
    parser.add_argument("--candidates", required=True, help="Path to issue.content-candidates.json from PROOF-01C-A.")
    parser.add_argument("--structured", required=False, help="Optional path to issue.structured.json from PROOF-01C-A.")
    parser.add_argument("--raw", required=True, help="Path to issue.raw.json from PROOF-01B.")
    parser.add_argument("--issue", required=True, type=int, help="Issue number, for example 39.")
    parser.add_argument("--tier", default="A", help="Priority tier to brief. Default: A.")
    parser.add_argument("--max", default=4, type=int, help="Maximum briefs to generate. Default: 4.")
    parser.add_argument("--include", action="append", default=[], help="Candidate ID to include after human decision.")
    parser.add_argument("--exclude", action="append", default=[], help="Candidate ID to exclude after human decision.")
    parser.add_argument("--out", required=True, help="Output directory, for example exports/proof-01e/issue-039.")
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    scored_path = Path(args.scored).expanduser().resolve()
    candidates_path = Path(args.candidates).expanduser().resolve()
    structured_path = Path(args.structured).expanduser().resolve() if args.structured else None
    raw_path = Path(args.raw).expanduser().resolve()
    out_dir = Path(args.out).expanduser().resolve()

    for required_path in [scored_path, candidates_path, raw_path]:
        if not required_path.exists():
            print(f"ERROR: required file not found: {required_path}", file=sys.stderr)
            return 2

    scored_payload = load_json(scored_path)
    candidates_payload = load_json(candidates_path)
    raw = load_json(raw_path)

    if int(scored_payload.get("issue_number", 0)) != args.issue:
        print(f"ERROR: scored issue mismatch: {scored_payload.get('issue_number')} != {args.issue}", file=sys.stderr)
        return 2
    if int(candidates_payload.get("issue_number", 0)) != args.issue:
        print(f"ERROR: candidates issue mismatch: {candidates_payload.get('issue_number')} != {args.issue}", file=sys.stderr)
        return 2
    if int(raw.get("issue_number", 0)) != args.issue:
        print(f"ERROR: raw issue mismatch: {raw.get('issue_number')} != {args.issue}", file=sys.stderr)
        return 2

    structured = None
    if structured_path:
        if not structured_path.exists():
            print(f"ERROR: structured file not found: {structured_path}", file=sys.stderr)
            return 2
        structured = load_json(structured_path)

    raw_pages = page_map(raw)
    original_by_id = {candidate["candidate_id"]: candidate for candidate in candidates_payload.get("candidates", [])}
    scored_candidates = scored_payload.get("scored_candidates", [])
    selected = select_candidates(scored_candidates, args.tier, args.max, args.include, args.exclude)

    out_dir.mkdir(parents=True, exist_ok=True)
    briefs_dir = out_dir / "briefs"
    briefs_dir.mkdir(parents=True, exist_ok=True)

    structured_limits = []
    if structured:
        structured_limits = structured.get("segmentation_limits", [])

    generated = []
    for scored_candidate in selected:
        candidate_id = scored_candidate["candidate_id"]
        candidate = merge_candidate(scored_candidate, original_by_id.get(candidate_id))
        filename = f"{slugify(candidate_id)}.brief.md"
        relative_path = Path("briefs") / filename
        brief_path = out_dir / relative_path
        brief_path.write_text(build_brief(candidate, raw_pages, structured_limits), encoding="utf-8")
        generated.append({
            "candidate_id": candidate_id,
            "title": candidate.get("title"),
            "priority_tier": candidate.get("priority_tier"),
            "work_queue_rank": candidate.get("work_queue_rank"),
            "source_pages": candidate.get("source_pages", []),
            "is_sponsored": candidate.get("is_sponsored", False),
            "contains_sponsored_signal": candidate.get("contains_sponsored_signal", False),
            "contacts_detected": candidate.get("contacts_detected", False),
            "brief_path": str(relative_path).replace("\\", "/"),
        })

    index_payload = {
        "issue_number": args.issue,
        "tier_requested": args.tier,
        "max_requested": args.max,
        "brief_count": len(generated),
        "generation_model": "proof-01e-deterministic-v1",
        "limits": [
            "internal_work_briefs_only",
            "not_final_articles",
            "not_final_social_posts",
            "no_web_enrichment",
            "source_excerpts_redact_contacts",
        ],
        "briefs": generated,
    }

    index_path = out_dir / "issue.brief-index.json"
    report_path = out_dir / "proof-01e-brief-report.md"
    write_json(index_path, index_payload)
    report_path.write_text(build_report(generated, out_dir, args.tier, structured_limits), encoding="utf-8")

    print(f"Wrote {index_path}")
    print(f"Wrote {report_path}")
    for item in generated:
        print(f"Wrote {out_dir / item['brief_path']}")

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
