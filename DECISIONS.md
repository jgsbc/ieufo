# DECISIONS.md — Journal des décisions RODEOH / IEUFO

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

### D-011 — Dépôt directeur RODEOH et corporate R0 indépendant

**Acceptée par JG au gate G1 le 25 novembre 2026**, dans le périmètre documentaire INIT-01. Preuve : message utilisateur « je valide, continue » après remise du rapport INIT-00 ; [registre G1 et provenance](docs/06-operations/RODEOH_R0.md). Réception locale G1b acceptée ensuite par le message « continue » ; aucune livraison Git ni approbation métier déduite. WEB-DESIGN-01 est le lot PLAN / UX courant ; G2 reste en attente.

Le dépôt privé `jgsbc/ieufo` conserve son nom technique et son historique et devient le dépôt directeur RODEOH. [ADR-009](docs/01-architecture/adr/ADR-009-rodeoh-corporate-r0.md) autorise la préparation d'un corporate Next.js/TypeScript à export statique, indépendant de la stack média. Aucun code dans INIT-01 ; G1b puis G2 restent obligatoires avant WEB-BUILD, G3/G4 avant publication, G5 avant production commerciale.

D-001 à D-010 et ADR-001 ne sont ni annulés ni déclarés satisfaits. La preuve des trois PDF demeure préalable à l'infrastructure éditoriale complète. Le corporate ne déclenche pas cette infrastructure : pas de CMS/DB/ERP/worker/JGOS, de collecte réelle, de tracker ou d'accès public aux données privées.

Le backlog canonique est `docs/06-operations/BACKLOG_DIRECTEUR.csv` : 126 IDs conservés, SEC-03 ajouté comme preuve requise pour WEB-09, AUT-02 clarifié et GOV-00 repris en REVIEW. Les phases IEUFO restent distinctes. La réduction optionnelle de la dépendance R0-13 n'est pas appliquée sans choix explicite.

Aucun renommage/transfert/publicisation du dépôt, achat, réglage GitHub, commit, push, PR, merge ou déploiement n'est autorisé implicitement. Le repli local s'applique tant que la voie Pages n'est pas qualifiée. Aucun accord RODEOH sur offre, droit ou publication n'est attribué par cette décision.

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

### P-008 — Arbitrages RODEOH différés, sans changement de stack

Payload vs Directus (D-004), recherche PG vs Meilisearch (D-006), stockage dérivé/Drive vs périmètre R2 (D-002), mesure de production vs GA4 (D-007) : chaque évolution exige preuve et ADR explicitant sa portée. CRM/ERP intégré, Dolibarr ou transition Excel : décision après P3 et coût/usage/droits vérifiés. Aucun choix forcé par R0.

### P-009 — Voie de recette et autorité de publication

Plan Pages exact, conditions d'usage, URL/basePath, visibilité, budget éventuel, identité légale et responsables habilités restent à confirmer. Source privée ne signifie pas site privé. Une voie de diffusion distincte nécessite son accord spécifique ; WordPress reste soumis à G-WP. Voir le [registre R0](docs/06-operations/RODEOH_R0.md).

## ADR a creer ou completer

- ADR-001 — Stack cible.
- ADR-002 — Stockage R2 et politique fichiers.
- ADR-003 — Directus vs backend custom.
- ADR-004 — Next.js frontend.
- ADR-005 — Meilisearch.
- ADR-006 — Social sans API en v1.
- ADR-007 — GA4 vs Matomo.
- ADR-008 — Migration WordPress.
- [ADR-009 — Périmètre RODEOH et corporate R0 indépendant](docs/01-architecture/adr/ADR-009-rodeoh-corporate-r0.md) — accepté G1, patch reçu localement à G1b ; G2 en attente.

## Regle de decision

Toute decision structurante doit preciser :

- contexte ;
- decision ;
- alternatives ;
- consequences positives ;
- consequences negatives ;
- criteres de revision.
