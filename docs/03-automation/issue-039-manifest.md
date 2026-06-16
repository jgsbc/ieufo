# Issue 039 manifest — Proof local

## Statut

Ce manifest documente le numero 39 utilise pour PROOF-01A.

Le PDF source reste hors Git.

## Identite du numero

| Champ | Valeur |
|---|---|
| issue_number | 39 |
| magazine | Il etait une fois dans l Ouest |
| edition | Ouest lyonnais |
| publication_date | juin 2026 |
| page_count | 68 |
| cover_theme | Rencontres et portraits d ici |
| source_file | local only |
| git_storage | forbidden |
| proof_status | intake documented |

## Rubriques du sommaire

| Start page | Rubrique | Description |
|---:|---|---|
| 6 | en tete a tete | Rencontres et confidences avec celles et ceux qui faconnent le territoire |
| 13 | a vol d oiseau | Limonest et Dardilly |
| 24 | coup de fourchette | Recette, adresse gourmande et conseils de chefs |
| 30 | merci pour l adresse | Selection de bonnes adresses |
| 51 | envie de sortir | Rendez-vous festifs du moment |
| 66 | s inspirer | Tendances |

## Contenus reperes pour le test

| Pages | Titre / sujet | Type attendu | Notes |
|---|---|---|---|
| 1 | Couverture N39 | cover | image numero |
| 2-3 | Publicite bijouterie | advertisement | archive / ignorer par defaut |
| 4 | Sommaire | table_of_contents | source rubriques |
| 5 | Edito et mentions editeur | editorial + masthead | donnees editeur, droits, equipe |
| 8-11 | Audrey Thirial | portrait | contenu editorial prioritaire |
| 15-17 | Maison Neyrand | publireportage | sponsorise, Limonest |
| 19-21 | Bol d Air | publireportage | sponsorise, Dardilly |
| 22-23 | La Piece Manquante | publireportage | sponsorise, Dardilly |
| 25 | Ceviche de maigre | recipe | recette, JOLS |
| 27-29 | JOLS | publireportage | sponsorise, Limonest |
| 33-35 | Pienu | publireportage | sponsorise, Pommiers / Beaujolais |
| 37-39 | Joseph Pilates Club | publireportage | sponsorise, Tassin-la-Demi-Lune |
| 41 | La Cambuse | publireportage | sponsorise, Tassin-la-Demi-Lune |
| 51+ | Envies de sortir | event | contenus dates |
| 66+ | S inspirer | trend | contenus courts / inspiration |

## Entites utiles attendues

### Communes reperables

- Limonest ;
- Dardilly ;
- Tassin-la-Demi-Lune ;
- Pommiers ;
- Theize ;
- Marcy-l Etoile ;
- Champagne-au-Mont-d Or ;
- Morance ;
- Lyon.

### Types de lieux reperables

- restaurant ;
- studio de Pilates ;
- atelier artistique ;
- entreprise d architecture interieure ;
- lieu evenementiel ;
- producteur / atelier vegetal ;
- concours gastronomique ;
- festival.

## Risques identifies

| Risque | Niveau | Traitement |
|---|---:|---|
| Confusion editorial / publireportage | fort | champ `is_sponsored` obligatoire |
| Contacts imprimes | moyen | `contact_visibility` a verifier |
| Droits photos | fort | `rights_status` obligatoire |
| Evenements dates | moyen | `expires_at` ou statut date |
| Pages tres visuelles | moyen | `visual_page` et media metadata |
| Texte casse par extraction | moyen | score qualite extraction |

## Conditions de validation

Le numero 39 est valide comme fixture locale si :

- les 68 pages sont reconnues ;
- le sommaire est detecte ;
- au moins 5 rubriques sur 6 sont detectees ;
- au moins 8 contenus longs sont proposes ;
- les publireportages sont distingues ;
- les contacts ne sont pas autopublies ;
- les credits medias sont conserves ;
- aucun fichier source n est ajoute au repo.
