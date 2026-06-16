# PROJECT.md — IEUFO / RODEOH Editions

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
