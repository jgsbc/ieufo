# PROOF-01C — Local segmentation

## Role

This tool consumes the raw extraction produced by PROOF-01B and generates deterministic section and content candidate outputs.

It does not read the original PDF. It does not generate final articles. It does not call Directus, R2, Next.js, Meilisearch or social APIs.

## Input

```text
exports/proof-01b/issue-039/issue.raw.json
```

## Outputs

```text
issue.structured.json
issue.content-candidates.json
proof-01c-segmentation-report.md
```

These outputs are written to the provided output directory and remain local.

## Setup

No extra dependency is required beyond Python 3.11+.

## Run on Windows PowerShell

From the repository root:

```powershell
python tools/proof-01c/segment_issue.py `
  --raw "exports/proof-01b/issue-039/issue.raw.json" `
  --issue 39 `
  --out "exports/proof-01c/issue-039"
```

## What the script does

- Reads `issue.raw.json`.
- Builds section ranges from the issue 39 manifest.
- Detects content candidates using deterministic title hints and page ranges.
- Marks sponsored content as sponsored when detected.
- Adds boundary confidence.
- Lists unclassified pages.
- Writes a segmentation report.

## What it does not do

- no PDF reading ;
- no OCR ;
- no image extraction ;
- no editorial rewrite ;
- no AI generation ;
- no scoring beyond basic confidence ;
- no publication ;
- no infrastructure call.

## After running

Open:

```text
exports/proof-01c/issue-039/proof-01c-segmentation-report.md
```

Paste that report back into the conversation for analysis.
