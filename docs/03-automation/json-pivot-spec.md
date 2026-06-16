# JSON pivot spec — IEUFO PROOF-01A

## Objectif

Le JSON pivot est le format intermediaire entre l extraction PDF et les futures sorties : Directus, site Next.js, Meilisearch, social pack et reporting.

Il doit etre assez riche pour representer le numero, mais assez simple pour etre relu et corrige.

## Principes

- Le JSON pivot ne publie rien.
- Le JSON pivot conserve les sources.
- Le JSON pivot distingue editorial, sponsorise, publicite et contenu date.
- Le JSON pivot marque les donnees a verifier.
- Le JSON pivot ne contient pas de fichiers lourds.
- Le JSON pivot peut contenir des chemins locaux ou references temporaires pendant la preuve.

## Structure cible

```json
{
  "import_run": {},
  "issue": {},
  "sections": [],
  "pages": [],
  "articles": [],
  "people": [],
  "places": [],
  "towns": [],
  "territories": [],
  "advertisers": [],
  "media_assets": [],
  "social_posts": [],
  "content_scores": [],
  "warnings": []
}
```

## `import_run`

```json
{
  "run_id": "proof-01a-issue-039",
  "status": "draft",
  "source_file_policy": "local_only",
  "started_at": null,
  "finished_at": null,
  "page_count_detected": 68,
  "warnings_count": 0,
  "errors_count": 0
}
```

## `issue`

```json
{
  "issue_number": 39,
  "magazine": "Il etait une fois dans l Ouest",
  "edition": "ouest-lyonnais",
  "title": "Rencontres et portraits d ici",
  "publication_month": "juin",
  "publication_year": 2026,
  "page_count": 68,
  "status": "proof_only",
  "source_pdf_storage": "local_only",
  "git_storage_allowed": false,
  "cover_page": 1,
  "masthead_page": 5
}
```

## `sections`

```json
[
  {
    "section_id": "section-en-tete-a-tete",
    "title": "en tete a tete",
    "start_page": 6,
    "content_role": "portraits"
  }
]
```

Champs requis :

- `section_id` ;
- `title` ;
- `start_page` ;
- `content_role`.

## `pages`

Chaque page peut etre documentee ainsi :

```json
{
  "page_number": 8,
  "raw_text": "...",
  "text_extraction_quality": "medium",
  "visual_page": false,
  "detected_section": "en tete a tete",
  "detected_content_ids": ["article-audrey-thirial"],
  "warnings": []
}
```

## `articles`

```json
{
  "article_id": "article-audrey-thirial",
  "title": "Audrey Thirial",
  "subtitle": "Fresquiste, muraliste, directrice artistique",
  "content_type": "portrait",
  "section_id": "section-en-tete-a-tete",
  "source_pages": [8, 9, 10, 11],
  "body_text": "...",
  "excerpt": "...",
  "is_sponsored": false,
  "sponsor_disclosure": null,
  "validation_status": "to_review",
  "publication_recommendation": "publish",
  "contact_visibility": "none",
  "rights_review_required": true
}
```

Pour un publireportage :

```json
{
  "article_id": "article-bol-d-air",
  "title": "Bol d Air",
  "content_type": "publireportage",
  "section_id": "section-a-vol-d-oiseau",
  "source_pages": [19, 20, 21],
  "is_sponsored": true,
  "sponsor_disclosure": "PUBLIREPORTAGE",
  "validation_status": "to_review",
  "publication_recommendation": "review"
}
```

## Content types

Valeurs autorisees v1 :

- cover ;
- advertisement ;
- editorial ;
- masthead ;
- portrait ;
- publireportage ;
- recipe ;
- place_feature ;
- event ;
- trend ;
- visual_page ;
- archive.

## `people`

```json
{
  "person_id": "person-audrey-thirial",
  "full_name": "Audrey Thirial",
  "role": "fresquiste muraliste",
  "related_article_ids": ["article-audrey-thirial"],
  "public_visibility": "to_review"
}
```

## `places`

```json
{
  "place_id": "place-bol-d-air",
  "name": "Bol d Air",
  "place_type": "restaurant",
  "town": "Dardilly",
  "related_article_ids": ["article-bol-d-air"],
  "contact_visibility": "to_check",
  "public_visibility": "to_review"
}
```

## `towns`

```json
{
  "town_id": "town-dardilly",
  "name": "Dardilly",
  "territory": "ouest-lyonnais",
  "detected_in_pages": [13, 19, 20, 22]
}
```

## `media_assets`

```json
{
  "media_id": "media-issue-039-cover",
  "media_type": "cover",
  "source_page": 1,
  "credit": "to_check",
  "rights_status": "to_check",
  "public_visibility": "to_review",
  "storage_policy": "not_in_git"
}
```

## `social_posts`

```json
{
  "social_post_id": "social-audrey-thirial-instagram-01",
  "related_article_id": "article-audrey-thirial",
  "channel": "instagram",
  "format": "post",
  "caption": "draft_to_generate_later",
  "status": "not_generated_in_proof_01a"
}
```

## `content_scores`

```json
{
  "article_id": "article-joseph-pilates-club",
  "extraction_confidence": 0.8,
  "article_boundary_confidence": 0.7,
  "seo_local_score": 8,
  "geo_ai_score": 7,
  "social_score": 9,
  "linkedin_score": 7,
  "commercial_score": 8,
  "evergreen_score": 7,
  "rights_risk_score": 5,
  "validation_effort": "medium",
  "recommendation": "review"
}
```

## `warnings`

Warnings possibles :

- `low_text_quality` ;
- `visual_page_only` ;
- `sponsored_content_detected` ;
- `contact_detected` ;
- `rights_credit_missing` ;
- `dated_event` ;
- `article_boundary_uncertain`.

## Regles de qualite

Un JSON pivot est exploitable si :

- toutes les pages sont referencees ;
- les sections principales sont detectees ;
- les contenus longs ont des pages source ;
- le statut sponsorise est explicite ;
- les contacts sont a verifier ;
- les droits medias sont a verifier ;
- les warnings ne sont pas masques.
