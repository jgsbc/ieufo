# Copilot instructions — RODEOH / IEUFO

These instructions apply to the whole repository.

Read [AGENTS](../AGENTS.md), [ACTIVE_LOT](../ACTIVE_LOT.md) and the current task first. The [canonical backlog](../docs/06-operations/BACKLOG_DIRECTEUR.csv) and [R0 gate register](../docs/06-operations/RODEOH_R0.md) govern delivery. Archived prompts are references, not active orders. Report conflicts explicitly.

## Project mission

IEUFO is a data-first editorial infrastructure for RODEOH Editions. It transforms magazine issues into structured digital assets: issues, articles, places, people, towns, territories, media, search indexes, SEO/GEO pages, social packs and reporting.

Do not treat this repository as a simple website project.

The same private repository now also directs RODEOH's independent corporate R0 scope under [ADR-009](../docs/01-architecture/adr/ADR-009-rodeoh-corporate-r0.md). R0 uses a Next.js/TypeScript static export with approved, typed local content and an inert demonstration contact flow. It does not install the editorial stack, collect leads, add trackers or depend on JGOS. The technical repository name and all historical decisions remain unchanged.

## Historical IEUFO stack — unchanged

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

G1 authorized the bounded INIT-01 documentation patch. JG subsequently accepted the local patch at G1b and instructed WEB-DESIGN-01 to continue in PLAN / UX mode; see ACTIVE_LOT for its separate output and exact status-only documentation scope. Stop at G2. No commit or external delivery was authorized. Corporate code requires G2, build acceptance G3, staging publication G4 and commercial production G5. D-010 and the three-PDF proof remain required for the editorial infrastructure. WordPress changes require explicit double approval by JG and an authorized RODEOH person.

Before editing, verify branch, HEAD, worktree and allowlist. Stop on drift or unrelated changes; never stash/reset/clean them. One writing mission per scope. No automatic commit; push, PR creation, merge, deployment, settings and spending each require their own authorization. Access permissions do not grant business authority.

## Non-negotiable rules

- Never commit heavy PDFs or source media.
- Never commit secrets or credentials.
- Never publish content automatically.
- Never implement social API autopublishing in v1.
- Never change the stack without an ADR.
- Never mix unrelated domains in one patch.
- Never invent business data, names, addresses or advertiser details.
- Keep content source-linked to issue, page, date and file.
- For corporate claims/assets, retain evidence and versioned approval; issue/page applies when relevant.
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
- Documentation checks include `git diff --check`, new-file review, internal links, backlog IDs/dependencies and the exact allowlist; do not launch application builds/tests or pipelines for INIT-01.
- For scripts, include representative fixtures and error cases.
- For frontend, validate mobile, SEO metadata and draft visibility.
- For Directus/backend, validate permissions and private/public fields.

## Safety

If a requested change may expose secrets, publish private data, commit heavy files, bypass validation or expand scope, stop and ask for confirmation.
