# PROOF-01E — Local brief generation

## Role

This tool consumes the Tier A candidates scored by PROOF-01D-A and generates internal work briefs.

A brief is not a final article, not a final social post and not a publication-ready artifact.

## Inputs

Required:

```text
exports/proof-01d/issue-039/issue.scored-candidates.json
exports/proof-01c/issue-039/issue.content-candidates.json
exports/proof-01b/issue-039/issue.raw.json
```

Recommended:

```text
exports/proof-01c/issue-039/issue.structured.json
```

## Outputs

```text
briefs/*.brief.md
issue.brief-index.json
proof-01e-brief-report.md
```

These generated files remain local and are ignored by Git by default.

## Setup

No extra dependency is required beyond Python 3.11+.

## Run on Windows PowerShell

From the repository root:

```powershell
python tools/proof-01e/generate_briefs.py `
  --scored "exports/proof-01d/issue-039/issue.scored-candidates.json" `
  --candidates "exports/proof-01c/issue-039/issue.content-candidates.json" `
  --structured "exports/proof-01c/issue-039/issue.structured.json" `
  --raw "exports/proof-01b/issue-039/issue.raw.json" `
  --issue 39 `
  --tier A `
  --max 4 `
  --out "exports/proof-01e/issue-039"
```

## Optional overrides

```powershell
--include candidate-bol-d-air
--exclude candidate-pienu
```

Use overrides only after a human editorial decision.

## What the script does

- Selects Tier A candidates by work queue rank.
- Reads source pages from `issue.raw.json`.
- Generates one internal brief per candidate.
- Masks phone numbers and email addresses in source excerpts.
- Adds sponsor, rights, contact and segmentation warnings.
- Produces an index JSON and a short report.

## What it does not do

- no final article ;
- no final social post ;
- no final newsletter ;
- no SEO title or slug finalization ;
- no internet enrichment ;
- no publication ;
- no Directus ;
- no R2 ;
- no Next.js ;
- no Meilisearch.

## After running

Open:

```text
exports/proof-01e/issue-039/proof-01e-brief-report.md
```

Then inspect the files in:

```text
exports/proof-01e/issue-039/briefs/
```
