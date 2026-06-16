# ROADMAP.md — Feuille de route IEUFO

## Principe general

La roadmap suit une logique de preuve avant construction durable.

On ne construit pas toute l infrastructure avant d avoir verifie :

1. que les PDF sont exploitables ;
2. que le modele de donnees represente bien le metier ;
3. que la validation humaine reste courte ;
4. que le frontend apporte une vraie valeur ;
5. que la recherche aide vraiment ;
6. que les social packs font gagner du temps.

## Phase ARCH-00 — Architecture Validation Plan

Statut : en cours.

Objectif : poser la doctrine agents, les decisions de stack, les invariants et les preuves obligatoires avant tout code applicatif.

Livrables :

- AGENTS.md ;
- PROJECT.md ;
- ROADMAP.md ;
- DECISIONS.md ;
- docs/01-architecture/architecture-validation-plan.md ;
- docs/01-architecture/adr/ADR-001-stack.md ;
- docs/08-agent-playbooks/task-template.md.

Critere de sortie : un agent doit comprendre quoi construire, quoi ne pas construire, comment travailler et comment prouver la validite de l architecture.

## Phase PROOF-01 — Preuve PDF et JSON pivot

Objectif : traiter 3 numeros tests avant de construire l infrastructure durable.

Numeros tests souhaites :

- un numero recent ;
- un numero ancien ;
- un numero complexe avec beaucoup de formats.

Livrables :

- extraction texte ;
- JSON brut ;
- JSON structure ;
- detection des articles ;
- detection des communes, lieux, personnes ;
- scoring de contenus ;
- 3 brouillons d articles ;
- 1 page numero ;
- 1 social pack.

Criteres go :

- extraction texte exploitable a plus de 70 % ;
- detection articles correcte a plus de 60 % ;
- temps de validation inferieur a 60 min par numero ;
- erreurs journalisees.

## Phase DATA-01 — Modele de donnees

Objectif : stabiliser le schema metier avant le backend complet.

Livrables :

- carte des entites ;
- collections Directus cible ;
- relations ;
- statuts ;
- visibilites public / prive ;
- droits medias ;
- champs sponsorise / non sponsorise ;
- modele de scores.

Critere de sortie : un numero complet fictif peut etre represente sans incoherence.

## Phase INFRA-01 — Socle local

Objectif : installer un socle local minimal.

Livrables :

- PostgreSQL local ;
- Directus local ;
- Meilisearch local ;
- structure de scripts ;
- configuration R2 mockee ;
- variables d environnement documentees ;
- aucun secret commite.

Critere de sortie : Directus fonctionne localement avec une entree de numero test.

## Phase FRONT-01 — Site Next.js vertical slice

Objectif : prouver le frontend sur un seul flux complet.

Livrables :

- Next.js App Router ;
- template accueil minimal ;
- liste numeros ;
- page numero ;
- page article ;
- metadata SEO dynamiques ;
- responsive mobile ;
- aucun design final premature.

Critere de sortie : un numero publie dans Directus s affiche publiquement en Next.js.

## Phase SEARCH-01 — Recherche Meilisearch

Objectif : verifier la valeur de la recherche.

Livrables :

- index articles ;
- index numeros ;
- index lieux ;
- index communes ;
- filtres type / commune / territoire ;
- recherche front minimaliste.

Critere de sortie : les contenus tests sont retrouvables par mots approximatifs, commune et type.

## Phase SOCIAL-01 — Social pack semi-auto

Objectif : generer mais ne pas publier.

Livrables :

- posts Instagram / Facebook ;
- posts LinkedIn ;
- stories ;
- calendrier ;
- hashtags ;
- CTA ;
- export Markdown ou CSV.

Critere de sortie : 4 posts peuvent etre programmes dans Meta Business Suite en moins de 30 min apres validation.

## Phase OPS-01 — Exploitation et formation

Objectif : rendre le systeme utilisable par une equipe non technique.

Livrables :

- guide depot numero ;
- guide validation Directus ;
- guide publication ;
- guide Meta Business Suite ;
- guide reporting ;
- checklist mensuelle.

Critere de sortie : l equipe sait traiter un numero sans comprendre le pipeline technique.

## Regle de priorisation

Chaque phase doit produire une preuve. Si une preuve echoue, on ajuste avant de passer a la phase suivante.
