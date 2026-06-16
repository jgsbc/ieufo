# PROOF-01A — PDF intake protocol

## Objectif

PROOF-01A definit le protocole de preuve pour verifier qu un numero reel du magazine peut etre transforme en donnees structurees et validables.

Cette etape ne code pas encore l extraction. Elle fixe :

- le numero test ;
- les donnees attendues ;
- les risques ;
- les sorties cibles ;
- les criteres go / no-go ;
- les limites a respecter.

## Numero test

Numero utilise pour la preuve :

- magazine : Il etait une fois dans l Ouest ;
- numero : 39 ;
- date : juin 2026 ;
- pagination : 68 pages ;
- fichier source : PDF allege fourni pour analyse ;
- stockage Git : interdit ;
- usage : proof local uniquement.

## Pourquoi ce numero est pertinent

Ce numero contient suffisamment de complexite pour tester le pipeline :

- couverture ;
- publicites pleine page ;
- sommaire ;
- edito ;
- mentions editeur ;
- portraits ;
- publireportages ;
- recette ;
- bonnes adresses ;
- evenements ;
- credits photos ;
- sites web et reseaux sociaux ;
- pages tres visuelles.

## Rubriques sources attendues

A partir du sommaire :

| Page | Rubrique | Role |
|---:|---|---|
| 6 | en tete a tete | rencontres et portraits |
| 13 | a vol d oiseau | selection territoriale |
| 24 | coup de fourchette | gastronomie / recette |
| 30 | merci pour l adresse | bonnes adresses |
| 51 | envie de sortir | rendez-vous et sorties |
| 66 | s inspirer | tendances / inspiration |

## Typologie minimale a detecter

| Type | Description | Action cible |
|---|---|---|
| cover | couverture du numero | archive + page numero |
| advertisement | publicite pleine page | archive / ignorer par defaut |
| editorial | edito | page numero ou article archive |
| masthead | mentions editeur | donnees internes / archive |
| portrait | rencontre non sponsorisee | article prioritaire |
| publireportage | contenu sponsorise signale | brouillon avec disclosure |
| recipe | recette | article evergreen possible |
| place_feature | bonne adresse / lieu | article + fiche lieu possible |
| event | sortie ou rendez-vous date | article date / a verifier |
| trend | inspiration / tendance | article court ou social pack |
| visual_page | page principalement visuelle | media / galerie |

## Points critiques

### Publireportage

Tout contenu signale comme publireportage doit etre marque comme sponsorise.

Aucun publireportage ne doit etre publie comme editorial neutre.

### Contacts publics

Les coordonnees imprimees dans le magazine peuvent etre extraites, mais elles doivent etre marquees comme a verifier avant republication web ou sociale.

### Droits medias

Aucune image ne doit etre exposee publiquement sans statut de droits.

### Contenu date

Les evenements, appels a candidatures et rendez-vous doivent avoir un statut temporel ou une date d expiration si pertinent.

### Pages visuelles

Les pages riches en images doivent etre distinguees des pages textuelles. L extraction texte seule n est pas suffisante pour juger leur valeur.

## Ce que PROOF-01A ne fait pas

- pas de script ;
- pas d import Directus ;
- pas de stockage R2 ;
- pas de setup Next.js ;
- pas d index Meilisearch ;
- pas de publication ;
- pas de PDF dans Git.

## Go vers PROOF-01B si

- le manifest est clair ;
- le JSON pivot est defini ;
- les sorties attendues sont definies ;
- la checklist est exploitable ;
- les risques sont documentes ;
- aucun fichier lourd n a ete ajoute.

## Decision attendue apres PROOF-01A

Si ce protocole est valide, PROOF-01B pourra creer un script local minimal pour produire :

- extraction brute ;
- JSON page par page ;
- rapport qualite ;
- premiere segmentation.
