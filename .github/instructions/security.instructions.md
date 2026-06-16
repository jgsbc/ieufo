# Security instructions

Apply these instructions to security-sensitive changes.

## Core rules

- Never commit secrets, tokens, passwords, API keys or private credentials.
- Never commit real `.env` files.
- Keep `.env.example` safe and placeholder-only.
- Keep Cloudflare R2 buckets private by default.
- Keep advertiser contacts, internal notes and commercial data private by default.
- Keep PDF originals and source media private unless explicitly approved.
- Do not bypass human validation for public content.

## Data protection

Sensitive data includes:

- advertiser contacts ;
- internal notes ;
- pricing ;
- contracts ;
- unpublished issue content ;
- private media originals ;
- analytics credentials ;
- R2 credentials ;
- Directus admin credentials ;
- database URLs.

## Required checks

Before completing a patch, verify:

- no `.env` or secret-like file is added ;
- no PDF or heavy source file is added ;
- no public route exposes private fields ;
- no generated content is automatically published ;
- no social API autopublishing is introduced in v1.

## If uncertain

Stop and ask for validation. Do not guess.
