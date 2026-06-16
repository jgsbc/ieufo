# DECISIONS.md — Journal des decisions IEUFO

Ce fichier centralise les decisions validees, les decisions en attente et les arbitrages qui devront etre documentes dans des ADR.

## Decisions validees

### D-001 — Sortie de WordPress comme socle cible

Le projet cible une infrastructure hors WordPress.

WordPress peut rester une source historique ou une solution de coexistence temporaire, mais la cible est une architecture dediee : R2, PostgreSQL, Directus, Next.js, Meilisearch, scripts.

### D-002 — Cloudflare R2 pour les fichiers lourds

Cloudflare R2 est retenu pour stocker :

- PDF originaux ;
- PDF web optimises ;
- couvertures ;
- images ;
- thumbnails ;
- exports JSON.

Regle : aucun PDF lourd ou media source ne doit etre stocke dans Git.

### D-003 — PostgreSQL comme base principale

PostgreSQL est retenu comme source de verite relationnelle pour les donnees structurees.

### D-004 — Directus comme back-office editorial

Directus est retenu pour fournir :

- interface admin ;
- API ;
- roles ;
- permissions ;
- workflows de validation ;
- gestion des collections editoriales.

### D-005 — Next.js comme frontend public

Next.js App Router est retenu pour le site public.

Objectifs :

- performance ;
- SEO dynamique ;
- pages editoriales ;
- routes articles / numeros / communes / lieux ;
- evolutivite.

### D-006 — Meilisearch pour la recherche

Meilisearch est retenu pour la recherche full-text, les filtres et les facettes.

### D-007 — Google Analytics 4 en v1

GA4 est retenu pour la mesure web v1 par pragmatisme.

Note : GA4 n est pas open source. Matomo reste une alternative possible si la souverainete analytique devient prioritaire.

### D-008 — Generation sociale semi-automatique

Le projet genere des posts et calendriers sociaux, mais ne publie pas automatiquement en v1.

Facebook et Instagram seront programmes via Meta Business Suite au depart.

### D-009 — Validation humaine obligatoire

Aucun contenu public ne doit etre publie sans validation humaine.

### D-010 — Preuve avant infrastructure complete

Le projet doit d abord prouver le pipeline avec 3 numeros tests avant de construire l infrastructure complete.

## Decisions en attente

### P-001 — Nom de domaine cible

A definir : domaine principal, sous-domaine beta, coexistence avec site actuel.

### P-002 — Niveau de migration WordPress

A definir : migration totale, coexistence temporaire, redirections, conservation de certaines pages.

### P-003 — Conservation de Calameo

A definir : conservation comme lecteur externe, remplacement progressif ou usage mixte.

### P-004 — Politique de publication des archives

A definir : tous les numeros, seulement les recents, ou traitement par priorite.

### P-005 — Budget IA / hebergement

A definir : enveloppe mensuelle acceptable pour IA, stockage, hebergement, recherche.

### P-006 — Mode d hebergement Directus / PostgreSQL

A definir : VPS, PaaS, local + staging, ou autre.

### P-007 — Matomo vs GA4

A definir plus tard selon exigences de souverainete et RGPD.

## ADR a creer ou completer

- ADR-001 — Stack cible.
- ADR-002 — Stockage R2 et politique fichiers.
- ADR-003 — Directus vs backend custom.
- ADR-004 — Next.js frontend.
- ADR-005 — Meilisearch.
- ADR-006 — Social sans API en v1.
- ADR-007 — GA4 vs Matomo.
- ADR-008 — Migration WordPress.

## Regle de decision

Toute decision structurante doit preciser :

- contexte ;
- decision ;
- alternatives ;
- consequences positives ;
- consequences negatives ;
- criteres de revision.
