# PROOF-01E — Local brief generation plan

## Objectif

PROOF-01E produit des briefs de travail internes pour les candidats prioritaires issus de PROOF-01D-A.

Un brief n est pas un article final, pas un post final, pas une publication et pas un enrichissement web. C est une aide structuree a la validation humaine et a la production editoriale controlee.

## Question a trancher

Peut-on transformer les candidats Tier A en briefs internes suffisamment utiles pour preparer le travail humain, sans inventer, sans publier et sans trahir le magazine ?

## Perimetre initial

PROOF-01E traite uniquement les candidats Tier A du premier batch.

Premier batch issu de PROOF-01D-A :

- Audrey Thirial ;
- JOLS ;
- Pienu ;
- Joseph Pilates Club.

Un arbitrage humain pourra plus tard remplacer un candidat avec `--include` / `--exclude`, mais le comportement initial suit le scoring.

## Entrees

```text
exports/proof-01d/issue-039/issue.scored-candidates.json
exports/proof-01c/issue-039/issue.content-candidates.json
exports/proof-01c/issue-039/issue.structured.json
exports/proof-01b/issue-039/issue.raw.json
```

## Sorties attendues

```text
exports/proof-01e/issue-039/briefs/
exports/proof-01e/issue-039/issue.brief-index.json
exports/proof-01e/issue-039/proof-01e-brief-report.md
```

Ces sorties restent locales et ignorees par Git.

## Contenu d un brief

Chaque brief doit contenir :

- statut du candidat ;
- pages source ;
- type de contenu ;
- statut sponsorise ;
- score et Tier ;
- extrait source masque si besoin ;
- angle editorial possible ;
- angle SEO / GEO ;
- angle social ;
- format recommande ;
- points a valider ;
- risques droits / contacts / sponsorise / segmentation ;
- prochaine action humaine.

## Regles de prudence

Les briefs doivent signaler fortement :

- contenu sponsorise ;
- signaux de contact ;
- besoin de verifier les droits photo ;
- besoin de verifier l accord de reprise web ;
- besoin de verifier les noms propres et citations ;
- besoin de relire les pages source.

Les emails et numeros de telephone presents dans les extraits sources doivent etre masques.

## Ce que PROOF-01E ne fait pas

- pas d article final ;
- pas de post Instagram final ;
- pas de post Facebook final ;
- pas de newsletter finale ;
- pas de titre SEO definitif ;
- pas de slug definitif ;
- pas de meta description finale ;
- pas d enrichissement internet ;
- pas de publication ;
- pas de Directus ;
- pas de R2 ;
- pas de Next.js ;
- pas de Meilisearch.

## Criteres d acceptation

Go vers PROOF-01F si :

- 4 briefs sont generes ;
- seuls les Tier A sont traites ;
- les pages source sont mentionnees ;
- le statut sponsorise est visible ;
- les risques droits / contacts sont visibles ;
- les extraits source masquent les emails et telephones ;
- aucun article final n est genere ;
- aucun post final n est genere ;
- aucun enrichissement web n est effectue ;
- un index JSON est present ;
- un rapport de generation est present.

## Patch si

PATCH PROOF-01E si :

- un brief ressemble trop a un article final ;
- le texte source est trop long ;
- les contenus sponsorises ne sont pas clairement signales ;
- les risques sont noyes ;
- le brief n aide pas a prendre une decision ;
- les fichiers sont mal nommes.

## No-go temporaire

No-go si :

- le script genere un contenu publiable ;
- il invente des informations ;
- il appelle internet ;
- il modifie la segmentation ;
- il traite Tier B ou Tier R sans demande explicite ;
- il expose des coordonnees completes sans avertissement.

## Prochaine etape si go

PROOF-01F pourra produire des brouillons controles a partir d un brief valide humainement. Cette etape ne doit pas etre lancee sans lecture humaine des briefs.
