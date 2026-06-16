# PROOF-01D — Local scoring and prioritization

## Role

This tool consumes PROOF-01C-A candidates and produces deterministic scoring and prioritization outputs.

It does not generate editorial content, social posts, web pages or enriched data.

## Inputs

Required:

```text
exports/proof-01c/issue-039/issue.content-candidates.json
```

Recommended:

```text
exports/proof-01c/issue-039/issue.structured.json
```

## Outputs

```text
issue.scored-candidates.json
proof-01d-scoring-report.md
```

These generated files remain local and are ignored by Git by default.

## Setup

No extra dependency is required beyond Python 3.11+.

## Run on Windows PowerShell

From the repository root:

```powershell
python tools/proof-01d/score_candidates.py `
  --candidates "exports/proof-01c/issue-039/issue.content-candidates.json" `
  --structured "exports/proof-01c/issue-039/issue.structured.json" `
  --issue 39 `
  --out "exports/proof-01d/issue-039"
```

## What the script does

- Reads content candidates.
- Scores editorial, SEO, GEO, social, LinkedIn, commercial and evergreen potential.
- Scores rights, contact, sponsorship, segmentation and timeliness risks.
- Scores validation effort and publication readiness.
- Computes a global priority score.
- Assigns a priority tier.
- Explains the scoring in plain reasons.
- Produces a short decision report.

## What it does not do

- no article writing ;
- no social post writing ;
- no social pack ;
- no internet enrichment ;
- no PDF reading ;
- no image extraction ;
- no Directus ;
- no R2 ;
- no Next.js ;
- no Meilisearch ;
- no mutation of segmentation.

## After running

Open:

```text
exports/proof-01d/issue-039/proof-01d-scoring-report.md
```

Paste that report back into the conversation for analysis.
