# Frontend instructions

Apply these instructions to frontend work.

## Scope and authority

[ADR-009](../../docs/01-architecture/adr/ADR-009-rodeoh-corporate-r0.md) separates corporate R0 from the historical IEUFO media frontend. Read [ACTIVE_LOT](../../ACTIVE_LOT.md) and [R0 gates](../../docs/06-operations/RODEOH_R0.md). INIT-01 contains no frontend code. WEB-BUILD requires G1b followed by G2; publishing requires G3/G4, production G5.

## Corporate R0

- Next.js App Router / TypeScript static export with approved typed local content; no DB/CMS, server POST/Server Actions, external lead transport, tracker or runtime Drive/WordPress access.
- Local content is the approved corporate publication source for this bounded scope, with evidence and rights recorded. It is not a CRM or editorial database. Do not scatter invented business claims through components.
- Use the responsive reference approved at G2 and only the minimal styling/components required; do not introduce a library/design system by default.
- Recette fails closed: noindex in every HTML including 404, no production sitemap submitted, no real mailto or lead storage; fictitious demonstration values and visible simulated success/error states.
- Verify the actual basePath for links, images, OG and direct route access; changing it requires a new build and affected approval. Noindex is not confidentiality.
- Artifact allowlist: approved web derivatives, no private sources, heavy PDF, unauthorized font or secret. No deployment from a PR.

## Historical media target stack — unchanged

- Next.js App Router.
- TypeScript.
- Tailwind CSS.
- Component-based editorial UI.
- shadcn/ui or equivalent may be used once validated.

## Historical media frontend role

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

## Historical media initial templates

Prioritize:

1. Home.
2. Issue list.
3. Issue detail.
4. Article detail.
5. Place / bonne adresse detail.
6. Search.

## Forbidden

- Do not invent API contracts.
- Do not hardcode real private business data or unapproved claims; approved corporate publication content follows the R0 contract above.
- For media, do not implement final design before the editorial vertical slice is validated. For corporate, G2 supplies the approved design before WEB-BUILD.
- Do not add heavy media to the repo.
- Do not expose private advertiser fields.
