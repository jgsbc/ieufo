# ADR-009 — Périmètre RODEOH et corporate R0 indépendant

## Statut et preuve

**Accepté par JG au gate G1 le 25 novembre 2026** pour le périmètre défini ci-dessous. Message : « je valide, continue » après INIT-00. [D-011](../../../DECISIONS.md) et [registre G1](../../06-operations/RODEOH_R0.md) portent la décision. Le message ultérieur « continue » réceptionne INIT-01 local à G1b et active WEB-DESIGN-01 ; le patch reste non commité, G2 en attente.

Ce statut n'est pas une approbation d'offre, de contenu, de droits, d'achat, de publication ou de migration.

## Contexte

Le dépôt privé IEUFO possède une gouvernance et des scripts PDF locaux. D-010 et le plan d'architecture imposent des preuves sur trois numéros avant infrastructure complète. RODEOH demande parallèlement une vitrine corporate en recette dans une fenêtre cible de 48 h. Attendre tout le système éditorial rendrait cette livraison dépendante de preuves qui concernent un autre parcours.

## Décision

1. Le même dépôt privé `jgsbc/ieufo` devient le dépôt directeur documentaire RODEOH. Nom technique, historique, fichiers existants et visibilité conservés ; aucun transfert ou renommage requis.
2. Le corporate R0 est indépendant : Next.js/TypeScript App Router, export statique, contenu local structuré et approuvé. `apps/corporate` est réservé au futur WEB-BUILD ; INIT-01 ne crée aucun dossier applicatif.
3. Aucune DB, CMS, ERP, queue, worker, JGOS ou intégration métier dans R0. Aucun accès Drive/WordPress au build ou dans le runtime public. Aucun nouvel outil de monorepo ou package partagé préventif.
4. La recette ne collecte ni ne stocke de leads : simulation explicite sur valeurs fictives, sans POST réel, mailto réel, tracker ou endpoint client réutilisé. Tous les HTML portent noindex ; l'exposition et les droits doivent néanmoins être acceptés.
5. G1 autorise les fondations documentaires ; G1b réceptionne le patch et précède l'ordre WEB-DESIGN ; G2 autorise le build ; G3 reçoit le SHA/artefact ; G4 autorise la publication de recette. G5 commercial et G-WP restent distincts.
6. Sans voie Pages admissible vérifiée, conserver un aperçu local/export privé. Le repli ne vaut pas livraison d'une URL GitHub Pages. Aucun achat ou changement de visibilité automatique.

## Portée historique préservée

[D-001 à D-010](../../../DECISIONS.md), [ADR-001](ADR-001-stack.md), les seuils et le [vertical slice média](../architecture-validation-plan.md) restent inchangés. D-010 n'est ni satisfaite ni supprimée : trois PDF représentatifs restent requis avant l'infrastructure éditoriale complète.

Directus, R2, PostgreSQL, Meilisearch, Next et GA4 restent les choix historiques du média. Payload, Dolibarr/CRM, recherche PostgreSQL, stockage dérivé et mesure de production sont des arbitrages à instruire par preuves et nouveaux ADR, pas des décisions implicites de R0.

Les scripts PROOF-01B/C/D/E ne sont pas modifiés. Leur présence ne démontre pas trois PDF acceptés, un social pack terminé ou un système métier opérationnel. WordPress et la chaîne Adobe/Drive/mail restent intacts.

## Alternatives examinées

| Alternative | Conséquence |
|---|---|
| Attendre toute l'infrastructure IEUFO | Retarde la vitrine sans preuve de nécessité métier |
| Créer un deuxième dépôt source directeur | Duplique la gouvernance et fragmente l'historique |
| Renommer/transférer immédiatement IEUFO | Ajoute risques sur remotes, liens et déploiement sans bénéfice R0 |
| Séparer les périmètres dans le dépôt privé existant | Décision retenue ; partage futur seulement si besoin prouvé |

Un dépôt de diffusion d'artefacts serait un choix de publication séparé, jamais une copie publique du dépôt directeur.

## Conséquences

- La vitrine peut être construite après G2 sans forcer l'installation du métier.
- Les agents doivent distinguer namespace média et corporate, autorisations techniques et accords métier.
- Les contenus locaux nécessitent une validation de version ; ce coût limité est accepté pour R0.
- Les dossiers et packages futurs restent documentaires jusqu'à besoin ; pas de structure vide.
- Les droits de tiers, références et licences ne sont pas couverts par le seul accès au code ou aux médias.

## Révision et arrêt

Si R0 exige une donnée privée, un backend, une collecte réelle ou une intégration métier, arrêter et ouvrir une décision/mission distincte. Si SHA, contenu, actif ou configuration de build change, revalider la recette affectée. Si l'hébergement ne convient pas à la finalité réelle, utiliser le repli autorisé et ne pas contourner ses restrictions.

Le contrat de patch courant et sa réception sont dans [ACTIVE_LOT](../../../ACTIVE_LOT.md).
