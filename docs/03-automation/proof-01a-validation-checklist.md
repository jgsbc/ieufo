# PROOF-01A — Validation checklist

## Objectif

Cette checklist sert a valider que PROOF-01A est suffisamment clair pour passer a PROOF-01B.

PROOF-01B pourra alors coder un premier script local d extraction et produire les sorties attendues.

## 1. Perimetre

- [ ] Le numero test est identifie.
- [ ] Le PDF reste hors Git.
- [ ] Le nombre de pages attendu est documente.
- [ ] Les rubriques principales sont documentees.
- [ ] Les risques principaux sont notes.
- [ ] Les sorties attendues sont listees.

## 2. Donnees source

- [ ] Le fichier source est reference comme local only.
- [ ] Aucun chemin personnel sensible n est documente.
- [ ] Aucun PDF n est ajoute au repo.
- [ ] Aucun media lourd n est ajoute au repo.

## 3. Segmentation editoriale

- [ ] Le sommaire est utilise comme source de rubriques.
- [ ] Les sections principales sont listees.
- [ ] Les pages de debut de sections sont documentees.
- [ ] Les contenus longs reperes sont listes.
- [ ] Les pages tres visuelles sont considerees.

## 4. Typologie

- [ ] `cover` est defini.
- [ ] `advertisement` est defini.
- [ ] `editorial` est defini.
- [ ] `masthead` est defini.
- [ ] `portrait` est defini.
- [ ] `publireportage` est defini.
- [ ] `recipe` est defini.
- [ ] `place_feature` est defini.
- [ ] `event` est defini.
- [ ] `trend` est defini.
- [ ] `visual_page` est defini.

## 5. Sponsorise / editorial

- [ ] Le champ `is_sponsored` est obligatoire pour les contenus candidats.
- [ ] Le champ `sponsor_disclosure` est prevu.
- [ ] Les publireportages ne peuvent pas etre traites comme editorial neutre.

## 6. Contacts et donnees publiques

- [ ] Les contacts detectes sont marques comme a verifier.
- [ ] Les contacts ne sont pas republies automatiquement.
- [ ] Les lieux et personnes ont une visibilite publique a valider.

## 7. Droits medias

- [ ] Les credits photos sont a conserver.
- [ ] Le champ `rights_status` est prevu.
- [ ] Le champ `public_visibility` est prevu.
- [ ] Les images ne sont pas exposees automatiquement.

## 8. JSON pivot

- [ ] `import_run` est defini.
- [ ] `issue` est defini.
- [ ] `sections` est defini.
- [ ] `pages` est defini.
- [ ] `articles` est defini.
- [ ] `people` est defini.
- [ ] `places` est defini.
- [ ] `towns` est defini.
- [ ] `territories` est defini.
- [ ] `advertisers` est defini.
- [ ] `media_assets` est defini.
- [ ] `social_posts` est defini.
- [ ] `content_scores` est defini.
- [ ] `warnings` est defini.

## 9. Sorties attendues PROOF-01B

- [ ] `issue.raw.json` est defini.
- [ ] `issue.structured.json` est defini.
- [ ] `issue.content-candidates.json` est defini.
- [ ] `issue.social-pack.md` est defini.
- [ ] `issue.import-log.json` est defini.
- [ ] `proof-01b-quality-report.md` est defini.

## 10. Criteres go / no-go

Go vers PROOF-01B si :

- [ ] 68 pages attendues ;
- [ ] sommaire cible ;
- [ ] au moins 5 rubriques sur 6 attendues ;
- [ ] au moins 8 contenus longs attendus ;
- [ ] publireportages a distinguer ;
- [ ] contacts a verifier ;
- [ ] droits medias a verifier ;
- [ ] aucun fichier lourd ;
- [ ] aucun secret ;
- [ ] aucun code applicatif.

No-go temporaire si :

- [ ] le JSON pivot est ambigu ;
- [ ] les types de contenus sont insuffisants ;
- [ ] les contenus sponsorises ne sont pas geres ;
- [ ] les droits medias ne sont pas prevus ;
- [ ] les sorties PROOF-01B ne sont pas assez claires.

## 11. Decision finale

Decision attendue apres relecture locale :

```text
PROOF-01A valide -> lancer PROOF-01B extraction locale minimale.
PROOF-01A a corriger -> ajuster les specs avant tout script.
```
