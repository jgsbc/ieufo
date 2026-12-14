# Lot actif — WEB-DESIGN-01

## Contrat

- **Mode : PLAN / UX. Statut : REVIEW — accord JG reçu sur le dossier ; G2 non franchi, accords métier explicitement en attente.**
- Objectif : rendre le brief corporate, les textes, la recherche, la maquette et les décisions de droits concrets avant tout développement.
- Autorité : après G1 et INIT-01, JG demande **« continue » le 25 novembre 2026**. Réception locale G1b et activation WEB-DESIGN-01 ; heure du message non consignée. [Preuve et registre](docs/06-operations/RODEOH_R0.md).
- Base locale recontrôlée : `1cc2eed941283204ad3f9db97d051cca1d3c8317`. Les 16 fichiers INIT-01 sont présents, non commités ; aucun écart de périmètre au préflight. Le distant n'a pas été réinterrogé pour cette sortie locale.
- Branche locale conservée : `codex/init-01`. Pas de branche applicative créée : design hors dépôt, neuf documents de suivi seulement dans la même consolidation non commitée. Les empreintes avant mise à jour conservent la preuve du patch reçu.
- Source de vérité : instruction actuelle, [AGENTS](AGENTS.md), [DECISIONS](DECISIONS.md), [ADR-009](docs/01-architecture/adr/ADR-009-rodeoh-corporate-r0.md), [backlog canonique](docs/06-operations/BACKLOG_DIRECTEUR.csv) et [sprint/gates](docs/06-operations/RODEOH_R0.md).
- Exécutant technique : Codex, sous validation JG. Aucun rôle d'approbation métier ou de publication attribué à l'agent.
- Une seule mission d'écriture sur ce périmètre. WEB-BUILD n'est pas actif ; aucun droit métier ou de publication accordé à l'agent.

Dernière instruction, le 25/11/2026 : JG demande « continue » après remise WEB-DESIGN v1.0, puis confirme **« Accords métier encore en attente »**. Sa part de réception est consignée au registre R0 ; elle n'accorde pas les validations d'Anne-Cécile ni d'Amélie/DA ou des titulaires. Dans cette reprise, seules cette mention et la trace G2 de `docs/06-operations/RODEOH_R0.md` sont actualisées. Dossier de conception conservé à l'identique, aucun build ni nouveau lot lancé.

## Périmètre exact WEB-DESIGN-01

Sortie séparée : `../rodeoh/sortie_WEB-DESIGN-01/`, uniquement les onze fichiers suivants : `WEB-DESIGN-01_RESULT.md`, `01_BRIEF_ET_CONTENUS.md`, `02_RECHERCHE_SEO.md`, `03_REGISTRE_OFFRES_ET_ACTIFS.md`, `04_PLAN_SOCIAL.md`, `05_CONTRAT_WEB_BUILD_01.md`, `maquette_accueil_desktop.png`, `maquette_accueil_mobile.png`, `maquette_contact_mobile.png`, `G1B_RECEIPT.json`, `MANIFEST.json`. Les maquettes sont des dessins statiques de conception, pas des applications.

Dans le dépôt, synchronisation de statut seulement : `ACTIVE_LOT.md`, `docs/06-operations/RODEOH_R0.md`, `README.md`, `AGENTS.md`, `ROADMAP.md`, `DECISIONS.md`, `docs/01-architecture/adr/ADR-009-rodeoh-corporate-r0.md`, `docs/08-agent-playbooks/task-template.md`, `.github/copilot-instructions.md`. Aucune nouvelle décision d'architecture, modification du CSV ou des règles de validation.

Sources de lancement/historiques, rapport INIT-00, code, exports, échantillons, médias, polices et services en lecture seule. Aucun transfert de visuel tiers, aucune dépense, installation, collecte, publication ou compte modifié. Les résultats de recherche et CSS publics sont des observations, pas des droits de reproduction. Aucun accès authentifié WordPress.

Validation : vérifier fichiers exacts, liens, cohérence de G2, intégrité des autres fichiers, réception hashée G1b, lisibilité des trois images, ratios de palette ; pas de tests applicatifs. [Dossier à recevoir](../rodeoh/sortie_WEB-DESIGN-01/WEB-DESIGN-01_RESULT.md). Le registre R0 reste l'unique registre de décision des gates ; les fichiers de sortie apportent les preuves.

## Historique INIT-01 reçu — allowlist exacte de 16 fichiers

| Fichier | Action |
|---|---|
| `README.md` | Modifier |
| `PROJECT.md` | Modifier |
| `AGENTS.md` | Modifier |
| `ROADMAP.md` | Modifier |
| `DECISIONS.md` | Modifier |
| `docs/01-architecture/architecture-validation-plan.md` | Note de portée seulement |
| `.github/copilot-instructions.md` | Modifier |
| `.github/instructions/frontend.instructions.md` | Modifier |
| `docs/08-agent-playbooks/task-template.md` | Étendre |
| `SECURITY.md` | Créer |
| `ACTIVE_LOT.md` | Créer |
| `docs/01-architecture/adr/ADR-009-rodeoh-corporate-r0.md` | Créer |
| `docs/06-operations/BACKLOG_DIRECTEUR.csv` | Créer par reprise contrôlée |
| `docs/06-operations/RODEOH_R0.md` | Créer |
| `.github/ISSUE_TEMPLATE/mission.md` | Créer |
| `.github/pull_request_template.md` | Créer |

Cette liste décrit le patch INIT-01 reçu, pas une permission de réécrire ses seize fichiers dans WEB-DESIGN. Seules les neuf mises à jour de statut ci-dessus sont admises maintenant. `tools/**`, `samples/**`, `exports/**`, `.venv/**`, ADR-001, modèles/proofs, `.gitignore`, `.github/workflows/**`, dépendances et configurations d'exécution restent intacts. Aucun dossier `apps`, `packages`, `workers`, `infra` ou `integrations` créé.

Aucun commit, push, PR, issue, fusion, renommage/transfert, changement de visibilité/réglage, achat ou déploiement n'est accordé. Aucun autre dépôt, dossier source de lancement ou service modifié.

## Résultat et décisions bornées

- Corporate R0 indépendant selon D-011/ADR-009 ; D-001 à D-010 et ADR-001 conservés.
- Pas de code avant G1b puis G2 ; pas de publication avant G3/G4 ; production G5 et WordPress G-WP séparés.
- 126 IDs repris ; GOV-00 en REVIEW, SEC-03 ajouté à WEB-09, AUT-02 clarifié. Aucune autre épique déclarée terminée par une contribution documentaire.
- R0-13 reste une dépendance de R0-14 : la réduction proposée dans INIT-00 n'a pas été sélectionnée explicitement.
- Sources historiques utilisées comme index et capacités candidates ; aucun composant transféré ni runtime réexécuté.

## Validation et réception INIT-01

Vérifications documentaires : `git diff --check`, diff complet et fichiers nouveaux, exactitude de l'allowlist, liens internes, parsing/dépendances du CSV, règles G1b/G2/G3/G4, intégrité des décisions historiques et des fichiers hors scope, scan ciblé sans affichage de secrets.

La [trace de validation INIT-01](docs/06-operations/RODEOH_R0.md#validation-init-01) consigne les résultats réellement obtenus. Les tests applicatifs, build, CI, DB et pipelines sont NON_EXECUTES : aucun comportement/runtime modifié.

**G1b ACCEPTE_LOCAL** : message JG « continue » après remise du patch et des contrôles. WEB-DESIGN activé dans le périmètre ci-dessus. Commit, push/PR et fusion restent distincts, non autorisés. Les seize empreintes du patch reçu et les 46 fichiers du préflight sont conservés dans `G1B_RECEIPT.json` de la sortie.

Risques restants : protection main non disponible lors de l'audit, voie Pages/plan et publication non qualifiés, droits/offres/identité légale et disponibilité des validateurs non confirmés. Ces limites n'empêchent pas la revue documentaire, mais empêchent de revendiquer une recette publique livrée.

## Arrêt et rollback

Arrêter sur drift de HEAD, fichiers tiers, besoin hors allowlist ou incohérence de doctrine. Conserver le diff ; retrait ciblé uniquement après accord, jamais reset/stash/clean. Après un commit/fusion autorisé, retour par revert du lot approuvé sans réécrire l'historique.

**Prochaine action unique : recueillir les validations métier manquantes sur le pack WEB-DESIGN v1.0.** La part JG est reçue ; G2 reste non franchi tant que les offres/textes et droits/design ne sont pas validés par les habilités. Aucun code, build ou effet externe avant l'autorité adaptée.
