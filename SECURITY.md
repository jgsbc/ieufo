# Sécurité et publication — RODEOH / IEUFO

## Portée et état

Cette politique complète [AGENTS](AGENTS.md) et les [instructions sécurité](.github/instructions/security.instructions.md). Le dépôt directeur reste privé. INIT-01 est documentaire ; aucun système de sécurité déployé ou certification n'est revendiqué.

La publication ne relève ni d'un accès admin ni d'une CI verte. Les [gates](docs/06-operations/RODEOH_R0.md) séparent préparation, recette, publication et production. Le point de contact habilité pour les incidents est **À_CONFIRMER par JG/RODEOH** ; aucun email ou canal de signalement fictif n'est créé.

## Frontières des données

- Jamais de secrets, tokens, clés, credentials ou contenu de `.env` dans le code, les rapports ou les artefacts.
- Originaux, sources PDF/Adobe, exports bruts, contacts annonceurs, prix internes, contrats et notes restent privés. Aucun corpus personnel JGOS/Heritage ni donnée client d'un autre projet transféré.
- Droit de lire ≠ droit de reproduire/publier. Un dossier nommé BAT validé ne prouve pas l'autorisation web d'un fichier.
- Un actif public exige source, version/empreinte, crédit, usage/canal autorisé et approbateur. Les polices propriétaires sont exclues sans licence web démontrée.
- Dérivés web minimisés uniquement ; originaux préservés. Aucun PDF lourd dans Git.
- Pas d'accès aux données métier privées depuis le build ou le runtime corporate ; pas de synchronisation ou d'envoi massif à une IA.

## Recette corporate

Démo explicitement simulée, valeurs fictives, aucun POST/transport réel, stockage de lead, mailto réel, tracker, pixel ou embed tiers non autorisé. Chaque HTML, dont 404, porte noindex ; cela ne rend pas le site privé. L'hébergeur peut conserver des journaux techniques : ne pas promettre « aucune donnée traitée » au seul motif que la démo ne collecte pas de leads.

Les offres et références sont vérifiées avec l'équipe, jamais inventées. Aucun rôle d'associé/dirigeant attribué à JG sans officialisation. La production exige G5, une notice et un responsable habilité, un endpoint testé avec données synthétiques et les contrôles de réception réels.

## Revue de livraison

Pour INIT-01 : contrôler la liste exacte des fichiers, les nouveaux fichiers et le diff, les liens, les décisions préservées et l'absence de donnée sensible. Aucun scan des `.env` ni lancement des pipelines locaux.

Pour WEB-BUILD : vérifier dépendances/versions et artefact exporté, droits des actifs, absence de secrets/données privées/source maps sensibles/fontes non autorisées, chemins/basePath, noindex et absence de collecte réseau. Tracer SHA source, configuration et hash d'artefact ; toute modification affecte la recette à revalider.

La future CI doit limiter ses permissions et épingler les actions utilisées ; aucun workflow n'est installé par INIT-01. Les protections GitHub non disponibles ne sont pas simulées : revue manuelle explicite et risque résiduel documenté.

## Incident et arrêt

En cas de fuite soupçonnée, arrêter la diffusion et alerter JG dans le canal autorisé sans recopier la donnée. La révocation d'un secret, le retrait d'un site ou toute modification de service exigent l'autorité adaptée ; préparer une action précise et son impact. Ne pas détruire de preuves ou réécrire l'historique. Une dépublication n'efface pas les copies déjà publiques.

WordPress reste intact : G-WP exige accord explicite JG et habilité RODEOH, sauvegarde/restauration et impact SEO avant toute intervention.
