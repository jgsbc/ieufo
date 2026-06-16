# Copilot instructions — IEUFO

These instructions apply to the whole repository.

## Project mission

IEUFO is a data-first editorial infrastructure for RODEOH Editions. It transforms magazine issues into structured digital assets: issues, articles, places, people, towns, territories, media, search indexes, SEO/GEO pages, social packs and reporting.

Do not treat this repository as a simple website project.

## Validated stack

- Cloudflare R2 for PDFs and media storage.
- PostgreSQL for relational data.
- Directus for editorial back-office and API.
- Next.js App Router for the public website.
- Meilisearch for search.
- Node.js or Python scripts for automation.
- Google Analytics 4 for v1 analytics.
- Meta Business Suite for Facebook/Instagram scheduling in v1.

## Mandatory workflow

Before writing code or docs, follow:

1. Audit read-only.
2. Propose a scoped plan.
3. Wait for validation.
4. Apply a minimal patch.
5. Run relevant checks or explain why not applicable.
6. Summarize changed files, validation and risks.

## Non-negotiable rules

- Never commit heavy PDFs or source media.
- Never commit secrets or credentials.
- Never publish content automatically.
- Never implement social API autopublishing in v1.
- Never change the stack without an ADR.
- Never mix unrelated domains in one patch.
- Never invent business data, names, addresses or advertiser details.
- Keep content source-linked to issue, page, date and file.
- Keep advertiser data private by default.
- Preserve human validation before public publication.

## Coding principles

- Prefer small, typed, explicit modules.
- Prefer readable code over clever abstractions.
- Avoid broad refactors.
- Add logs for scripts that process files or imports.
- Make errors actionable.
- Keep generated outputs out of Git unless they are small fixtures explicitly approved.
- Use environment variables for configuration.
- Keep `.env.example` safe and secret-free.

## Documentation principles

- Separate facts, decisions, hypotheses and open questions.
- Put architecture decisions in ADR files.
- Keep operational steps reproducible.
- Add acceptance criteria to every implementation plan.

## Testing principles

- Every lot should define how it is validated.
- For documentation-only changes, run no code but check consistency.
- For scripts, include representative fixtures and error cases.
- For frontend, validate mobile, SEO metadata and draft visibility.
- For Directus/backend, validate permissions and private/public fields.

## Safety

If a requested change may expose secrets, publish private data, commit heavy files, bypass validation or expand scope, stop and ask for confirmation.
