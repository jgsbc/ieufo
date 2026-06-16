# PROOF-01D — Local scoring and prioritization plan

## Objectif

PROOF-01D transforme les candidats issus de PROOF-01C-A en file de priorite editoriale et commerciale.

Il ne genere aucun contenu final. Il ne cree pas de posts sociaux, pas d articles, pas de pages web et n appelle aucune infrastructure externe.

## Question a trancher

Parmi les contenus detectes, lesquels meritent d etre traites en priorite, avec quel potentiel, quels risques et quel effort humain ?

## Entrees

```text
exports/proof-01c/issue-039/issue.content-candidates.json
exports/proof-01c/issue-039/issue.structured.json
```

`issue.structured.json` est optionnel mais recommande pour tenir compte des limites globales de segmentation.

## Sorties attendues

```text
exports/proof-01d/issue-039/issue.scored-candidates.json
exports/proof-01d/issue-039/proof-01d-scoring-report.md
```

Ces sorties restent locales et ignorees par Git.

## Scores de potentiel

Chaque candidat recoit des scores de 0 a 10 :

- `seo_local_score` ;
- `geo_ai_score` ;
- `social_score` ;
- `linkedin_score` ;
- `commercial_score` ;
- `evergreen_score` ;
- `editorial_identity_score`.

## Scores de risque

Chaque candidat recoit aussi :

- `rights_risk_score` ;
- `contact_risk_score` ;
- `sponsorship_risk_score` ;
- `segmentation_risk_score` ;
- `timeliness_risk_score`.

## Scores operationnels

- `validation_effort_score` ;
- `publication_readiness_score` ;
- `priority_score` ;
- `priority_tier`.

## Regle de priorite

Le score final n est pas une moyenne simple.

Il combine potentiel editorial, local, social et commercial, puis retire les risques et l effort de validation.

Les contenus sponsorises ne doivent pas etre disqualifies. Ils doivent plutot avoir un potentiel commercial eleve mais un risque de disclosure plus fort.

Les groupes dates (`event_group`) doivent etre penalises en evergreen et en risque temporel.

Les contenus dont le titre n est pas detecte doivent etre penalises en readiness et en validation effort.

## Tiers

- Tier A : traiter en premier ;
- Tier B : interessant mais a relire ;
- Tier C : secondaire, archive ou faible priorite ;
- Tier R : review obligatoire ou segmentation trop floue avant exploitation.

Un candidat peut etre prioritaire et rester en revue obligatoire. La priorite ne vaut jamais autorisation de publication.

## Ce que PROOF-01D ne fait pas

- pas de generation d articles ;
- pas de generation de posts ;
- pas de social pack ;
- pas d enrichissement web ;
- pas de recherche internet ;
- pas de Directus ;
- pas de R2 ;
- pas de Next.js ;
- pas de Meilisearch ;
- pas de modification de la segmentation.

## Criteres d acceptation

Go vers PROOF-01E si :

- 13 candidats sont scores ;
- `priority_score` est present ;
- `priority_tier` est present ;
- les risques sont separes des potentiels ;
- les sponsorises restent valorisables commercialement ;
- les groupes dates sont penalises en evergreen ;
- Feel Goud est penalise si son titre n est pas detecte ;
- Envie de sortir est penalise comme groupe large et date ;
- les pages 45-49 restent mentionnees ;
- aucun contenu final n est genere.

## No-go temporaire

No-go si :

- tout sort artificiellement en Tier A ;
- les scores sont opaques ;
- les risques et potentiels sont melanges ;
- le script genere du contenu ;
- le script enrichit via internet ;
- la segmentation est modifiee.

## Prochaine etape si go

PROOF-01E pourra generer uniquement des briefs de travail pour les candidats Tier A, toujours avec validation humaine obligatoire.
