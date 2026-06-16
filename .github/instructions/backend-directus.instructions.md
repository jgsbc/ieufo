# Backend / Directus instructions

Apply these instructions to Directus, PostgreSQL and backend schema work.

## Backend role

PostgreSQL and Directus are the structured source of truth for editorial data.

R2 stores files. PostgreSQL stores metadata and relations.

## Core entities

Respect the target model:

- issues ;
- articles ;
- media_assets ;
- towns ;
- territories ;
- places ;
- people ;
- advertisers ;
- social_posts ;
- import_runs ;
- content_scores.

## Required principles

- Private by default for advertiser data.
- Public visibility must be explicit.
- Every public content item must have a status.
- Every media item must have rights status.
- Every imported content item must keep its source issue and page references.
- Scripts should write through documented imports, not invisible manual mutations.

## Statuses

Use explicit workflow statuses such as:

- draft ;
- imported ;
- to_review ;
- validated ;
- published ;
- archived ;
- ignored.

## Forbidden

- Do not expose internal advertiser fields publicly.
- Do not put file blobs in PostgreSQL.
- Do not create schema changes without updating docs.
- Do not use Directus Flows for heavy PDF processing in v1.
- Do not publish generated content automatically.
