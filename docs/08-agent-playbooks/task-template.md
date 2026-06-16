# Task Template — Prompts CCP pour agents IEUFO

Ce document fournit des templates de mission pour les agents VS Code / Codex / Copilot.

Regle : chaque mission doit etre bornee, testable et reversible.

---

## 1. Template audit read-only

```text
Tu es l agent [ROLE].

Objectif : auditer [ZONE] du projet IEUFO.

Mode : READ-ONLY.

Perimetre autorise :
- [fichiers/dossiers]

Interdits :
- ne rien modifier ;
- ne creer aucun fichier ;
- ne lancer aucune action destructive ;
- ne pas installer de dependance.

Analyse attendue :
- etat actuel ;
- incoherences ;
- risques ;
- manques ;
- recommandations ;
- prochain lot propose.

Sortie attendue :
- resume compact ;
- fichiers inspectes ;
- risques ;
- proposition de plan ;
- questions bloquantes uniquement si indispensables.
```

---

## 2. Template plan avant patch

```text
Tu es l agent [ROLE].

Objectif : proposer le plan pour [LOT].

Ne modifie rien.

Contexte :
- [rappel court]

Perimetre autorise :
- [fichiers]

Perimetre interdit :
- [fichiers]

Contraintes :
- pas de refonte globale ;
- pas de changement hors scope ;
- pas de secret ;
- pas de fichier lourd ;
- validation humaine avant publication ;
- respecter AGENTS.md.

Sortie attendue :
1. comprehension ;
2. plan exact ;
3. fichiers a creer/modifier ;
4. risques ;
5. tests prevus ;
6. criteres d acceptation ;
7. demande de validation avant patch.
```

---

## 3. Template patch documentation

```text
Tu es l agent Documentation.

Objectif : appliquer le lot documentaire valide [LOT].

Perimetre autorise :
- [liste exacte des fichiers]

Interdits :
- ne pas creer de code applicatif ;
- ne pas modifier la stack ;
- ne pas ajouter de secret ;
- ne pas ajouter de fichiers lourds ;
- ne pas sortir des fichiers valides.

Exigences :
- Markdown clair ;
- titres explicites ;
- contenu actionnable ;
- decisions separees des hypotheses ;
- criteres d acceptation presents si pertinent.

Validation :
- verifier les liens internes ;
- verifier la coherence avec AGENTS.md ;
- verifier qu aucun fichier hors scope n a change.

Sortie :
- fichiers crees/modifies ;
- resume ;
- risques ;
- suite proposee.
```

---

## 4. Template patch code

```text
Tu es l agent [ROLE].

Objectif : implementer [LOT] de maniere minimale.

Perimetre autorise :
- [fichiers/dossiers]

Perimetre interdit :
- [fichiers/dossiers]

Contraintes :
- patch minimal ;
- pas de refactor non demande ;
- pas de changement de stack ;
- pas de secret ;
- pas de fichier lourd ;
- logs si script ;
- erreurs explicites ;
- types clairs ;
- respecter AGENTS.md.

Tests a lancer :
- [commande]

Criteres d acceptation :
- [liste]

Sortie :
- comprehension ;
- fichiers modifies ;
- tests lances ;
- resultats ;
- risques ;
- suite proposee.
```

---

## 5. Template revue QA / Red Team

```text
Tu es l agent QA / Red Team.

Objectif : relire [LOT] et chercher les risques.

Mode : READ-ONLY.

Analyse :
- coherence avec AGENTS.md ;
- perimetre respecte ;
- risques techniques ;
- risques securite ;
- risques RGPD ;
- risques droits medias ;
- risques SEO ;
- risques maintenance ;
- tests manquants ;
- dette introduite.

Sortie :
1. verdict ;
2. points bloquants ;
3. points importants ;
4. points mineurs ;
5. recommandations ;
6. go / no-go.
```

---

## 6. Template vertical slice

```text
Tu es l agent Architecte.

Objectif : definir le vertical slice minimal pour prouver [ZONE].

Contraintes :
- un seul flux complet ;
- pas de feature secondaire ;
- pas d automatisation sociale API ;
- pas de donnees reelles sensibles ;
- pas de PDF dans Git.

Sortie attendue :
- flux cible ;
- donnees d entree ;
- donnees de sortie ;
- fichiers touches ;
- criteres d acceptation ;
- tests ;
- risques ;
- decision go/no-go.
```

---

## 7. Template resume final de lot

```text
Resume du lot [LOT]

Ce qui a ete fait
- ...

Fichiers modifies
- ...

Validation
- ...

Risques / limites
- ...

Decisions restantes
- ...

Prochain pas recommande
- ...
```
