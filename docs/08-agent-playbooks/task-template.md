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

---

## 8. Contrat RODEOH obligatoire pour toute nouvelle mission

Les exemples historiques ci-dessus restent des gabarits, jamais des ordres actifs. Les compléter avec ce contrat ; [AGENTS](../../AGENTS.md), [ACTIVE_LOT](../../ACTIVE_LOT.md), les décisions et le [registre des gates](../06-operations/RODEOH_R0.md) conservent leur autorité.

```text
Cible : résultat réel attendu, mode, lot, tâches et épiques.
Contexte : sources autorisées, versions/provenance, capacité réutilisée,
         contradiction et inconnues ; ne pas relire les corpus sans nécessité.
Base : dépôt, branche et SHA exact ; état du travail ; date de lecture.
Périmètre : liste exhaustive des fichiers autorisés/interdits,
            sortie distincte si audit, un seul domaine d'écriture.
Contraintes : règles métier, droits, confidentialité, dépendances,
              versions acceptées et budget maximum ; aucune dépense implicite.
Autorité : gate, valideur, date et preuve ; distinguer patch local,
           commit, push, issue/PR, fusion, réglage, envoi et publication.
           Tout effet externe non explicitement autorisé est interdit.
Preuve : critères, commandes/contrôles, cas et états, artefact/SHA/hash si requis.
Arrêt : drift de base ou de fichiers, besoin hors scope, donnée privée,
        test manquant indispensable ou effet externe non autorisé.
Sortie : diff et fichiers, résultats réellement exécutés, risques,
         état de réception, rollback borné et prochain gate.
Transfert : ce contrat + preuves minimales expurgées ; aucun secret,
            corpus personnel ou données client ; aucun nouveau pouvoir délégué.
```

Une preuve historique reste historique. Utiliser OBSERVE / DOCUMENTE / NON_TESTE / ABSENT / DENIED et distinguer candidat de composant portable. Les méthodes JGOS (base, scope, approval, hash et readback) sont réutilisables sans rendre son runtime obligatoire. Les anciens prompts Bridge ne doivent pas être déclenchés.

## 9. INIT-01 — contrat accepté à G1, réception locale G1b acquise

Cible DOC historique : les 16 fichiers conservés dans la section INIT-01 de [ACTIVE_LOT](../../ACTIVE_LOT.md), branche `codex/init-01`, base `1cc2eed941283204ad3f9db97d051cca1d3c8317`. Préserver décisions, scripts, données et historique. Contrôler liens, backlog, allowlist, invariants, diff et fichiers nouveaux ; aucun build, pipeline, service ou dépendance.

La validation G1 de JG le 25/11/2026 a autorisé le patch local ; elle n'autorisait ni commit ni livraison distante. Réception locale G1b acquise ensuite, sans effet Git externe. Le [registre R0](../06-operations/RODEOH_R0.md) contient la réception et les inconnues ; ne pas créer un journal de gates concurrent.

## 10. WEB-DESIGN-01 — contrat activé après G1b, arrêt G2

**Activation reçue :** message JG « continue » après remise INIT-01 arrêtée à G1b, le 25/11/2026. Mode PLAN / UX ; aucun code ou build. [ACTIVE_LOT](../../ACTIVE_LOT.md) fixe la sortie séparée et les seules mises à jour de statut permises.

**Entrées :** doctrine reçue, offres réellement validables, preuves/références, identité légale, actifs avec usage/crédit/version/approbateur, destination de recette candidate. Revoir Rosae réellement en desktop et mobile, sans copie des images, textes ou fontes. Les inconnues bloquent les contenus concernés, pas une recherche documentaire indépendante.

**Périmètre :** un espace de sortie séparé et ses fichiers précis doivent être désignés dans l'ordre actif. Sources en lecture seule ; aucun changement GitHub/service/WordPress, compte, achat, envoi ou publication.

**Livrables :** brief et arborescence, copy/CTA, une maquette responsive de référence, matrice intention → page → preuve → CTA et SERP datées, registre offres/actifs APPROUVE / INTERDIT / EN_ATTENTE, contact fictif explicitement simulé, pack social proposé et questions bloquantes.

Ne pas inventer les offres, chiffres ou avis ; vérifier BARNES/Enjoy, diffusion et rôle JG avec les habilités. Événementiel et nouvelles capacités ne sont publics que si actuels et approuvés. SEO/GEO : HTML accessible et preuves utiles, sans garantie de classement/citation ; pas de pages locales clonées ni volumes inventés. Source, cible et droit pour chaque proposition sociale ; aucune publication.

**Preuve / arrêt G2 :** JG, Anne-Cécile pour offres et personnes habilitées pour droits/design acceptent les versions, la maquette et les critères G3. Toute route non étayée est retirée/regroupée après accord. Aucune autorisation de code ou déploiement avant ce gate.

## 11. WEB-BUILD-01 — ordre préparé, non actif

**Activation :** G2 accepté et ordre borné. Branche proposée `codex/web-build-01` depuis les fondations réceptionnées ; SHA et allowlist de code à déterminer au préflight. Ne pas interpréter `apps/corporate/**` comme une autorisation ouverte aujourd'hui.

**Cible :** vitrine approuvée Next.js/TypeScript App Router export statique, contenu local typé, navigation/accessibilité, dérivés web autorisés ; un gestionnaire, lockfile et versions compatibles figées. Aucun CMS, DB, ERP, queue, worker, JGOS, transport réel de lead ou accès Drive/WP.

**Contraintes :** vrai basePath choisi avant l'artefact final ; images compatibles export ; pas de POST serveur, Server Actions, optimisation d'image nécessitant un runtime. Démo par défaut sans collecte/stockage/tracker/mailto réel ; noindex dans tous les HTML, pas de sitemap production soumis. Production seulement G5.

**Preuve :** lint, types, tests ciblés, build, revue humaine, contrôles réseau, routes/404 et préfixe, responsive, accessibilité, SEO et artefact. Seuils et livrables exacts dans le [contrat G3](../06-operations/RODEOH_R0.md#g3--recette-build-a-produire). Aucun PASS sans résultat et contexte de mesure.

**Sortie / arrêt :** diff, SHA, hash d'artefact, preuves et risques → G3. Aucune publication sur PR ou automatique ; WEB-RELEASE n'est exécutable que sur ordre précis après G4. Toute modification du SHA/actif/configuration revalide la recette affectée.
