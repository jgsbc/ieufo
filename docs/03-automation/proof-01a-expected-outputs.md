# PROOF-01A — Expected outputs

## Objectif

Ce document liste les sorties attendues de la future preuve PROOF-01B.

PROOF-01A ne produit pas encore ces fichiers. Il definit leur forme et leur utilite.

## Sorties attendues

```text
issue.raw.json
issue.structured.json
issue.content-candidates.json
issue.social-pack.md
issue.import-log.json
proof-01b-quality-report.md
```

Ces fichiers seront generes localement pendant les tests et resteront hors Git sauf validation explicite sous forme legere ou anonymisee.

## `issue.raw.json`

### Role

Contenir l extraction brute page par page.

### Contenu minimum

- numero de page ;
- texte brut ;
- indicateur page visuelle ;
- warnings ;
- qualite d extraction estimee.

### Exemple conceptuel

```json
{
  "issue_number": 39,
  "pages": [
    {
      "page_number": 4,
      "raw_text": "sommaire ...",
      "text_extraction_quality": "high",
      "visual_page": false,
      "warnings": []
    }
  ]
}
```

## `issue.structured.json`

### Role

Contenir la segmentation par rubriques, articles et blocs utiles.

### Contenu minimum

- issue ;
- sections ;
- pages ;
- articles candidats ;
- entites detectees ;
- warnings.

### Criteres

- les 68 pages sont referencees ;
- le sommaire est detecte ;
- les rubriques principales sont presentes ;
- les contenus sponsorises sont marques.

## `issue.content-candidates.json`

### Role

Lister les contenus candidats a transformer.

### Contenu minimum

Pour chaque contenu :

- titre ;
- type ;
- pages source ;
- section ;
- sponsorise ou non ;
- score SEO local ;
- score social ;
- score commercial ;
- effort de validation ;
- recommandation.

### Recommandations possibles

- publish ;
- review ;
- archive ;
- ignore ;
- social_only ;
- later.

## `issue.social-pack.md`

### Role

Preparer les contenus sociaux sans publication automatique.

### Contenu minimum

- posts Instagram / Facebook proposes ;
- posts LinkedIn proposes ;
- stories suggerees ;
- calendrier indicatif ;
- hashtags ;
- CTA ;
- liens a verifier ;
- visuels suggeres.

### Regle

Le social pack reste un brouillon. La programmation se fait via Meta Business Suite ou manuellement.

## `issue.import-log.json`

### Role

Tracer le traitement.

### Contenu minimum

- run_id ;
- source policy ;
- started_at ;
- finished_at ;
- pages detected ;
- sections detected ;
- articles detected ;
- warnings ;
- errors ;
- status.

### Statuts possibles

- success ;
- success_with_warnings ;
- failed ;
- partial.

## `proof-01b-quality-report.md`

### Role

Aider JG a decider si on continue.

### Contenu minimum

- resume ;
- qualite extraction ;
- rubriques detectees ;
- contenus detectes ;
- erreurs ;
- risques ;
- temps de validation estime ;
- decision go / no-go.

## Regles de stockage

Par defaut, ces sorties sont locales et ignorees par Git.

Seuls des exemples reduits, anonymises ou fictifs pourront etre ajoutes au repo apres validation.

## Criteres d acceptation PROOF-01B

| Critere | Seuil |
|---|---:|
| Pages detectees | 68 / 68 |
| Sommaire detecte | oui |
| Rubriques detectees | au moins 5 / 6 |
| Articles longs detectes | au moins 8 |
| Publireportages identifies | oui |
| Contacts marques a verifier | oui |
| Credits media conserves | oui |
| JSON structure lisible | oui |
| Temps validation estime | moins de 60 min |
| Aucun fichier lourd dans Git | oui |
