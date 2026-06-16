# Entity Map — IEUFO

## Objectif

Ce document presente les entites metier principales du projet IEUFO et leurs relations.

Le modele est data-first : les pages publiques sont generees depuis des donnees structurees.

## Entites principales

```text
issues
  -> articles
  -> media_assets
  -> advertisers
  -> social_posts

articles
  -> issue
  -> towns
  -> territories
  -> places
  -> people
  -> media_assets
  -> social_posts
  -> content_scores

places
  -> town
  -> territory
  -> articles
  -> media_assets

towns
  -> territory
  -> articles
  -> places
  -> distribution_points

people
  -> articles
  -> places or organizations
  -> media_assets

advertisers
  -> issues
  -> articles
  -> towns
  -> private commercial data

import_runs
  -> issue
  -> logs
  -> generated drafts
```

## `issues`

Represente un numero papier ou hors-serie.

Champs cibles :

- title ;
- issue_number ;
- edition ;
- territory ;
- publication_date ;
- cover_image ;
- original_pdf ;
- optimized_pdf ;
- external_reader_url ;
- table_of_contents ;
- status ;
- seo_title ;
- meta_description ;
- slug.

## `articles`

Represente un contenu editorial publiable ou archivable.

Types possibles :

- portrait ;
- bonne_adresse ;
- guide ;
- dossier ;
- interview ;
- sortie ;
- evenement ;
- edito ;
- breve ;
- publi_reportage ;
- archive.

Champs sensibles :

- is_sponsored ;
- sponsor_disclosure ;
- validation_notes ;
- risk_score.

## `media_assets`

Represente les images, couvertures, PDF et fichiers derives.

Champs cibles :

- original_url ;
- optimized_url ;
- thumbnail_url ;
- alt_text ;
- caption ;
- credit ;
- rights_status ;
- public_visibility ;
- source_issue ;
- source_page.

Rights status cibles :

- unknown ;
- internal_only ;
- web_allowed ;
- social_allowed ;
- print_only ;
- expired ;
- to_check.

## `towns`

Represente une commune.

Usage : SEO local, recherche, pages communes, relations avec articles et lieux.

Champs cibles :

- name ;
- slug ;
- postal_code ;
- territory ;
- seo_intro ;
- latitude ;
- longitude ;
- status.

## `territories`

Represente une zone editoriale ou edition.

Exemples :

- Ouest lyonnais ;
- Beaujolais ;
- Vallee du Rhone ;
- Val de Saone.

## `places`

Represente une bonne adresse, un commerce, un point de distribution, un lieu culturel ou une institution locale.

Types possibles :

- restaurant ;
- commerce ;
- artisan ;
- lieu_culturel ;
- activite_enfant ;
- producteur ;
- lieu_sortie ;
- point_distribution ;
- association ;
- institution ;
- autre.

## `people`

Represente les personnes liees aux portraits, interviews, organisations ou lieux.

Champs cibles :

- full_name ;
- role ;
- activity ;
- organization ;
- bio_short ;
- town ;
- territory ;
- public_visibility.

## `advertisers`

Represente les annonceurs et partenaires commerciaux.

Important : cette entite est privee par defaut.

Champs publics eventuels :

- name ;
- website ;
- town ;
- public_partner_status.

Champs prives :

- contact_name ;
- email ;
- phone ;
- purchased_formats ;
- internal_notes ;
- commercial history.

## `social_posts`

Represente les contenus prepares pour Instagram, Facebook, LinkedIn, stories ou reels.

Statuts :

- generated ;
- to_review ;
- approved ;
- scheduled ;
- published ;
- ignored.

## `import_runs`

Represente un traitement d import.

Champs cibles :

- issue ;
- source_folder ;
- started_at ;
- finished_at ;
- status ;
- extraction_quality ;
- detected_articles_count ;
- generated_articles_count ;
- warnings_count ;
- errors_count ;
- log_file_url.

## `content_scores`

Represente les scores utiles a la priorisation.

Scores cibles :

- seo_local ;
- geo_ai ;
- social ;
- linkedin ;
- commercial ;
- evergreen ;
- risk ;
- confidence.

Recommendations :

- publish ;
- review ;
- archive ;
- ignore ;
- social_only ;
- later.

## Regle de validation

Avant implementation, ce modele devra etre teste avec un numero fictif complet puis avec 3 numeros reels hors Git.
