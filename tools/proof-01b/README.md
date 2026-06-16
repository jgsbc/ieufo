# PROOF-01B — Local raw PDF extraction

## Role

This tool performs the first executable proof for IEUFO.

It reads a local PDF and generates raw page-by-page extraction files. It does not publish content, call Directus, use R2, start Next.js or generate articles.

## Files generated locally

The script writes the following files in the output directory:

```text
issue.raw.json
issue.import-log.json
proof-01b-quality-report.md
```

These generated files should remain local and are ignored by Git by default.

## Setup on Windows PowerShell

From the repository root:

```powershell
python -m venv .venv
.venv\Scripts\activate
pip install -r tools/proof-01b/requirements.txt
```

## Expected local file placement

Place the PDF in a local ignored folder, for example:

```text
samples/039ETAITOUEST_01_68 web.pdf
```

Do not commit this PDF.

## Run

```powershell
python tools/proof-01b/extract_issue_raw.py `
  --pdf "samples/039ETAITOUEST_01_68 web.pdf" `
  --issue 39 `
  --out "exports/proof-01b/issue-039"
```

## What the script checks

- PDF file exists ;
- page count ;
- text extraction page by page ;
- character, word and line counts ;
- simple extraction quality ;
- basic editorial signals ;
- weak text pages ;
- import log ;
- quality report.

## What it does not do

- no OCR ;
- no image extraction ;
- no article segmentation ;
- no AI generation ;
- no Directus ;
- no R2 ;
- no Meilisearch ;
- no publication ;
- no social network integration.

## After running

Open:

```text
exports/proof-01b/issue-039/proof-01b-quality-report.md
```

Paste that report back into the conversation for analysis.
