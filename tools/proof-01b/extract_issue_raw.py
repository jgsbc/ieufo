#!/usr/bin/env python3
"""PROOF-01B — local raw PDF extraction.

This script reads a local PDF and generates proof outputs:
- issue.raw.json
- issue.import-log.json
- proof-01b-quality-report.md

It does not publish content, call external infrastructure, extract images or run OCR.
"""

from __future__ import annotations

import argparse
import json
import re
import sys
import unicodedata
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

from pypdf import PdfReader


EXPECTED_SECTIONS = {
    "section-en-tete-a-tete": ["en tete a tete", "en tete- a- tete"],
    "section-a-vol-d-oiseau": ["a vol d oiseau"],
    "section-coup-de-fourchette": ["coup de fourchette"],
    "section-merci-pour-l-adresse": ["merci pour l adresse"],
    "section-envie-de-sortir": ["envie de sortir"],
    "section-s-inspirer": ["s inspirer"],
}

SIGNAL_PATTERNS = {
    "toc": ["sommaire"],
    "editorial": ["edito"],
    "masthead": [
        "rodeoh editions",
        "directrices de publication",
        "redactrice en chef",
        "depot legal",
        "issn",
        "distribution",
    ],
    "sponsored_content": ["publireportage"],
    "web_presence": ["www.", "http://", "https://"],
    "instagram_presence": ["instagram", "@"],
}

PHONE_RE = re.compile(r"\b0[1-9](?:[\s.\-]?\d{2}){4}\b")
MAIL_RE = re.compile(r"[A-Z0-9._%+\-]+@[A-Z0-9.\-]+\.[A-Z]{2,}", re.IGNORECASE)
WORD_RE = re.compile(r"\b\w+\b", re.UNICODE)


def utc_now_iso() -> str:
    return datetime.now(timezone.utc).replace(microsecond=0).isoformat()


def normalize_text(value: str) -> str:
    """Return a lowercase accent-free string suitable for simple matching."""
    normalized = unicodedata.normalize("NFKD", value)
    asciiish = "".join(char for char in normalized if not unicodedata.combining(char))
    asciiish = asciiish.lower()
    asciiish = asciiish.replace("’", " ").replace("'", " ")
    asciiish = re.sub(r"[^a-z0-9@./:\-]+", " ", asciiish)
    return re.sub(r"\s+", " ", asciiish).strip()


def text_quality(char_count: int, word_count: int) -> str:
    if char_count == 0:
        return "empty"
    if char_count < 250 or word_count < 40:
        return "low"
    if char_count < 1000 or word_count < 150:
        return "medium"
    return "high"


def detect_signals(raw_text: str, page_number: int) -> list[str]:
    normalized = normalize_text(raw_text)
    signals: list[str] = []

    if page_number == 1 and ("n 39" in normalized or "n39" in normalized or "juin 2026" in normalized):
        signals.append("cover")

    for signal, patterns in SIGNAL_PATTERNS.items():
        if any(pattern in normalized for pattern in patterns):
            signals.append(signal)

    for section_signal, patterns in EXPECTED_SECTIONS.items():
        if any(pattern in normalized for pattern in patterns):
            signals.append(section_signal)

    if PHONE_RE.search(raw_text) or MAIL_RE.search(raw_text):
        signals.append("printed_contact_signal")

    return sorted(set(signals))


def build_page_record(page_number: int, raw_text: str) -> dict[str, Any]:
    clean_text = raw_text.strip()
    char_count = len(clean_text)
    words = WORD_RE.findall(clean_text)
    word_count = len(words)
    line_count = len([line for line in clean_text.splitlines() if line.strip()])
    quality = text_quality(char_count=char_count, word_count=word_count)
    signals = detect_signals(clean_text, page_number=page_number)

    visual_page = quality in {"empty", "low"} and char_count < 350
    warnings: list[str] = []

    if quality == "empty":
        warnings.append("empty_text")
    elif visual_page:
        warnings.append("visual_page_low_text")

    if "sponsored_content" in signals:
        warnings.append("sponsored_content_detected")
    if "printed_contact_signal" in signals:
        warnings.append("printed_contact_signal_detected")

    return {
        "page_number": page_number,
        "raw_text": clean_text,
        "char_count": char_count,
        "word_count": word_count,
        "line_count": line_count,
        "text_extraction_quality": quality,
        "visual_page": visual_page,
        "detected_signals": signals,
        "warnings": warnings,
    }


def read_pdf_pages(pdf_path: Path) -> tuple[int, list[dict[str, Any]]]:
    reader = PdfReader(str(pdf_path))

    if reader.is_encrypted:
        try:
            reader.decrypt("")
        except Exception as exc:  # noqa: BLE001
            raise RuntimeError("PDF is encrypted and could not be opened with an empty password.") from exc

    page_count = len(reader.pages)
    records: list[dict[str, Any]] = []

    for index, page in enumerate(reader.pages, start=1):
        try:
            raw_text = page.extract_text() or ""
        except Exception as exc:  # noqa: BLE001
            raw_text = ""
            record = build_page_record(page_number=index, raw_text=raw_text)
            record["warnings"].append(f"text_extraction_failed: {exc.__class__.__name__}")
            records.append(record)
            continue

        records.append(build_page_record(page_number=index, raw_text=raw_text))

    return page_count, records


def summarize(issue_number: int, page_count: int, pages: list[dict[str, Any]]) -> dict[str, Any]:
    all_signals = sorted({signal for page in pages for signal in page["detected_signals"]})
    all_warnings = [warning for page in pages for warning in page["warnings"]]
    section_signals = sorted(signal for signal in all_signals if signal.startswith("section-"))

    pages_by_quality: dict[str, int] = {"empty": 0, "low": 0, "medium": 0, "high": 0}
    for page in pages:
        pages_by_quality[page["text_extraction_quality"]] += 1

    return {
        "issue_number": issue_number,
        "page_count_detected": page_count,
        "pages_with_text": sum(1 for page in pages if page["char_count"] > 0),
        "pages_visual_or_low_text": sum(1 for page in pages if page["visual_page"]),
        "pages_by_quality": pages_by_quality,
        "signals_detected": all_signals,
        "sections_detected": section_signals,
        "sections_detected_count": len(section_signals),
        "toc_detected": "toc" in all_signals,
        "masthead_detected": "masthead" in all_signals,
        "sponsored_content_detected": "sponsored_content" in all_signals,
        "printed_contact_signal_detected": "printed_contact_signal" in all_signals,
        "warnings_count": len(all_warnings),
    }


def write_json(path: Path, payload: dict[str, Any]) -> None:
    path.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def build_report(summary: dict[str, Any], output_files: dict[str, str], expected_pages: int | None) -> str:
    expected = expected_pages or "not specified"
    go_checks = {
        "pages_detected_expected": expected_pages is None or summary["page_count_detected"] == expected_pages,
        "toc_detected": summary["toc_detected"],
        "sections_at_least_5": summary["sections_detected_count"] >= 5,
        "sponsored_content_detected": summary["sponsored_content_detected"],
        "report_generated": True,
    }
    go = all(go_checks.values())

    lines = [
        f"# PROOF-01B Quality Report — Issue {summary['issue_number']}",
        "",
        "## Summary",
        "",
        f"- Pages detected: {summary['page_count_detected']} / expected {expected}",
        f"- Pages with extracted text: {summary['pages_with_text']}",
        f"- Visual or weak-text pages: {summary['pages_visual_or_low_text']}",
        f"- TOC detected: {'yes' if summary['toc_detected'] else 'no'}",
        f"- Masthead detected: {'yes' if summary['masthead_detected'] else 'no'}",
        f"- Sponsored content signal detected: {'yes' if summary['sponsored_content_detected'] else 'no'}",
        f"- Printed contact signal detected: {'yes' if summary['printed_contact_signal_detected'] else 'no'}",
        f"- Sections detected: {summary['sections_detected_count']}",
        f"- Warnings count: {summary['warnings_count']}",
        "",
        "## Text quality",
        "",
    ]

    for quality, count in summary["pages_by_quality"].items():
        lines.append(f"- {quality}: {count}")

    lines.extend([
        "",
        "## Sections detected",
        "",
    ])
    if summary["sections_detected"]:
        lines.extend(f"- {section}" for section in summary["sections_detected"])
    else:
        lines.append("- none")

    lines.extend([
        "",
        "## Signals detected",
        "",
    ])
    if summary["signals_detected"]:
        lines.extend(f"- {signal}" for signal in summary["signals_detected"])
    else:
        lines.append("- none")

    lines.extend([
        "",
        "## Output files",
        "",
    ])
    for label, filepath in output_files.items():
        lines.append(f"- {label}: `{filepath}`")

    lines.extend([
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
        "GO to PROOF-01C segmentation." if go else "NO-GO temporary: inspect extraction quality before segmentation.",
        "",
        "## Notes",
        "",
        "This proof does not run OCR, extract images, segment full articles or publish content.",
    ])

    return "\n".join(lines) + "\n"


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="PROOF-01B local raw PDF extraction")
    parser.add_argument("--pdf", required=True, help="Local path to the PDF file. Keep it outside Git.")
    parser.add_argument("--issue", required=True, type=int, help="Issue number, for example 39.")
    parser.add_argument("--out", required=True, help="Output directory, for example exports/proof-01b/issue-039.")
    parser.add_argument("--expected-pages", type=int, default=68, help="Expected page count. Default: 68.")
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    pdf_path = Path(args.pdf).expanduser().resolve()
    out_dir = Path(args.out).expanduser().resolve()
    started_at = utc_now_iso()

    if not pdf_path.exists():
        print(f"ERROR: PDF file not found: {pdf_path}", file=sys.stderr)
        return 2
    if not pdf_path.is_file():
        print(f"ERROR: PDF path is not a file: {pdf_path}", file=sys.stderr)
        return 2

    out_dir.mkdir(parents=True, exist_ok=True)

    try:
        page_count, pages = read_pdf_pages(pdf_path)
        summary = summarize(issue_number=args.issue, page_count=page_count, pages=pages)
        status = "success_with_warnings" if summary["warnings_count"] else "success"
        errors: list[str] = []
    except Exception as exc:  # noqa: BLE001
        page_count = 0
        pages = []
        summary = {
            "issue_number": args.issue,
            "page_count_detected": 0,
            "pages_with_text": 0,
            "pages_visual_or_low_text": 0,
            "pages_by_quality": {"empty": 0, "low": 0, "medium": 0, "high": 0},
            "signals_detected": [],
            "sections_detected": [],
            "sections_detected_count": 0,
            "toc_detected": False,
            "masthead_detected": False,
            "sponsored_content_detected": False,
            "printed_contact_signal_detected": False,
            "warnings_count": 0,
        }
        status = "failed"
        errors = [f"{exc.__class__.__name__}: {exc}"]

    finished_at = utc_now_iso()

    raw_payload = {
        "issue_number": args.issue,
        "source_pdf": {
            "path": "local_only",
            "filename": pdf_path.name,
            "git_storage_allowed": False,
        },
        "page_count": page_count,
        "expected_pages": args.expected_pages,
        "pages": pages,
        "summary": summary,
    }

    import_log = {
        "run_id": f"proof-01b-issue-{args.issue}",
        "status": status,
        "source_file_policy": "local_only_not_in_git",
        "started_at": started_at,
        "finished_at": finished_at,
        "issue_number": args.issue,
        "source_filename": pdf_path.name,
        "pages_detected": page_count,
        "expected_pages": args.expected_pages,
        "pages_with_text": summary["pages_with_text"],
        "sections_detected_count": summary["sections_detected_count"],
        "warnings_count": summary["warnings_count"],
        "errors_count": len(errors),
        "errors": errors,
    }

    raw_path = out_dir / "issue.raw.json"
    log_path = out_dir / "issue.import-log.json"
    report_path = out_dir / "proof-01b-quality-report.md"

    write_json(raw_path, raw_payload)
    write_json(log_path, import_log)

    report = build_report(
        summary=summary,
        expected_pages=args.expected_pages,
        output_files={
            "raw": str(raw_path),
            "import_log": str(log_path),
            "quality_report": str(report_path),
        },
    )
    report_path.write_text(report, encoding="utf-8")

    print(f"Wrote {raw_path}")
    print(f"Wrote {log_path}")
    print(f"Wrote {report_path}")

    return 0 if status != "failed" else 1


if __name__ == "__main__":
    raise SystemExit(main())
