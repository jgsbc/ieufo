# Frontend instructions

Apply these instructions to frontend work.

## Target stack

- Next.js App Router.
- TypeScript.
- Tailwind CSS.
- Component-based editorial UI.
- shadcn/ui or equivalent may be used once validated.

## Frontend role

The frontend displays structured data. It must not become the source of truth.

Data comes from Directus / API / typed fixtures during early proofs.

## Required page qualities

Every public page should consider:

- mobile-first layout ;
- accessible markup ;
- clear H1 ;
- dynamic title and meta description ;
- OpenGraph image and description ;
- source links to issue / date / territory where relevant ;
- internal links ;
- no draft content visible publicly.

## Initial templates

Prioritize:

1. Home.
2. Issue list.
3. Issue detail.
4. Article detail.
5. Place / bonne adresse detail.
6. Search.

## Forbidden

- Do not invent API contracts.
- Do not hardcode real business data.
- Do not implement final design before the vertical slice is validated.
- Do not add heavy media to the repo.
- Do not expose private advertiser fields.
