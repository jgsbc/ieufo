# ADR-001 — Stack cible IEUFO

## Statut

Acceptee pour prototype et MVP v1.

## Contexte

RODEOH Editions souhaite construire une infrastructure hors WordPress pour transformer des magazines papier lourds en actifs numeriques structures : articles, numeros, portraits, lieux, communes, posts sociaux, recherche et reporting.

La stack doit etre :

- suffisamment robuste ;
- maintenable par agents et developpeurs ;
- compatible fichiers lourds ;
- compatible SEO/GEO ;
- accessible a une equipe non technique ;
- progressive ;
- sans autopublication non validee.

## Decision

La stack cible est :

- Cloudflare R2 pour le stockage objet ;
- PostgreSQL pour la base relationnelle ;
- Directus pour le back-office editorial et l API ;
- Next.js App Router pour le site public ;
- Meilisearch pour la recherche ;
- scripts Node.js ou Python pour l automatisation ;
- Google Analytics 4 pour la mesure web v1 ;
- Meta Business Suite pour la programmation Facebook / Instagram v1.

## Justification

### Cloudflare R2

R2 est adapte aux PDF et medias lourds. Il evite de stocker les fichiers dans Git ou dans la base.

### PostgreSQL

PostgreSQL permet de representer proprement les relations entre numeros, articles, lieux, communes, personnes, annonceurs, medias, posts et imports.

### Directus

Directus fournit un back-office pret a l emploi au-dessus de PostgreSQL, avec API, roles, permissions et vues de validation.

### Next.js

Next.js App Router permet de construire un site editorial performant avec des metadonnees dynamiques, des routes propres et une bonne base SEO.

### Meilisearch

Meilisearch apporte une recherche rapide, tolerante aux fautes et facettee, utile pour un corpus editorial local.

### Scripts

Les traitements lourds ou experimentaux restent dans des scripts bornes et testables : ingestion, extraction, classification, scoring, generation, import.

### Google Analytics 4

GA4 est retenu en v1 pour pragmatisme. Ce n est pas open source. Matomo reste une alternative possible.

### Meta Business Suite

La publication sociale reste semi-manuelle au depart. Les API sociales sont exclues de la v1 pour limiter la complexite.

## Alternatives considerees

### Garder WordPress

Avantage : deja en place, equipe potentiellement habituee.

Limite : moins adapte a la chaine data-first, aux gros fichiers, a l automatisation fine et au modele de donnees editorial territorial.

### Payload CMS

Avantage : tres bon choix developpeur, proche de Next.js.

Limite : interface et maintenance potentiellement plus techniques pour une petite equipe non technique.

### Strapi

Avantage : headless CMS connu.

Limite : Directus est plus naturel pour administrer une base SQL existante et construire vite une interface metier.

### Astro au lieu de Next.js

Avantage : tres performant pour contenu statique.

Limite : Next.js est plus flexible pour evoluer vers rendu dynamique, preview, API routes et integrations complexes.

### Matomo au lieu de GA4

Avantage : plus souverain et open source.

Limite : plus de mise en place et de maintenance. Peut devenir une decision ulterieure.

## Consequences positives

- architecture modulaire ;
- donnees separees des fichiers ;
- back-office utilisable ;
- site SEO-friendly ;
- recherche robuste ;
- automatisation progressive ;
- publication sociale controlee ;
- bonne compatibilite avec agents VS Code / Codex.

## Consequences negatives

- plus de pieces techniques qu un WordPress simple ;
- besoin de discipline documentaire ;
- besoin de sauvegardes ;
- besoin de surveiller les couts IA / hebergement ;
- besoin de securiser Directus et R2 ;
- besoin de former l equipe.

## Invariants associes

- aucun fichier lourd dans Git ;
- aucun secret dans Git ;
- validation humaine obligatoire ;
- publication sociale semi-automatique seulement ;
- Directus n execute pas les traitements lourds ;
- les scripts doivent etre journalises ;
- les contenus doivent conserver leur source.

## Criteres de revision

Cette decision doit etre revisee si :

- les PDF ne sont pas extractibles correctement ;
- Directus devient trop complexe pour l equipe ;
- Next.js ajoute trop de maintenance ;
- Meilisearch n apporte pas de valeur claire ;
- GA4 devient incompatible avec les exigences de confidentialite ;
- les couts ou la maintenance depassent le benefice.
