# RODEOH Éditions · WEB-BUILD-01

Vitrine exportée statiquement avec Next.js App Router, React, TypeScript et npm. Candidate locale v0.4.2, réservée à la revue G3. La signature officielle RODEOH Éditions est intégrée. Le favicon reste provisoire. Les fontes sont celles du système.

## Ouvrir la version locale

Depuis `apps/corporate`, avec Node 24.14.0 :

```powershell
npm.cmd ci --no-audit --no-fund
$env:NEXT_TELEMETRY_DISABLED = '1'
$env:RODEOH_SITE_ORIGIN = 'http://127.0.0.1:4191'
$env:RODEOH_PREVIEW_PORT = '4191'
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run build
npm.cmd test
npm.cmd run check:export
npm.cmd run preview
```

Ouvrir [http://127.0.0.1:4191/](http://127.0.0.1:4191/). L’export se trouve dans `out/`. Les versions v0.4.1, v0.4.0, v0.3.1, v0.3.0, v0.2.0 et v0.1.0 restent servies depuis leurs archives sur les ports 4192, 4186, 4184, 4182, 4180 et 4173. Le serveur de recette écoute uniquement sur la boucle locale et restitue le statut HTTP 404. Le simulateur fonctionne avec des valeurs verrouillées et sans transport. Le HTML éditorial, la navigation et les liens vers le média restent utilisables sans JavaScript.

## Recette sous préfixe

```powershell
$env:NEXT_PUBLIC_BASE_PATH = '/rodeoh-recette'
$env:RODEOH_SITE_ORIGIN = 'http://127.0.0.1:4189'
$env:RODEOH_PREVIEW_PORT = '4189'
npm.cmd run build
npm.cmd test
npm.cmd run preview
```

Ouvrir [http://127.0.0.1:4189/rodeoh-recette/](http://127.0.0.1:4189/rodeoh-recette/). Un nouveau build remplace `out/`. Retirer `NEXT_PUBLIC_BASE_PATH` et rétablir l’origine et le port 4191 avant de recréer l’export racine.

## Périmètre de publication

La recette produit des balises noindex, des canoniques/OG sur son origine de test, des données structurées sans prix et un robots.txt fermé. Aucun sitemap de production n’est embarqué. Les visuels du site sont des dérivés WebP des photographies et documents éditoriaux approuvés. Les légendes et le registre de recette donnent leur provenance. Les sources maîtres, KIT, BAT, fontes, comptes et données privées restent hors export.

Avant une future exposition autorisée, la destination réelle, les mentions et l’accès de recette doivent être reçus. Le contrôle `node scripts/indexing-plan.mjs https://rodeoh.example/ block` simule le sitemap et le robots de production avec un domaine réservé d’exemple. Il n’écrit aucun fichier. En G5, confirmer le domaine, la politique d’entraînement, la découverte par les moteurs et la mesure. Toute modification d’origine, de config ou de contenu demande une nouvelle recette.
