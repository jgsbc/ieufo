# Configuration policy — IEUFO

## Objectif

Ce document definit les regles de configuration du projet.

## Principes

- Les valeurs reelles de configuration restent hors depot.
- Les exemples doivent utiliser des valeurs factices.
- Les configurations local, validation et production sont separees.
- Les acces metier sont geres par les responsables autorises.
- Les agents ne doivent pas recopier de valeur privee dans la documentation ou le code.

## Categories de configuration

Le projet aura besoin de configuration pour :

- l application publique ;
- le back-office ;
- la base de donnees ;
- le stockage fichiers ;
- la recherche ;
- la mesure d audience ;
- les generations assistees.

## Environnements

| Environnement | Usage |
|---|---|
| local | developpement |
| proof | tests d architecture |
| staging | validation |
| production | public |

Chaque environnement a sa propre configuration.

## Fichier exemple

Un fichier d exemple pourra etre cree plus tard avec uniquement des placeholders.

## Incident

Si une valeur privee est exposee, il faut la remplacer, verifier les acces, documenter l incident et corriger le processus.
