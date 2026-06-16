# Fixtures policy — IEUFO

## Objectif

Ce document definit comment gerer les fichiers de test et exemples.

Le projet manipule des PDF et medias potentiellement lourds. Ces fichiers ne doivent pas etre stockes dans Git.

## Regles principales

- Les PDF complets restent hors depot.
- Les medias sources lourds restent hors depot.
- Les extraits de test doivent etre legers.
- Les donnees sensibles doivent etre anonymisees.
- Les fichiers generes lourds restent hors depot.
- Les tests doivent documenter les fichiers attendus sans les commiter si trop lourds.

## Dossiers ignores

Les dossiers suivants sont reserves aux tests locaux et ignores par Git :

- `samples/` ;
- `fixtures/private/` ;
- `fixtures/raw/` ;
- `exports/` ;
- `tmp/`.

## Fixtures autorisees

Autorise :

- petits JSON anonymises ;
- schemas exemples ;
- extraits texte courts ;
- manifests de fichiers ;
- images miniatures factices si necessaire.

Interdit sans validation :

- PDF complets ;
- images haute definition ;
- exports complets ;
- donnees annonceurs reelles ;
- informations personnelles non anonymisees.

## Manifest de test

Pour documenter un numero test sans stocker le fichier lourd, utiliser un manifest :

```json
{
  "issue": "test-001",
  "source_file": "samples/issue-test.pdf",
  "expected_pages": 68,
  "notes": "fichier local non commite"
}
```

## Preuves PDF

Les 3 numeros tests de PROOF-01 doivent rester hors depot.

Les resultats acceptables peuvent etre documentes sous forme :

- resume Markdown ;
- JSON leger anonymise ;
- rapport d extraction ;
- liste d erreurs.

## Regle agents

Si un agent detecte un fichier lourd ou sensible, il doit signaler le risque et ne pas l ajouter au repo.
