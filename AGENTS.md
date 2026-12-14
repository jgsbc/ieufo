# AGENTS.md — Contrat agents RODEOH / IEUFO

## 0. Autorité active et lecture minimale

Le dépôt privé conserve l'identité `jgsbc/ieufo`. G1 du 25 novembre 2026 a autorisé INIT-01 documentaire ; JG a ensuite réceptionné les fondations locales à G1b et demandé de continuer vers [WEB-DESIGN-01](ACTIVE_LOT.md), en mode PLAN / UX. La décision [D-011](DECISIONS.md) et [ADR-009](docs/01-architecture/adr/ADR-009-rodeoh-corporate-r0.md) séparent corporate R0 et média IEUFO ; elles n'autorisent pas à coder le site avant G2, encore en attente.

Lire l'instruction courante, ce fichier et ACTIVE_LOT, puis les seules décisions/docs nécessaires. Le [backlog directeur](docs/06-operations/BACKLOG_DIRECTEUR.csv) est canonique ; le [registre R0](docs/06-operations/RODEOH_R0.md) fait foi pour le sprint et les gates. Les prompts archivés sont des références, jamais des ordres actifs. En cas de contradiction, la signaler et résoudre selon l'instruction actuelle et la gouvernance active, sans réécrire silencieusement l'historique.

Autorité par gate : G1 autorise INIT-01 borné ; G1b réceptionne les fondations et peut autoriser WEB-DESIGN ; G2 autorise le build ; G3 réceptionne un SHA/artefact ; G4 autorise sa publication de recette ; G5 autorise la production selon un ordre distinct. G-WP exige double validation explicite JG + personne habilitée RODEOH. Aucun gate technique ne vaut approbation des offres, droits ou textes par l'équipe.

Le lot actif porte l'allowlist et les interdits exacts. Une seule mission d'écriture active sur un même périmètre ; aucun autre dépôt modifié. Les actions externes, paramètres, budgets et rôles ne découlent pas d'un accès technique.

## 1. Mission éditoriale IEUFO et corporate R0

Le corporate R0 est une vitrine statique indépendante, avec contenu local structuré et approuvé, sans collecte réelle, tracker, CMS, DB, ERP ou dépendance JGOS. `apps/corporate` n'est créé que dans WEB-BUILD autorisé après G2. Les frontières futures restent documentaires, sans packages/services/dépendances anticipés.

IEUFO est l’infrastructure éditoriale numérique de RODEOH Éditions / *Il était une fois dans l’Ouest*.

Le projet ne vise pas à créer un simple site web. Il vise à construire une chaîne éditoriale souveraine capable de transformer des magazines papier en actifs numériques structurés :

- numéros archivés ;
- articles web ;
- portraits ;
- bonnes adresses ;
- communes et territoires ;
- médias et droits ;
- recherche ;
- contenus SEO/GEO ;
- posts sociaux semi-automatisés ;
- reporting ;
- preuve commerciale pour les annonceurs.

Le papier reste central. Le numérique prolonge, structure et capitalise.

## 2. Stack historique validée pour IEUFO

La stack cible média validée est (D-001 à D-010 et ADR-001 conservés) :

- Cloudflare R2 pour les PDF, images, couvertures et exports ;
- PostgreSQL pour la base relationnelle ;
- Directus comme back-office éditorial et API ;
- Next.js App Router pour le site public ;
- Meilisearch pour la recherche ;
- scripts Node.js ou Python pour l’automatisation ;
- Google Analytics 4 pour le suivi web v1 ;
- génération semi-automatique + Meta Business Suite pour Facebook/Instagram ;
- LinkedIn semi-manuel au départ.

## 3. Invariants non négociables

1. **Data-first** : la donnée structurée prime sur les pages.
2. **Source-first** : tout contenu doit être relié à une source : numéro, page, date, fichier.
3. **Validation-first** : rien ne devient public sans validation humaine.
4. **Storage-clean** : aucun PDF lourd, média source ou export massif ne doit être commité dans Git.
5. **Private-by-default** : données annonceurs, contacts, notes internes et originaux restent privés par défaut.
6. **SEO-by-design** : chaque page publique doit prévoir title, meta, OpenGraph, H1, slug, liens internes et données structurées adaptées.
7. **Rights-by-design** : chaque média doit avoir un statut de droits et une visibilité publique/interne.
8. **Social-semi-auto** : on génère les posts, on ne les publie pas automatiquement en v1.
9. **Batch-safe** : chaque import doit être journalisé et traçable.
10. **Agent-safe** : un agent ne modifie qu’un périmètre borné.

Pour le corporate, la provenance relie chaque affirmation/actif à une preuve et une approbation de version ; numéro/page s'appliquent lorsqu'ils existent. Noindex ne constitue pas un contrôle d'accès : aucun actif privé ne doit apparaître dans l'artefact de recette.

## 4. Méthode obligatoire pour les agents

Chaque mission suit toujours ce cycle :

```text
1. AUDIT read-only
2. PLAN proposé
3. VALIDATION JG
4. PATCH minimal
5. VALIDATION / tests / résumé
```

Aucun agent ne doit commencer directement par coder.

Avant toute modification : relever branche, HEAD, état du travail et fichiers concernés ; réutiliser ce qui existe ; annoncer mode, objectif, source de vérité, périmètre, risques et validation. Si le HEAD ou l'état du travail diffère du périmètre autorisé, arrêter et réconcilier sans écraser, stash, reset ou nettoyage. Valider la cohérence du parcours réel, pas seulement une fonction isolée.

Pour DOC : vérifier diff et fichiers nouveaux, liens, cohérence des décisions, intégrité du catalogue et absence de changement hors scope ; aucun test applicatif/build pour une modification uniquement documentaire. Ne jamais présenter un contrôle non exécuté comme PASS. Pour code/runtime, définir les tests adaptés dans l'ordre de mission.

## 5. Règles de périmètre

Un agent doit recevoir :

- un objectif précis ;
- un périmètre autorisé ;
- des fichiers autorisés ;
- des fichiers interdits ;
- des critères d’acceptation ;
- les tests attendus ;
- un format de sortie compact.

Si le périmètre est ambigu, l’agent doit s’arrêter et proposer un plan au lieu d’improviser.

## 6. Interdits stricts

Les agents ne doivent jamais :

- ajouter des PDF, images lourdes ou exports bruts au repo ;
- ajouter des secrets, tokens, clés API, mots de passe ou identifiants ;
- publier automatiquement du contenu ;
- appeler directement une API sociale en v1 ;
- changer la stack validée sans ADR ;
- lancer une refonte hors scope ;
- modifier plusieurs domaines en une seule mission ;
- inventer des données métier non fournies ;
- mélanger contenu éditorial et sponsorisé sans champ explicite ;
- supprimer ou renommer des fichiers structurants sans validation.

Sont également interdits sans ordre distinct : lire/afficher des `.env`, transférer données clients ou corpus personnels, installer un service, créer une issue/PR, modifier un compte/réglage, acheter, envoyer, déployer, faire un force-push, reset destructeur, suppression massive ou réécriture d'historique. Les scripts et exports privés IEUFO ne sont pas réexécutés pour valider le corporate.

## 7. Rôles d’agents recommandés

### Agent Architecte

Responsable de la cohérence globale : architecture, dépendances, découpage des lots, ADR, risques.

### Agent Backend / Directus

Responsable du modèle PostgreSQL, collections Directus, permissions, statuts et API.

### Agent Frontend / Next.js

Responsable des routes, composants, templates, SEO, accessibilité et responsive.

### Agent Pipeline PDF

Responsable de l’ingestion, extraction, classification, JSON pivot, logs et fixtures.

### Agent SEO/GEO éditorial

Responsable des règles éditoriales, métadonnées, données structurées, taxonomie et maillage.

### Agent Social Pack

Responsable des posts Instagram/Facebook, LinkedIn, calendrier, hashtags et CTA.

### Agent QA / Red Team

Responsable des tests, sécurité, RGPD, risques, dette technique et incohérences.

### Agent Documentation

Responsable des specs, décisions, guides, playbooks et procédures.

## 8. Subagents

Les subagents sont autorisés pour :

- audit read-only ;
- exploration ;
- recherche documentaire ;
- revue de cohérence ;
- tests ;
- red team.

Ils sont déconseillés pour des écritures parallèles sur le code ou les mêmes fichiers.

## 9. Format de sortie attendu après une mission

Chaque agent termine par :

```text
Résumé
- Ce qui a été inspecté / modifié.

Fichiers modifiés
- Liste exacte.

Validation
- Tests lancés ou justification si non applicable.

Risques
- Points à surveiller.

Suite proposée
- Une seule prochaine action claire.
```

## 10. Branche, livraison et retour arrière

Par défaut :

- une branche par lot ;
- nom de branche : `codex/<description-courte>` ;
- aucun commit automatique : demande explicite requise ;
- push et création de PR : autorisation distincte ; PR en draft tant que non validée par JG ;
- aucune écriture directe dans main ; fusion uniquement sur diff/SHA reçu et accord explicite ;
- ni merge ni déploiement déduits d'une CI verte ou d'une validation de plan.

Préserver le diff et les travaux tiers en cas d'arrêt. Un retrait local ou revert du lot doit être ciblé et autorisé ; aucun reset/stash/clean de convenance. Tout changement de SHA, contenu, actif ou configuration de build remet en examen les validations affectées.

## 11. État actuel

Le repo contient de la gouvernance et les scripts locaux PROOF-01B/C/D/E. La réussite des trois PDF et du vertical slice n'est pas démontrée par INIT-00. La règle proof-first reste applicable au média IEUFO.

INIT-01 a modifié uniquement les 16 fichiers documentaires autorisés ; réception locale G1b acquise, sans commit/fusion. WEB-DESIGN produit ses livrables dans l'espace séparé désigné par ACTIVE_LOT ; seules les mentions de statut des neuf documents listés peuvent évoluer dans le dépôt. Arrêt G2 avant tout code ; aucune exception ne permet d'installer l'infrastructure métier ou de publier sans les gates requis.
