# Data Flow — IEUFO

## Objectif

Ce document decrit le flux des donnees depuis un numero papier jusqu au site public, a la recherche, aux contenus sociaux et au reporting.

## Flux cible

```text
PDF + images + notes
-> stockage fichiers
-> extraction
-> JSON brut
-> classification
-> JSON structure
-> scoring
-> import brouillons
-> validation humaine
-> publication site
-> index recherche
-> social pack
-> reporting
```

## Sources d entree

Sources possibles :

- PDF original ;
- couverture ;
- images exportees ;
- sommaire ;
- notes editoriales ;
- liens Calameo ;
- donnees internes validees.

Les sources lourdes restent hors Git.

## Stockage fichiers

Les fichiers sont stockes dans Cloudflare R2 ou dans un mock local pendant les preuves.

Categories :

- originaux ;
- versions web ;
- couvertures ;
- images ;
- thumbnails ;
- exports.

## Donnees structurees

PostgreSQL / Directus stockent :

- numeros ;
- articles ;
- personnes ;
- lieux ;
- communes ;
- territoires ;
- medias ;
- posts sociaux ;
- imports ;
- scores.

## Etats principaux

| Etat | Sens |
|---|---|
| draft | cree mais non relu |
| imported | issu d un import |
| to_review | a valider |
| validated | valide humainement |
| published | public |
| archived | conserve mais peu actif |
| ignored | non retenu |

## Points de validation

Validation obligatoire avant :

- publication d une page ;
- exposition d un media ;
- usage d un contenu sponsorise ;
- programmation sociale ;
- publication d une fiche lieu/personne.

## Sorties publiques

Le site Next.js consomme uniquement les contenus publies ou explicitement rendus publics.

Sorties :

- pages numeros ;
- articles ;
- fiches lieux ;
- pages communes ;
- pages territoires ;
- recherche ;
- page annonceurs.

## Recherche

Meilisearch indexe seulement les contenus autorises.

Facettes cibles :

- territoire ;
- commune ;
- type ;
- rubrique ;
- numero ;
- annee ;
- tags.

## Social pack

Le systeme prepare :

- textes ;
- calendriers ;
- hashtags ;
- CTA ;
- liens ;
- suggestions visuelles.

La programmation reste humaine en v1.

## Reporting

Le reporting consolide :

- pages vues ;
- recherches ;
- clics annonceurs ;
- clics contact ;
- lectures de numeros ;
- contenus a recycler.

## Regles de tracabilite

Chaque contenu doit conserver :

- sa source ;
- son numero ;
- ses pages source si disponibles ;
- sa date ;
- son statut ;
- ses droits media ;
- ses notes de validation.
