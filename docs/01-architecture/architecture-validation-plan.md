# Architecture Validation Plan — IEUFO

## Portée après G1 — 25 novembre 2026

Ce plan et ses sept preuves restent applicables à l'infrastructure éditoriale IEUFO. [D-011](../../DECISIONS.md) et [ADR-009](adr/ADR-009-rodeoh-corporate-r0.md) définissent un corporate R0 statique indépendant : il n'installe pas cette infrastructure et n'abroge pas D-010. Ses gates sont dans [RODEOH_R0](../06-operations/RODEOH_R0.md). Aucune preuve média n'est déclarée réussie par INIT-00/INIT-01 ; seuils et vertical slice ci-dessous sont conservés.

## Objectif

Ce document definit les preuves obligatoires a obtenir avant de construire l infrastructure complete.

L objectif n est pas seulement de valider une stack. L objectif est de prouver que la chaine editoriale complete peut fonctionner avec des PDF lourds, une base structuree, une validation humaine courte, un site public SEO, une recherche utile et une generation sociale semi-automatique.

## Vue cible

```text
PDF + images + sommaire
  -> ingestion
  -> R2 pour fichiers
  -> extraction
  -> JSON brut
  -> classification
  -> scoring
  -> Directus / PostgreSQL
  -> validation humaine
  -> Next.js
  -> Meilisearch
  -> Social Pack
  -> Meta Business Suite
  -> GA4 reporting
```

## Preuve 1 — PDF lourd

### Question

Peut-on traiter des PDF de 200 Mo sans duplication excessive, lenteur ou perte de qualite ?

### Test

Utiliser 3 numeros :

- un recent ;
- un ancien ;
- un complexe.

### Seuils acceptables

| Critere | Seuil |
|---|---:|
| Upload fichier source | fiable |
| Extraction texte | au moins 70 % exploitable |
| Detection articles | au moins 60 % correcte |
| Stockage sans doublons | obligatoire |
| Aucun PDF dans Git | obligatoire |
| Erreurs journalisees | obligatoire |
| Temps validation humaine | moins de 60 min / numero |

### Decision

Si cette preuve echoue, ne pas construire toute l infrastructure. Corriger d abord le format source ou la methode d extraction.

## Preuve 2 — Modele de donnees

### Question

Le modele represente-t-il vraiment le metier ?

### Entites minimales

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

### Test

Creer un numero fictif complet avec :

- 1 issue ;
- 3 articles ;
- 2 communes ;
- 1 territoire ;
- 2 personnes ;
- 2 lieux ;
- 3 medias ;
- 3 posts sociaux ;
- 1 import_run ;
- 1 score par contenu.

### Seuils acceptables

- le front peut afficher la page numero ;
- la recherche retrouve par commune ;
- les medias ont un statut de droits ;
- les brouillons restent invisibles ;
- les donnees annonceurs restent privees.

## Preuve 3 — Workflow humain

### Question

La fondatrice et l associee peuvent-elles utiliser le systeme sans devenir operatrices techniques ?

### Test

Faire valider un numero test par une personne non technique.

### Interface minimale attendue

- titre ;
- type ;
- score ;
- source pages ;
- risque ;
- statut ;
- action : publier, corriger, ignorer.

### Seuils acceptables

- moins de 60 min par numero ;
- pas plus de 5 questions bloquantes ;
- pas de manipulation fichier complexe ;
- pas besoin d explorer trop d ecrans.

## Preuve 4 — Site public Next.js

### Question

Le site apporte-t-il une vraie valeur superieure a une vitrine WordPress classique ?

### Templates a prouver

1. Accueil.
2. Liste des numeros.
3. Page numero.
4. Article.
5. Bonne adresse / lieu.
6. Recherche.

### Seuils acceptables

- mobile propre ;
- title / meta uniques ;
- OpenGraph present ;
- H1 clair ;
- liens internes ;
- brouillons invisibles ;
- contenus lies a leur source ;
- performance correcte.

## Preuve 5 — Recherche Meilisearch

### Question

La recherche aide-t-elle vraiment les lecteurs et l equipe ?

### Requetes tests

- Tassin ;
- restaurant ;
- Beaujolais ;
- portrait ;
- kids ;
- numero 39 ;
- Charbonnieres ;
- bonne adresse ;
- Val de Saone.

### Seuils acceptables

- resultats rapides ;
- tolerance fautes correcte ;
- filtres utiles ;
- facettes par commune / territoire / type ;
- UX mobile simple.

## Preuve 6 — Social Pack

### Question

La generation sociale fait-elle gagner du temps reel ?

### Sorties attendues par numero

- 8 posts Instagram / Facebook ;
- 3 posts LinkedIn ;
- 4 stories ;
- 1 calendrier ;
- hashtags ;
- CTA ;
- visuels suggeres ;
- liens.

### Seuils acceptables

| Etape | Temps cible |
|---|---:|
| Validation pack | 20 min |
| Programmation 4 posts | 20 a 30 min |
| Corrections lourdes | moins de 20 % des posts |

## Preuve 7 — Reporting

### Question

Le reporting produit-il des informations vraiment utiles ?

### Evenements v1

- page_view ;
- issue_view ;
- article_view ;
- search ;
- advertiser_cta_click ;
- contact_click ;
- pdf_download ;
- social_outbound_click.

### Seuils acceptables

- rapport simple ;
- top pages ;
- top recherches ;
- contenus a recycler ;
- clics annonceurs ;
- aucune usine a gaz.

## Vertical slice cible

Le premier vertical slice complet doit couvrir :

```text
1 PDF test
-> stockage R2 ou mock R2
-> extraction
-> JSON structure
-> entree Directus
-> page numero Next.js
-> article Next.js
-> index Meilisearch
-> social pack Markdown/CSV
-> evenement analytics mock ou documente
```

## Go / no-go

Le projet peut passer a l infrastructure durable uniquement si :

- les PDF tests sont exploitables ;
- le modele de donnees represente correctement le metier ;
- la validation humaine reste courte ;
- le site prouve un gain SEO / UX ;
- la recherche est utile ;
- le social pack reduit la charge ;
- les risques sont documentes.

## Decision finale attendue

Apres les preuves, choisir :

1. continuer avec la stack complete ;
2. reduire le perimetre ;
3. corriger la source PDF ;
4. conserver une coexistence WordPress plus longue ;
5. abandonner certaines automatisations trop couteuses.
