# PROOF-01C — Local segmentation plan

## Objectif

PROOF-01C transforme l extraction brute de PROOF-01B en sections et contenus candidats.

Il ne genere pas encore de contenu final. Il ne fait pas de scoring commercial avance. Il ne cree pas Directus, Next.js, R2 ou Meilisearch.

## Question a trancher

Peut-on prendre `issue.raw.json` et produire une cartographie fiable du numero :

- sections ;
- pages de section ;
- candidats de contenus ;
- pages source ;
- type de contenu ;
- statut sponsorise ;
- niveau de confiance ;
- pages non classees ;
- rapport de segmentation.

## Entree

```text
exports/proof-01b/issue-039/issue.raw.json
```

## Sorties attendues

```text
exports/proof-01c/issue-039/issue.structured.json
exports/proof-01c/issue-039/issue.content-candidates.json
exports/proof-01c/issue-039/proof-01c-segmentation-report.md
```

Ces sorties restent locales et ignorees par Git.

## Strategie

La segmentation PROOF-01C est deterministe et prudente.

Elle s appuie sur :

- les pages detectees ;
- les signaux de rubriques ;
- les pages de debut du sommaire ;
- des titres attendus pour le numero 39 ;
- la detection du terme PUBLIREPORTAGE ;
- les signaux de contact ;
- la densite texte ;
- les pages visuelles adjacentes.

## Sections attendues

| Section | Start page | End page cible |
|---|---:|---:|
| en tete a tete | 6 | 12 |
| a vol d oiseau | 13 | 23 |
| coup de fourchette | 24 | 29 |
| merci pour l adresse | 30 | 50 |
| envie de sortir | 51 | 65 |
| s inspirer | 66 | 68 |

Les limites sont issues du sommaire et doivent rester ajustables plus tard.

## Candidats attendus minimum

| Titre | Type | Pages probables |
|---|---|---:|
| Audrey Thirial | portrait | 8-11 |
| Maison Neyrand | publireportage | 15-17 |
| Bol d Air | publireportage | 19-21 |
| La Piece Manquante | publireportage | 22-23 |
| Ceviche de maigre | recipe | 25 |
| JOLS | publireportage | 27-29 |
| Pienu | publireportage | 33-35 |
| Joseph Pilates Club | publireportage | 37-39 |
| La Cambuse | publireportage | 41 |
| Envies de sortir | event_group | 51-65 |
| S inspirer | trend_group | 66-68 |

## Regles de sponsorise

Tout candidat contenant un signal `sponsored_content` ou le texte `PUBLIREPORTAGE` doit avoir :

- `is_sponsored: true` ;
- `sponsor_disclosure: PUBLIREPORTAGE` ;
- `publication_recommendation: review` ;
- `cannot_publish_as_neutral_editorial: true`.

## Pages non classees

Les pages non classees doivent etre listees avec une raison probable :

- visual_or_advertising ;
- transition_page ;
- weak_text ;
- outside_candidate_range ;
- unknown.

Une page non classee n est pas un echec. C est un signal de prudence.

## Criteres d acceptation

Go vers PROOF-01D si :

- 6 sections sont structurees ;
- au moins 8 candidats sont detectes ;
- Audrey Thirial est detectee ;
- au moins 5 publireportages sont detectes ;
- tous les publireportages ont `is_sponsored: true` ;
- les pages source sont attribuees ;
- les pages non classees sont listees ;
- chaque candidat a un `boundary_confidence` ;
- aucun contenu final n est genere ;
- aucun fichier lourd n est ajoute.

## No-go temporaire

No-go si :

- le script ne lit pas `issue.raw.json` ;
- les sections ne sont pas fiables ;
- sponsorise et editorial sont confondus ;
- les pages source sont absentes ;
- le rapport ne permet pas de decision.

## Prochaine etape si go

PROOF-01D ajoutera scoring et priorisation : SEO local, GEO, social, commercial, evergreen, risque droits et effort de validation.
