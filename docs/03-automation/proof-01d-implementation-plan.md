# PROOF-01D — Local scoring and prioritization plan

## Objectif

PROOF-01D transforme les candidats issus de PROOF-01C-A en file de priorite editoriale et commerciale.

Il ne genere aucun contenu final. Il ne cree pas de posts sociaux, pas d articles, pas de pages web et n appelle aucune infrastructure externe.

## PATCH PROOF-01D-A

Le premier rapport PROOF-01D a valide le scoring, mais il etait trop permissif :

- 8 candidats en Tier A sur 13 ;
- trop de `commercial_score` a 10 ;
- pas encore de score de profondeur exploitable ;
- pas encore de score d aptitude a devenir un brief ;
- pas de vraie file de travail courte pour une equipe limitee en temps.

PATCH PROOF-01D-A resserre le scoring pour produire une short-list operationnelle.

## Question a trancher

Parmi les contenus detectes, lesquels meritent d etre traites en priorite, avec quel potentiel, quels risques et quel effort humain ?

La question operationnelle ajoutee par le patch est :

> Si l equipe ne peut traiter que 3 ou 4 contenus maintenant, lesquels doivent passer en premier ?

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
- `editorial_identity_score` ;
- `content_depth_score` ;
- `brief_suitability_score`.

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
- `priority_tier` ;
- `work_queue_rank` ;
- `work_queue_label`.

## Regle de priorite

Le score final n est pas une moyenne simple.

Il combine potentiel editorial, local, social, commercial, profondeur de contenu et aptitude a devenir un brief, puis retire les risques et l effort de validation.

Les contenus sponsorises ne sont pas disqualifies. Ils peuvent rester prioritaires, mais doivent porter un risque de disclosure et une revue humaine obligatoire.

Les groupes dates (`event_group`) sont penalises en evergreen, timeliness, segmentation et brief suitability.

Les contenus dont le titre n est pas detecte sont penalises en readiness, segmentation risk et brief suitability.

## Content depth

`content_depth_score` mesure la matiere disponible :

- nombre de pages source ;
- pages faibles ;
- titre detecte ou non ;
- groupe large ou non ;
- profondeur exploitable pour un futur brief.

## Brief suitability

`brief_suitability_score` mesure l aptitude a devenir un brief de travail :

- titre detecte ;
- source pages presentes ;
- statut sponsorise clair ;
- segmentation pas trop risquee ;
- contenu pas trop date ;
- pas de revue manuelle lourde avant ;
- matiere suffisante.

## Commercial score

Le patch evite la saturation commerciale.

Un publi-reportage ne monte plus automatiquement a 10. Le score commercial est plafonne selon les signaux forts :

- contenu multi-page ;
- ville detectee ;
- contact detecte ;
- web ou Instagram ;
- faible risque de segmentation ;
- sujet evergreen ;
- statut sponsorise clair.

## Tiers

- Tier A : short-list prioritaire, maximum 4 candidats ;
- Tier B : bon candidat, a traiter ensuite ;
- Tier C : secondaire, archive ou faible priorite ;
- Tier R : revue technique obligatoire avant exploitation.

Un candidat peut avoir un bon score brut et ne pas etre Tier A si la capacite operationnelle impose une short-list plus courte.

## File de travail

Chaque candidat recoit :

- `work_queue_rank` ;
- `work_queue_label`.

Labels :

- Traiter en premier ;
- Traiter ensuite ;
- Archive / faible priorite ;
- Revue technique obligatoire.

## Ce que PROOF-01D-A ne fait pas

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
- Tier A est limite a 4 maximum ;
- `content_depth_score` est present ;
- `brief_suitability_score` est present ;
- `work_queue_rank` est present ;
- les scores commerciaux ne sont plus tous satures ;
- les risques sont separes des potentiels ;
- les sponsorises restent valorisables commercialement ;
- Feel Goud reste Tier R si son titre n est pas detecte ;
- Envie de sortir reste Tier R ;
- S inspirer reste Tier R ;
- les pages 45-49 restent mentionnees ;
- aucun contenu final n est genere.

## No-go temporaire

No-go si :

- tout sort artificiellement en Tier A ;
- Tier A reste trop large ;
- les scores sont opaques ;
- les risques et potentiels sont melanges ;
- le script genere du contenu ;
- le script enrichit via internet ;
- la segmentation est modifiee.

## Prochaine etape si go

PROOF-01E pourra generer uniquement des briefs de travail pour les candidats Tier A du premier batch, toujours avec validation humaine obligatoire.
