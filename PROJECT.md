# PROJECT.md — RODEOH / périmètre historique IEUFO

## Direction RODEOH — décision G1 du 25 novembre 2026

Le dépôt privé existant devient le dépôt directeur documentaire de RODEOH sans renommage ni transfert. [D-011](DECISIONS.md) et [ADR-009](docs/01-architecture/adr/ADR-009-rodeoh-corporate-r0.md) séparent le corporate R0 de l'ancienne v1 éditoriale décrite ci-dessous. Le [backlog](docs/06-operations/BACKLOG_DIRECTEUR.csv) est canonique ; le [lot actif](ACTIVE_LOT.md) borne l'exécution.

### Corporate R0

Objectif : présenter les offres, réalisations et compétences validées dans une vitrine premium statique, avec une recette distincte de la production commerciale. Next.js/TypeScript, contenu local typé et approuvé ; aucune dépendance DB/CMS/ERP ni collecte de leads dans la démo. Le code attend G1b puis G2 ; la publication attend G3/G4. Détails et limites : [RODEOH_R0](docs/06-operations/RODEOH_R0.md).

Les prestations, références clients, chiffres et droits ne sont pas réputés approuvés par une décision technique. Les pages non étayées sont regroupées ou retirées après validation ; aucune offre future n'est présentée comme disponible.

### Organisation et usages déclarés au lancement

Anne-Cécile intervient sur prospection, suivi client, éditorial, mise en page et administratif ; Amélie sur rédaction et photographie ; la DA sur production/adaptation des magazines. Ces déclarations restent à confirmer avec les personnes concernées pour chaque lot. JG pilote ce chantier ; aucun titre d'associé ou de dirigeant non officialisé ne doit être publié. La validation G1 de JG ne vaut pas mandat de représentation ni accord des fondatrices.

La chaîne à préserver est qualification → rendez-vous → shooting/interview → rédaction et validation → composition/corrections/BAT → impression → distribution → suivi. Priorités suivantes : réduire les ressaisies de prospection/suivi/planning et préparer la mise en page, sans automatiser la relation humaine de qualité. Adobe, Drive/local, Excel et les clients mail/agenda existants restent en place ; leurs versions, fournisseurs et processus réels ne sont pas audités intégralement.

### Frontières métier et sources de vérité à conserver

| Domaine | Source de vérité visée / règle |
|---|---|
| Tiers et opportunités | CRM si retenu, transition Excel à instruire ; une identité d'organisation/établissement, rôles multiples ; mention éditoriale ≠ prospect automatique |
| Devis, commandes, factures | Outil de gestion/comptabilité habilité ; aucune double saisie ni écriture directe dans les tables d'un ERP |
| Sujets, articles, publications, droits, planification | Studio métier futur ; états commercial, éditorial, fabrication et diffusion indépendants |
| Originaux et gabarits | Drive/local/Adobe ; stockage objet seulement pour dérivés/traitements autorisés et sauvegarde indépendante |
| Publication effective | Plateforme de diffusion et preuve de version/BAT par canal ; jamais un simple statut interne |
| Code et décisions | Git privé ; sources immuables référencées, aucune donnée privée dans un artefact public |
| Contexte personnel/autorité | JGOS facultatif et cloisonné ; aucune base métier RODEOH obligatoire dans JGOS |

Ces sources de vérité sont des frontières de conception, pas l'annonce de systèmes installés. Pas de synchronisation bidirectionnelle par défaut, ni multi-tenant SaaS préventif.

`apps/corporate` est réservé au futur WEB-BUILD. `apps/studio`, `apps/media`, `packages/domain`, `integrations`, `workers` et `infra` ne sont que des frontières documentaires jusqu'à besoin prouvé. Aucun dossier vide, nouvelle dépendance, queue, CMS ou moteur d'agents n'est créé pour R0.

Payload vs Directus, Dolibarr vs intégré/Excel, PG FTS/trigram vs Meilisearch, stockage dérivé et mesure sont des choix ultérieurs à prouver. Les décisions D-001 à D-010 et ADR-001 restent applicables à IEUFO. WordPress reste intact ; toute intervention exige G-WP.

## Périmètre historique IEUFO — v1 éditoriale conservée

Les sections suivantes décrivent cette v1 et ses critères, pas des fonctionnalités déjà livrées ni une obligation d'installer sa stack pour le corporate R0.

## Resume

IEUFO est le socle numerique hors WordPress destine a RODEOH Editions et a ses magazines territoriaux : Il etait une fois dans l Ouest, Il etait une fois en Beaujolais, Il etait une fois la Vallee du Rhone, et futures declinaisons.

Le projet consiste a creer une infrastructure editoriale capable de transformer des numeros papier en contenus numeriques durables.

## Probleme a resoudre

RODEOH produit deja beaucoup de valeur : articles, photos, portraits, bonnes adresses, annonceurs, communes, points de distribution et archives.

Cette valeur est encore trop peu capitalisee numeriquement : les PDF lourds sont difficiles a exploiter, les archives ne forment pas encore une base editoriale structuree, les contenus sont insuffisamment relies aux communes, lieux, personnes et territoires, les reseaux sociaux demandent du temps, et le site actuel ne sert pas encore pleinement de moteur SEO/GEO et commercial.

## Vision produit

Creer une chaine legere de transformation editoriale :

```text
PDF / numero papier
-> extraction
-> classification
-> scoring
-> base editoriale
-> validation humaine
-> site public
-> recherche
-> social pack
-> reporting
```

Le papier reste central. Le numerique devient une memoire durable, une base SEO/GEO, un outil de recherche, un outil de preuve annonceur, un outil de recyclage social et un socle de futurs produits editoriaux.

## Objectifs metier

### Capitaliser l existant

Transformer les anciens numeros en pages numeros, articles, fiches lieux, fiches personnes, relations communes / territoires, medias avec droits et contenus sociaux reutilisables.

### Automatiser les prochains numeros

Permettre qu un nouveau numero genere automatiquement ou semi-automatiquement des donnees structurees, brouillons Directus, pages web, metadonnees SEO, social pack et elements de reporting.

### Reduire la charge humaine

L equipe doit rester sur le depot des fichiers, la validation, les corrections sensibles, l arbitrage editorial et la programmation sociale legere.

## Stack technique validee

- Cloudflare R2 pour le stockage PDF et medias.
- PostgreSQL pour la base relationnelle.
- Directus pour le back-office editorial, les permissions et les API.
- Next.js App Router pour le frontend public.
- Meilisearch pour la recherche.
- Scripts Node.js ou Python pour l automatisation.
- Google Analytics 4 pour la mesure web v1.
- Meta Business Suite pour la programmation Facebook / Instagram v1.

## Perimetre v1

Inclus : architecture documentaire, ingestion PDF test, modele de donnees, Directus local, site Next.js v1, stockage R2, recherche Meilisearch, generation sociale semi-auto et reporting simple.

Hors perimetre v1 : publication automatique reseaux sociaux, API sociales completes, espace annonceur, CRM complet, newsletter avancee, marketplace, application mobile, annuaire premium complet.

## Cibles utilisateurs

### Fondatrice

Valider, arbitrer, publier, verifier les contenus sensibles et utiliser les preuves commerciales.

### Associee editoriale / photo

Deposer les fichiers, verifier les images, corriger les contenus et valider le ton.

### Lecteurs

Lire les articles, retrouver un numero, chercher une bonne adresse et explorer un territoire.

### Annonceurs

Comprendre la valeur du support, voir des preuves de presence et percevoir la complementarite papier / web / social.

### Equipe technique / agents

Maintenir un systeme modulaire, travailler par lots valides et produire des changements tracables.

## Criteres de reussite v1

Le projet v1 est reussi si 3 PDF tests sont traites, les donnees sont structurees, Directus affiche un numero complet, Next.js publie les pages principales, Meilisearch retrouve articles / communes / lieux, un social pack est genere, aucun contenu n est publie sans validation, aucun fichier lourd n est stocke dans Git, et le temps humain par nouveau numero reste inferieur a 2 h 30.

## Phrase directrice

RODEOH ne construit pas un nouveau site. RODEOH construit une chaine legere pour transformer chaque numero papier en actif numerique durable.
