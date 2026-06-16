# AGENTS.md — Doctrine agents du projet IEUFO

## 1. Mission du projet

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

## 2. Stack validée

La stack cible validée est :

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

## 10. Branche et commits

Par défaut :

- une branche par lot ;
- nom de branche : `codex/<description-courte>` ;
- commits courts et ciblés ;
- PR en draft tant que non validée par JG.

## 11. État actuel

Le repo démarre par une documentation d’architecture et de gouvernance. Aucun code applicatif ne doit être créé avant validation des preuves d’architecture et du vertical slice cible.
