# Environments — IEUFO

## Objectif

Ce document definit les environnements du projet afin d eviter les confusions entre tests locaux, validation, production et experimentation.

## Environnements cibles

| Environnement | Usage | Donnees | Public |
|---|---|---|---|
| local | Developpement VS Code | donnees fictives ou extraits autorises | non |
| proof | Preuves PDF et JSON pivot | numeros tests hors Git | non |
| staging | Validation JG / equipe | donnees proches production | non ou acces limite |
| production | Site public | contenus valides | oui |
| sandbox | Experimentations agents | donnees fictives | non |

## Local

Usage : developpement sur PC local.

Contient :

- services locaux ;
- fixtures legeres ;
- configuration locale ;
- aucun secret commite ;
- aucun PDF lourd commite.

## Proof

Usage : verifier l architecture avec 3 numeros tests.

Objectif : mesurer extraction, classification, scoring et temps de validation.

Les fichiers sources restent hors Git.

## Staging

Usage : validation fonctionnelle avant production.

Doit permettre :

- relire une page numero ;
- tester une recherche ;
- verifier un social pack ;
- valider les permissions ;
- verifier les metadonnees SEO.

## Production

Usage : site public et donnees validees.

Regles :

- uniquement contenus valides ;
- medias publics seulement si droits verifies ;
- donnees annonceurs internes masquees ;
- monitoring minimal ;
- sauvegardes actives.

## Sandbox

Usage : experimentation ponctuelle.

Regles :

- pas de donnees sensibles ;
- pas de dependance production ;
- suppression possible ;
- resultats documentes avant reutilisation.

## Promotion entre environnements

Un contenu ou une fonctionnalite passe de local/proof a staging, puis production, uniquement si :

- criteres d acceptation remplis ;
- validation humaine faite ;
- risques notes ;
- rollback ou correction possible.

## Variables d environnement

Les variables reelles sont gerees hors Git. Le repo ne contiendra que des exemples sans valeur sensible.
