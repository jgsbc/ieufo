# RODEOH R0 — sprint, autorité et preuves

**25 novembre 2026 — privé — fondations documentaires.**\
G0 acquis ; **G1 et G1b acceptés par JG pour les fondations locales** ; **WEB-DESIGN-01 remis pour revue G2, encore en attente**. Aucun corporate construit, site publié, compte ou service modifié. INIT-01 reste non commité.

Ce document est la source unique du sprint/gates. Le [CSV](BACKLOG_DIRECTEUR.csv) reste le catalogue canonique des épiques, [DECISIONS](../../DECISIONS.md) le journal des décisions et [ACTIVE_LOT](../../ACTIVE_LOT.md) le contrat d'écriture. Les états d'implémentation ne valent pas acceptation métier.

## Provenance et décision G1

| Élément | Trace |
|---|---|
| Base auditable | [jgsbc/ieufo, commit 1cc2eed941283204ad3f9db97d051cca1d3c8317](https://github.com/jgsbc/ieufo/commit/1cc2eed941283204ad3f9db97d051cca1d3c8317) |
| Rapport préalable | `INIT-00_RESULT.md`, v1.0 du 25/11/2026, conservé hors dépôt ; SHA-256 `D883D113C3E1154A01DFACF979B8D3745698A7ED0DBBC28D68CC32C3E282A9CA` |
| Accord utilisateur | JG : **« je valide, continue »**, 25/11/2026, après remise d'INIT-00 dans le chat de lancement. Heure exacte du message non consignée |
| Portée acceptée | ADR-009/D-011, branche `codex/init-01`, 16 fichiers documentaires, backlog et repli local si Pages non qualifié |
| Portée non accordée | Commit/push/PR/merge, réglages, achat, dépôt public, publication, code applicatif, accord des fondatrices/DA sur offres/actifs |
| Option non sélectionnée | Retrait de R0-13 des dépendances de R0-14 : conserver la dépendance initiale jusqu'à décision explicite |
| Contrôle avant patch | 25/11 à 14:56 CET : main local propre, HEAD local/distant égal à la base, branche homonyme absente ; branche locale ensuite créée |
| Autorité technique | L'accès admin GitHub observé ne vaut pas mandat commercial, droit de reproduction ou accord RODEOH |

Les sources externes de lancement ne sont pas une dépendance locale à ouvrir pour comprendre ce dépôt. Leurs décisions utiles sont reprises ici et dans ADR-009 ; les originaux et anciens prompts restent archivés hors Git.

| Entrée de lancement v1.0 | SHA-256 de la source préservée |
|---|---|
| `00_LANCEMENT.md` | `D18F403C1911B1C5BE5388117DE8A3EC4F09017396F7DCF23B08BD29B42CD4AA` |
| `01_BACKLOG_DIRECTEUR.csv` | `394BA2D8C9CB26AFDD968362D040489BCDB9A07A06FE5D04EA5D6AA550677EC7` |
| `02_ORDRE_INIT_00.md` | `BCD4C339F1617DD881F0F2C297F5B4859802F853260DAE6920DC5DCADD13FB76` |
| `03_SPRINT_R0.md` | `D18F9029EA71A8ED221A28B9183EDD8FC1800C350500C2FED7720F3058A5C30D` |

## État d'accès observé dans INIT-00

Ces observations du 25/11 ne prouvent pas un état futur. Aucun paramètre n'est changé par INIT-01.

| Surface | Preuve / résultat | Limite et repli |
|---|---|---|
| GitHub repo | ID 1271212697, `jgsbc/ieufo`, private, main, non archivé, accès admin ; une branche, aucune PR ouverte | Nom, historique et visibilité conservés |
| Git local | 39 fichiers suivis avant INIT-01, propre, même HEAD que main distant | Aucun fetch/pull ni clone nécessaire |
| Pages | GET repo `has_pages:false` ; GET Pages 404 | Aucun site configuré ; offre exacte NON_VERIFIEE |
| Plan / protections | GET user `plan:null` ; main `protected:false` ; protection/rulesets 403 demandant Pro | Revue manuelle du diff/SHA ; ne pas ouvrir le dépôt ni acheter une offre implicitement |
| Actions | Activées, `allowed_actions:all`, pas de pinning global exigé ; permission workflow par défaut read, approbation PR par bot false | 0 workflow, run, runner auto-hébergé et environnement ; quota/coût runners hébergés NON_VERIFIES |
| Secrets Actions repo | Compteur 0, aucune valeur lue | Pas un scan exhaustif de tout historique/local |
| Drive #39 | Métadonnées et 24 dossiers directs accessibles ; pas de pagination restante | 502 fichiers / 3,41 Go sont historiques, non recomptés ; droits de publication non vérifiés |
| Rosae | Rendu desktop réellement observé dans INIT-00 | Mobile, fontes exactes, performance/accessibilité à examiner dans WEB-DESIGN |
| Offres/droits/mentions | Déclarations métier disponibles, pas de registre public approuvé | Bloquant pour les contenus G2/G4 ; chaque actif non validé reste privé |
| OVH, domaines/mail, Adobe, Meta, comptes Calaméo | NON_TESTES ; WordPress uniquement en lecture publique dans INIT-00 | Aucun changement ; production/mandats hors INIT-01 |

### Capacités reprises, sans transfert de runtime

- IEUFO : PROOF-01B/C/D/E présents à la base, extraction → segmentation → scoring → briefs internes. La segmentation est spécialisée numéro 39 ; les trois PDF ne sont pas réceptionnés. Conserver scripts/specs, ne pas relancer les exports.
- LSDLA : commit `e8feb679a58354abe4622faab7563409cf3821ee`, package et collection Leads/tests contact inspectés. Réutiliser les principes de statuts/erreurs/validation, pas formulaire réel, endpoint, données ou assets client. Droits de transfert non établis, tests non rejoués.
- JGOS : commit `3d9c31851f37d14a003faea2008f85f87437acd4`, contrats de contexte/autorité et preuve DEV-20 documentaire. README « aucun NEXT » contredit roadmap « MAIL-210 » ; PR 290 draft non fusionnée observée. Méthode utile, runtime facultatif NON_TESTE ; aucune réparation.
- Bridge : [trace #113](https://github.com/jgsbc/tonteo-v3/issues/113#issuecomment-5500770378) et [run 33561906192](https://github.com/jgsbc/tonteo-v3/actions/runs/33561906192) retrouvé success. Preuve historique de déclenchement, pas droit d'exécuter ni preuve de portabilité.
- DISCOVERY-00 : index préamorcés réutilisés ; rapport fourni NOT_RUN. Aucun candidat déclaré VERIFIED_PORTABLE.

## Backlog canonique et delta INIT-01

Reprise contrôlée des 126 IDs (118 PLAN_DIRECTEUR + 8 AJOUT_PROPOSE), sans épique nouvelle ni réorganisation du catalogue :

1. GOV-00 : DISCOVERY → REVIEW, pour réception de sa consolidation dans Git à G1b. L'audit INIT-00 lui-même a été accepté à G1 ; cela ne clôt pas automatiquement l'ensemble de la reprise documentaire.
2. WEB-09 : ajouter SEC-03 aux dépendances, car la preuve de sécurité de livraison est nécessaire avant publication.
3. AUT-02 : clarifier le critère d'acceptation pour exclure toute modification de paramètres ou automatisation dans INIT-01.

Autres champs/IDs/horizons/priorités et statuts conservés. R0-02 ne livre pas les intégrations ARC-04 ; R0-03 ne livre pas l'IAM métier SEC-01. GOV-05/SEC-02 contribuent aux seules preuves d'autorité/droits/privacy pertinentes dès R0, sans imposer tout R1.

États du catalogue : BACKLOG → DISCOVERY → READY → IN_PROGRESS → REVIEW → ACCEPTANCE → DONE ; BLOCKED/DEFERRED motivés. DONE exige preuve et réception adaptée. Ne pas créer 126 issues : seuls les lots prêts et autorisés peuvent devenir tickets ; une seule écriture active par périmètre.

## Sprint R0

JG pilote l'exécution technique ; l'exécutant du lot courant est désigné dans ACTIVE_LOT. Les autres responsables opérationnels sont à nommer à l'activation de chaque mission, sans attribuer une approbation métier à l'agent.

| ID | Mission / épiques | Dépendances et gate | État / preuve |
|---|---|---|---|
| R0-01 | Audit GOV-00, ARC-01, AUT-01 | G0 | DONE pour l'audit borné : rapport accepté à G1, pas exécution d'une découverte exhaustive |
| R0-02 | Décisions GOV-01/02, ARC-01 ; limites ARC-04 | R0-01 | ACCEPTANCE locale : D-011/ADR-009 et fondations reçus G1b ; livraison Git non effectuée |
| R0-03 | Gouvernance GOV-03/04, SEC-03 ; limites SEC-01 | R0-02 + G1 | ACCEPTANCE documentaire G1b ; réglages/protections et sécurité de release non exécutés |
| R0-04 | Offres et preuves WEB-03 | R0-01 ; lecture autorisée | DISCOVERY : registre offres/droits produit ; confirmations métier et actifs EN_ATTENTE |
| R0-05 | Recherche SEO/local/GEO WEB-05/06 | R0-04 | REVIEW : six requêtes datées, benchmark et matrice produits ; cibles conditionnées aux offres G2 |
| R0-06 | Ressources/inspiration WEB-01 | R0-01 | REVIEW : Rosae desktop/mobile inspectée ; palette et alternatives proposées, droits métier EN_ATTENTE |
| R0-07 | Brief/maquette WEB-01/02 | R0-04/05/06 + G1b | REVIEW : WEB-DESIGN v1.0 remis, trois vues et copy ; G2 EN_ATTENTE |
| R0-08 | Socle statique WEB-04 | R0-03/07 + G2 | BACKLOG : première page et export racine/sous-chemin |
| R0-09 | Pages commerciales WEB-03/04 | R0-08 | BACKLOG : offres/texte/navigation approuvés |
| R0-10 | Portfolio/maison WEB-03 | R0-08 + droits G2 | BACKLOG : références/équipe exactes ou réduction approuvée |
| R0-11 | Conversion WEB-07 | R0-08 | BACKLOG : simulation inerte sans collecte |
| R0-12 | SEO/partage WEB-05/06 | R0-09/10/11 | BACKLOG : HTML, métadonnées, OG, schema et noindex |
| R0-13 | Pack social MKT-01/02/03 | R0-04/09 | REVIEW du plan : quatre semaines / douze copies proposées ; réception, actifs et destinations finales EN_ATTENTE, aucune publication |
| R0-14 | Recette WEB-08/09, SEC-03 | R0-09/10/11/12/13 | BACKLOG : SHA/hash, preuves fonctionnelles/visuelles/privacy, G3 |
| R0-15 | Publication recette WEB-09 | R0-14 + G4 | BACKLOG : artefact seul, voie admissible et rollback |
| R0-16 | Contrôle live WEB-09 | R0-15 | BACKLOG : URL réelle, HTTP/navigation/ressources/noindex, preuve de release |

Les épiques du CSV restent distinctes de ces tâches. Une contribution documentaire ne passe pas une épique entière en DONE. Les phases historiques IEUFO et les épiques RODEOH homonymes (notamment OPS-01) gardent leur namespace.

## Fenêtre cible et choix de repli

H0 technique recueilli dans INIT-00 : **25/11/2026 14:05:52 CET** ; début exact de la demande non chronométré, un H0 antérieur convenu prévaut. H0+48 h = **27/11 14:05:52 CET**. L'ambition initiale **27/11 11:45** ne laisse qu'environ 45 h 39 depuis ce repère. INIT-01 ne réinitialise pas H0.

| Créneau écoulé proposé | Résultat attendu, non promis |
|---|---|
| H0–4 | INIT-00 → G1 → INIT-01 → G1b ; voie de recette instruite |
| H4–10 | Offres/droits, recherche, brief/maquette → G2 |
| H10–16 | Socle statique et page de référence |
| H16–30 | Pages, références admises, contact démo |
| H30–38 | SEO/social et recette → G3 |
| H38–44 | G4, publication autorisée et contrôle live |
| H44–48 | Marge correctifs/revalidation ; ~1 h 39 seulement si cible 11 h 45 conservée |

Disponibilités humaines NON_CONFIRMEES ; aucune promesse nocturne/asynchrone. Si G1b manque à H4 ou G2 à H10 : replanifier avec JG. Sans voie admissible au plus tard G2, préparer l'export mais ne pas promettre une URL Pages. Sans G4, ne rien publier.

Réduction possible à G2 : accueil/maison, une offre approuvée, contact démo, mentions légales, confidentialité, 404 ; portfolio seulement si droits/preuve. Aucun retrait de page ou de R0-13 sans décision. On réduit le contenu autorisé, pas les contrôles. Si rien n'est publiable, la recette reste privée et la cible Pages est non atteinte.

## Faisabilité Pages et autorité séparée

Constat INIT-00 : site absent, plan exact NON_VERIFIE, protection privée refusée. Les options restent **non choisies et non exécutées**.

| Option | Projection technique seulement | Conditions |
|---|---|---|
| Dépôt privé compatible | `https://jgsbc.github.io/ieufo/`, basePath `/ieufo` | Plan/éligibilité et URL réelle vérifiés ; artefact public accepté, aucun upgrade implicite |
| Diffusion distincte, artefact seul | Nom proposé `rodeoh-recette`, URL `https://jgsbc.github.io/rodeoh-recette/` | Nom disponible NON_VERIFIE ; accord spécifique création/publicité, aucun source/historique privé |
| Repli local/privé | Aperçu local et export approuvé | Pas de nouvelle dépense ni service ; ne vaut pas recette Pages publique |

Pages ne doit pas servir d'hébergement commercial gratuit dans les usages interdits. L'étiquette « démo » et un formulaire inerte ne démontrent pas à elles seules la conformité. Évaluer la finalité réelle à G4 ; à défaut, repli local ou autre hébergement explicitement autorisé. [Limites Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)

Source privée ne signifie pas site privé. La publication privée documentée demande une organisation Enterprise Cloud ; propriétaire actuel User. Noindex ne protège pas les actifs. [Visibilité Pages](https://docs.github.com/en/enterprise-cloud@latest/pages/getting-started-with-github-pages/changing-the-visibility-of-your-github-pages-site)

Choisir le préfixe avant l'artefact final ; changement d'URL/basePath implique rebuild/hash/recette affectée. [Export Next.js](https://nextjs.org/docs/app/guides/static-exports), [basePath](https://nextjs.org/docs/app/api-reference/config/next-config-js/basePath). Noindex doit être lisible par les moteurs compatibles ; ne pas bloquer cette lecture par robots.txt. [Google noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing)

### Effets séparés, non autorisés par INIT-01

| Effet | Accord / preuve nécessaires | Retour arrière |
|---|---|---|
| Commit local | Demande explicite JG, diff reçu | Revert ciblé autorisé, pas de reset |
| Push/PR draft | Autorisation propriétaire/JG, branche et diff bornés | Fermeture selon accord, trace conservée |
| Merge | Réception G1b et accord explicite sur SHA | Revert du lot autorisé |
| Protections, Actions, environnement | Offre compatible et réglage exact approuvé ; permissions minimales | Paramètres antérieurs conservés, restauration autorisée ; sinon revue manuelle |
| CI build/test/artefact | Ordre WEB-BUILD après G2, workflow et coût autorisés | Revert/désactivation approuvé, aucune publication sur PR |
| Pages ou nouveau dépôt public | Option, finalité, visibilité, artefact, URL, droits et G4 explicites | Dépublication/retrait autorisé ; copies publiques non rappelables |
| Achat/upgrade, DNS/mail, endpoint réel, analytics/social | Budget/mandat distinct ; G5 pour production | Plan par service approuvé, pas de modification maintenant |
| Renommage/transfert | Différé hors chemin critique, cartographie d'impact avant accord | Réversibilité non supposée |
| WordPress | G-WP, double validation et sauvegarde/restauration | Uniquement le rollback approuvé |

## G3 — recette build a produire

Ces critères sont **proposés à accepter à G2**, aucun résultat applicatif n'est revendiqué dans INIT-01.

| Domaine | Critère | Preuve future |
|---|---|---|
| Fonctionnel | Toutes routes et 404, liens/ressources au préfixe réel et à la racine, aucune erreur console critique | Tests Playwright/HTTP |
| Conversion | Valeurs fictives, simulation visible, succès/erreur locaux, aucun POST/stockage/transport lead | Réseau et capture |
| Graphisme | Référence G2, largeurs 375/390, 768, 1280/1440, sans débordement horizontal | Captures et revue humaine |
| Accessibilité | Clavier/focus/labels/contrastes WCAG 2.2 AA cible, alt utiles, axe sans violation grave/critique | Tests et contrôles manuels |
| SEO | HTML initial, H1/title/meta cohérents, OG/schema visibles, noindex de chaque HTML dont 404 | Export et tests |
| Performance | Labo mobile accueil/offre/contact : Lighthouse ≥90, LCP ≤2,5 s, CLS ≤0,1 ; conditions/exception documentées et acceptées | Rapports ; INP terrain NON_MESURABLE avant trafic |
| Données | Allowlist actifs/droits, aucun secret/PDF lourd/fontes sans licence/source map sensible/donnée privée/API réelle | Revue et scan de l'artefact |
| Livraison | Lockfile, lint/types/tests/build, SHA exact et hash d'artefact, aucune publication automatique | Logs et manifeste |

WEB-DESIGN a été activé après G1b et son dossier est soumis à G2 ; WEB-BUILD reste un [contrat préparé](../08-agent-playbooks/task-template.md), non actif. L'allowlist de code proposée devra être figée avec les routes/actifs et versions au préflight après G2 ; ne pas copier aveuglément les dépendances LSDLA.

## Registre des gates

| Gate | État au 25/11/2026 | Valideur / preuve | Autorise uniquement |
|---|---|---|---|
| G0 | ACQUIS | JG, mandat INIT-00 et arbitrages initiaux | Audit et rapport hors sources |
| G1 | ACCEPTE pour DOC | JG, message cité, base et rapport hashés ci-dessus ; conditions D-011 | INIT-01 local sur 16 fichiers, sans effets externes |
| G1b | ACCEPTE_LOCAL | JG, message « continue » après remise INIT-01 ; empreintes du patch reçu dans G1B_RECEIPT ; aucune livraison Git | Réception fondations et WEB-DESIGN PLAN / UX ; aucune fusion, action distante ou approbation métier |
| G2 | NON_FRANCHI — part JG reçue, métier EN_ATTENTE | JG : « continue », puis « Accords métier encore en attente » ; Anne-Cécile offres/textes et Amélie/DA/habilité droits/design à recevoir sur les versions | Aucun build tant que les validations nécessaires ne sont pas réunies ; aucun déploiement |
| G3 | EN_ATTENTE | JG + équipe : SHA/hash et preuves de recette | Soumission à publication, pas l'effet externe |
| G4 | EN_ATTENTE | JG + habilité RODEOH/publication : URL, plan/conditions, exposition, droits, artefact et rollback | Publier seulement l'artefact approuvé de recette |
| G5 | EN_ATTENTE, hors R0 | Habilités RODEOH + JG : hébergement/offres, notice, comptes, endpoint synthétique testé, coûts et réversibilité | Production selon ordre accepté |
| G-WP | EN_ATTENTE, hors sprint | Double accord JG + habilité RODEOH, sauvegarde/restauration, fenêtre, responsabilités et impact SEO | Seulement intervention WP spécifiée |

Une décision de gate consigne état, date/heure réelle ou inconnue, valideur, périmètre, SHA/artefact, conditions/exceptions et preuve. Toute variation de SHA, contenus/actifs ou configuration de build réouvre la validation affectée. Aucune approbation d'équipe n'est inférée d'un accord technique JG.

## Livraison et retour arrière

Avant publication : figer source SHA + configuration de build + hash d'artefact + allowlist actifs + URL et mécanisme de rollback. Les originaux et le dépôt directeur restent privés. L'artefact exporté, pas l'arbre source, est la seule matière publiable après G4.

Première release : aucun artefact antérieur n'existe ; prévoir une dépublication autorisée. Releases suivantes : retour à un artefact approuvé conservé, puis contrôle HTTP/visuel/noindex/absence de collecte. Ne pas reconstruire silencieusement un artefact différent après G3. Une dépublication ne récupère pas les copies déjà publiques.

Pour INIT-01 local non commité : conserver le diff, retirer uniquement les changements du lot après accord ; jamais reset, stash ou clean. Après livraison autorisée : revert ciblé validé, sans réécriture d'historique.

## Validation INIT-01

État lors de la remise INIT-01 : **contrôles documentaires PASS ; G1b alors EN_ATTENTE**, reçu ensuite ci-dessous. Vérifications effectuées le 25/11/2026, contrôle des sources à 15:09:42 CET ; résultats sur le patch local non commité, base `1cc2eed941283204ad3f9db97d051cca1d3c8317`. Les deux seules corrections de revue ont précisé une traduction et le périmètre de livraison ; elles n'élargissent pas le lot.

| Contrôle exécuté | Résultat |
|---|---|
| `git diff --check`, revue du diff des neuf fichiers suivis et lecture des nouveaux documents | PASS ; aucun problème de whitespace signalé, aucun marqueur de conflit |
| `git diff --name-only` + `git ls-files --others --exclude-standard`, comparaison à ACTIVE_LOT | PASS : 9 fichiers modifiés + 7 créés = 16, aucun manquant/hors allowlist |
| Parse CSV (`Import-Csv -Delimiter ';'` et analyse Python en mémoire) | PASS : 126 lignes et IDs uniques, dépendances existantes, aucun cycle |
| Comparaison champ à champ avec le CSV de lancement | PASS : seuls GOV-00.statut, WEB-09.dependances_ids, AUT-02.critere_acceptation diffèrent |
| Liens Markdown locaux et ancres, résolus contre les fichiers suivis/nouveaux | PASS : 77 liens, aucune cible/ ancre manquante |
| Comparaison avec `git show HEAD:DECISIONS.md` | PASS : D-001 à D-010 et P-001 à P-007 (17 blocs) identiques |
| Comparaison plan média et gabarits historiques | PASS : corps du plan depuis « Objectif » identique ; templates antérieurs intégralement préservés avant l'extension |
| SHA-256 des fichiers suivis hors allowlist | PASS : 30/30 inchangés, dont ADR-001 et scripts PROOF ; aucun runtime, schéma, dépendance ou workflow modifié |
| SHA-256 des sources de lancement et du rapport INIT-00 | PASS : 17/17 fichiers de lancement inchangés ; empreinte du rapport inchangée |
| Scan ciblé du patch/documents nouveaux et revue de confidentialité | Aucun motif courant de token/clé privée détecté ; aucun `.env`, média ou donnée client ajouté. Ce contrôle n'est pas un audit exhaustif des secrets historiques |
| État Git | Branche `codex/init-01`, HEAD et ref main inchangés ; aucun commit/staging/push/PR/merge effectué |

Les validations structurelles Python ont été exécutées en mémoire via `python -`, sans créer de script ou de fichier de test dans le dépôt. Les éléments hors allowlist n'ont été lus que pour leurs empreintes ou les comparaisons documentaires autorisées ; aucun contenu privé ignoré ouvert.

**NON_EXECUTES, non requis pour DOC :** build, lint/types applicatifs, tests applicatifs, CI, pipelines PDF, DB/migration et tout déploiement. Aucun changement de comportement applicatif, de schéma ou de service.

Lors de cette remise, G1b/G2/G3/G4/G5 restaient en attente ; les contrôles ne valaient pas réception humaine. G1b est maintenant reçu selon la trace suivante ; G2/G3/G4/G5 restent en attente. Aucun commit n'existe pour le patch. Message de commit suggéré si demandé ultérieurement : `docs: consolidate RODEOH foundations and corporate R0 gates`.

## Réception G1b et WEB-DESIGN-01

Le 25/11/2026, JG répond **« continue »** à la remise INIT-01 explicitement arrêtée à G1b. Cette instruction réceptionne le patch local et active la préparation WEB-DESIGN annoncée. L'heure du message n'est pas consignée ; repère de session relevé à 16:47:32 CET. Aucun accord d'Anne-Cécile, Amélie/DA ou autre habilité n'est inféré.

Préflight : HEAD et branche inchangés, les seize chemins INIT-01 présents, `git diff --check` en succès ; aucune dérive de périmètre observée. [G1B_RECEIPT](../../../rodeoh/sortie_WEB-DESIGN-01/G1B_RECEIPT.json) conserve les seize empreintes reçues et les 46 fichiers de référence avant mise à jour des statuts. Le distant n'a pas été relu : ce lot ne livre rien sur GitHub. La branche existante est conservée pour ne pas déplacer la consolidation non commitée ; le design est hors dépôt.

Sortie [WEB-DESIGN-01 v1.0](../../../rodeoh/sortie_WEB-DESIGN-01/WEB-DESIGN-01_RESULT.md) : brief et copy de dix routes, six requêtes de recherche et benchmark, registre offres/preuves/droits, maquettes accueil desktop/mobile et contact, douze propositions sociales sur quatre semaines, contrat build conditionnel. Les images sont des dessins statiques, pas une preuve de runtime responsive. Aucune offre/photographie client non approuvée publiée ; aucun actif tiers importé.

Seuls les neuf fichiers de suivi listés dans ACTIVE_LOT sont actualisés dans ce dépôt. CSV, doctrine historique, scripts et sources de lancement conservés. Les contrôles et empreintes du [manifeste de sortie](../../../rodeoh/sortie_WEB-DESIGN-01/MANIFEST.json) séparent preuves documentaires et tests applicatifs NON_EXECUTES. G2 reste EN_ATTENTE des approbations sur versions, offres et droits ; une réduction de routes est proposée, non décidée.

Le repère H0 reste 14:05:52 CET ; le design ne remet pas le compteur à zéro. À 16:58:35 CET, il restait environ 42 h 46 jusqu'au vendredi 27/11 à 11:45. La cible reste conditionnelle aux validations et à la voie Pages ; aucune livraison publique garantie.

## Réception partielle G2 — confirmation des accords manquants

Le 25/11/2026, après remise WEB-DESIGN-01 v1.0, JG demande **« continue »**. À la question précisant que cette instruction vaut sa part d'accord mais ne remplace pas les validations des offres/textes et droits/design, il répond **« Accords métier encore en attente »**. L'heure exacte des messages n'est pas consignée ; contrôle d'intégrité effectué à **17:12:54 CET**. G2 reste **NON_FRANCHI** ; aucun ordre de build n'est activé.

Version concernée : rapport `WEB-DESIGN-01_RESULT.md`, SHA-256 `03BFC7BB9CC7AAB7F106B9448FFCAF3135875A0D0F7512A6C28479B168910093` ; manifeste SHA-256 `F1A92A063692980B8A6F5135CEF403A64CFCC507425AC24474BB4F1D22571B07`. Les dix fichiers de sortie référencés, les neuf documents de suivi et les dix-sept sources de lancement correspondaient à leurs empreintes au préflight. Le pack v1.0 reste inchangé ; les empreintes de gouvernance de son manifeste décrivent l'état de sa remise, antérieur aux deux mises à jour de statut de cette reprise.

| Réception | État exact | Pièces déjà prêtes / retour attendu |
|---|---|---|
| JG, dossier présenté et poursuite de préparation | RECU | Instruction « continue » ; ne pas redemander cette part d'accord |
| Anne-Cécile, offres et textes | EN_ATTENTE confirmé par JG | `01_BRIEF_ET_CONTENUS.md`, P-01 à P-06 et registre O-01/O-02/O-03 : approuver, corriger ou exclure explicitement chaque offre |
| Amélie/DA ou titulaire habilité, design et droits | EN_ATTENTE confirmé par JG | Trois maquettes v1.0 ; palette/typographie ; liste finie des cas/actifs avec version, droit, crédit et approbateur, ou exclusions explicites |
| Périmètre réduit éventuel | NON_DECIDE | Aucun retrait de route/offre déduit du manque de réponse ; option déjà proposée au dossier |
| Identité légale et voie de recette | A_COMPLETER avant exposition publique | L-01 et choix de voie Pages/repli ; G4 reste distinct |

JG peut transmettre les retours des personnes habilitées en les attribuant et en précisant la version et la portée. Aucun message ne leur est envoyé par l'agent. Pas de recherche supplémentaire, d'installation ou d'amorçage d'application pour contourner ce gate. Le chantier reste prêt à reprendre sur les validations manquantes, sans réinitialiser H0.

## Prochaine décision

**Compléter G2 avec les accords métier manquants, la part JG étant reçue.** Les retours doivent préciser les offres/textes, droits/design et éventuelles exclusions sur le pack v1.0. La livraison Git reste à ordonner séparément ; aucun commit/push/PR/merge/build/publication n'a été effectué. En attendant, rester en PLAN / UX.
