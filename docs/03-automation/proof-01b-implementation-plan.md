# PROOF-01B — Local raw PDF extraction plan

## Objectif

PROOF-01B est le premier test executable du projet IEUFO.

Il doit verifier qu un PDF local reel peut etre lu page par page et transforme en extraction brute mesurable, sans mettre le PDF dans Git et sans demarrer l infrastructure complete.

## Question a trancher

Peut-on prendre le numero 39 en PDF local et produire automatiquement :

- une extraction brute page par page ;
- des metriques simples ;
- des signaux editoriaux basiques ;
- un journal d import ;
- un rapport qualite lisible.

## Perimetre inclus

Le lot cree :

- `tools/proof-01b/README.md` ;
- `tools/proof-01b/requirements.txt` ;
- `tools/proof-01b/extract_issue_raw.py`.

Le script doit :

- accepter un chemin PDF local ;
- accepter un numero de magazine ;
- accepter un dossier de sortie ;
- verifier l existence du fichier ;
- lire le nombre de pages ;
- extraire le texte page par page ;
- compter caracteres, mots et lignes ;
- evaluer une qualite d extraction simple ;
- detecter quelques signaux basiques ;
- produire des sorties dans `exports/` ou un dossier fourni ;
- ne rien publier ;
- ne pas appeler d infrastructure externe.

## Hors perimetre

PROOF-01B ne fait pas :

- R2 ;
- Directus ;
- PostgreSQL ;
- Next.js ;
- Meilisearch ;
- IA generative ;
- segmentation avancee ;
- scoring editorial avance ;
- social pack complet ;
- publication ;
- OCR.

## Commande cible

Depuis la racine du repo :

```powershell
python -m venv .venv
.venv\Scripts\activate
pip install -r tools/proof-01b/requirements.txt
python tools/proof-01b/extract_issue_raw.py --pdf "samples/039ETAITOUEST_01_68 web.pdf" --issue 39 --out "exports/proof-01b/issue-039"
```

## Sorties locales attendues

Dans le dossier de sortie :

```text
issue.raw.json
issue.import-log.json
proof-01b-quality-report.md
```

Ces fichiers sont locaux et ignores par Git par defaut.

## Signaux basiques a detecter

- couverture ;
- sommaire ;
- edito ;
- mentions editeur ;
- publireportage ;
- rubriques principales ;
- presence web ;
- presence reseaux sociaux ;
- contact imprime ;
- page pauvre en texte ;
- page probablement visuelle.

## Criteres d acceptation

Go vers PROOF-01C si :

- le script se lance localement ;
- le PDF reste hors Git ;
- 68 pages sont detectees pour le numero 39 ;
- `issue.raw.json` est genere ;
- `issue.import-log.json` est genere ;
- `proof-01b-quality-report.md` est genere ;
- le sommaire est detecte ;
- au moins 5 rubriques sur 6 sont detectees ;
- au moins un publireportage est detecte ;
- les pages pauvres en texte sont signalees ;
- le rapport permet de decider la suite.

## No-go temporaire

No-go si :

- le script ne lit pas le PDF ;
- la pagination est fausse ;
- le texte est massivement vide ;
- les rubriques ne sont pas detectees ;
- les sorties sont trop volumineuses ou illisibles ;
- le script tente de faire de la generation editoriale.

## Prochaine etape si go

PROOF-01C devra traiter la segmentation : rubriques, articles candidats, limites de pages, type de contenu et premiere structure `issue.structured.json`.
