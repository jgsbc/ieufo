# RODEOH — Dépôt directeur (historique IEUFO)

Ce dépôt privé conserve son identité technique `jgsbc/ieufo` et son historique. Depuis G1 du 25 novembre 2026, il prépare deux périmètres distincts : la vitrine corporate R0 et l'infrastructure éditoriale IEUFO. [ADR-009](docs/01-architecture/adr/ADR-009-rodeoh-corporate-r0.md) fixe cette séparation.

IEUFO reste la chaîne éditoriale destinée à transformer les magazines papier en actifs structurés. Le corporate présente uniquement les offres, compétences et références effectivement approuvées ; il ne dépend pas du futur système métier.

## État au 25 novembre 2026

- **Lot actif : [WEB-DESIGN-01](ACTIVE_LOT.md)**, PLAN / UX en sortie séparée après réception locale G1b par JG le 25/11/2026. INIT-01 reste non commité ; aucun code corporate développé. G2 reste en attente.
- Quatre scripts locaux existent : extraction [PROOF-01B](tools/proof-01b/README.md), segmentation [PROOF-01C](tools/proof-01c/README.md), scoring [PROOF-01D](tools/proof-01d/README.md), briefs internes [PROOF-01E](tools/proof-01e/README.md). Leur présence ne prouve pas la réception des trois PDF exigés par D-010.
- Aucun site Pages, workflow CI ou environnement de déploiement configuré lors d'INIT-00. Plan GitHub exact et voie de recette non vérifiés ; aucun changement de service effectué.
- Le code R0 exige G1b, un ordre WEB-DESIGN-01 et G2. Le média conserve ses preuves d'architecture et son vertical slice avant infrastructure complète.

## Corporate R0 — périmètre décidé, construction non autorisée

Vitrine Next.js/TypeScript à export statique, contenu local structuré et approuvé, démo sans collecte, aucun tracker ni backend métier. `apps/corporate` est réservé pour WEB-BUILD-01 ; le dossier n'est pas créé par INIT-01. Aucun CMS, DB, ERP, worker, JGOS ou outillage monorepo n'est nécessaire pour cette recette.

Le [sprint et registre des gates](docs/06-operations/RODEOH_R0.md) distinguent build, recette, publication et production. La fenêtre cible de 48 h dépend des droits, validations et de l'hébergement admissible ; elle n'est pas une promesse de livraison publique. Le repli est local tant que Pages n'est pas qualifié.

## Stack historique IEUFO — inchangée

- Cloudflare R2 pour les PDF et medias.
- PostgreSQL pour la base relationnelle.
- Directus pour le back-office editorial et l API.
- Next.js App Router pour le site public.
- Meilisearch pour la recherche.
- Scripts Node.js ou Python pour l automatisation.
- Google Analytics 4 pour la mesure v1.
- Meta Business Suite pour la programmation Facebook / Instagram en v1.

## Lire en premier

1. [AGENTS.md](AGENTS.md) — autorité, invariants et méthode.
2. [ACTIVE_LOT.md](ACTIVE_LOT.md) — seul lot d'écriture actif et fichiers autorisés.
3. [PROJECT.md](PROJECT.md), [DECISIONS.md](DECISIONS.md), [ROADMAP.md](ROADMAP.md) — intention, décisions et trajectoires.
4. [Backlog directeur](docs/06-operations/BACKLOG_DIRECTEUR.csv) — catalogue canonique des 126 épiques ; [R0](docs/06-operations/RODEOH_R0.md) — tâches, gates et preuves datées.
5. [Plan d'architecture IEUFO](docs/01-architecture/architecture-validation-plan.md) — preuves média préservées.
6. [Contrats de mission](docs/08-agent-playbooks/task-template.md) et [SECURITY.md](SECURITY.md) — périmètres et contrôles.

## Regles essentielles

- Aucun PDF lourd dans Git.
- Aucun secret dans Git.
- Aucun contenu public sans validation humaine.
- Aucun appel API social automatique en v1.
- Aucun agent ne code sans audit, plan et validation.
- Tout changement doit etre borne, teste et documente.

## Methode de travail

Le projet suit la boucle :

```text
1. Audit de l'état réel et plan borné
2. Validation du gate et de l'autorité du lot
3. Patch local sur branche autorisée
4. Vérifications adaptées et revue du diff
5. Réception humaine du lot
6. Commit / push / PR / merge / publication seulement si autorisés séparément
```

## Prochaine phase recommandee

Recevoir le dossier WEB-DESIGN-01 à G2 avec les habilités offres/droits/design. Aucun développement du site avant G2 ; livraison Git distincte et non effectuée.

Pour IEUFO, PROOF-01 reste la prochaine preuve métier à reprendre : trois PDF représentatifs, qualité d'extraction/détection et temps humain mesurés. Cette preuve n'est ni supprimée ni déclarée réussie par R0.
