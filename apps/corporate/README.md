# RODEOH Éditions · vitrine statique

Vitrine exportée statiquement avec Next.js App Router, React, TypeScript et npm. La v0.5.1 a été reçue à G3 pour préparer une démonstration publique. La signature officielle RODEOH Éditions est intégrée. Les fontes sont celles du système.

## Ouvrir la version locale

Depuis `apps/corporate`, avec Node 24.14.0 :

```powershell
npm.cmd ci --no-audit --no-fund
$env:NEXT_TELEMETRY_DISABLED = '1'
$env:NEXT_PUBLIC_BASE_PATH = ''
$env:RODEOH_SITE_ORIGIN = 'http://127.0.0.1:4200'
$env:RODEOH_PREVIEW_PORT = '4200'
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run build
npm.cmd test
npm.cmd run check:export
npm.cmd run preview
```

Ouvrir [http://127.0.0.1:4200/](http://127.0.0.1:4200/). L’export se trouve dans `out/`. Le serveur de recette écoute uniquement sur la boucle locale et restitue le statut HTTP 404. Le simulateur fonctionne avec des valeurs verrouillées et sans transport. Le HTML éditorial, la navigation et les liens vers le média restent utilisables sans JavaScript.

## Export pour GitHub Pages

Le dépôt `jgsbc/ieufo` conserve les sources. Le dépôt public `jgsbc/rodeoh-recette` doit contenir seulement l'export approuvé, à l'URL `https://jgsbc.github.io/rodeoh-recette/`.

```powershell
$env:NEXT_PUBLIC_BASE_PATH = '/rodeoh-recette'
$env:RODEOH_SITE_ORIGIN = 'https://jgsbc.github.io'
npm.cmd run build
npm.cmd test
npm.cmd run check:export
```

Un nouveau build remplace `out/`. Les variables d'origine et de préfixe déterminent les liens, les canoniques et les images de partage ; tout changement demande un nouvel export et son contrôle.

## Périmètre de publication

La recette produit des balises noindex, des canoniques/OG sur son origine de build, des données structurées sans prix et un robots.txt fermé. Aucun sitemap de production n’est embarqué. Les visuels du site sont des dérivés WebP des photographies et documents éditoriaux approuvés. Les légendes et le registre de recette donnent leur provenance. Les sources maîtres, KIT, BAT, fontes, comptes et données privées restent hors export.

La page de mentions légales et l'export final pour l'URL Pages doivent être reçus avant leur mise en ligne. Le contrôle `node scripts/indexing-plan.mjs https://rodeoh.example/ block` simule le sitemap et le robots de production avec un domaine réservé d’exemple. Il n’écrit aucun fichier. En G5, confirmer le domaine, la politique d’entraînement, la découverte par les moteurs et la mesure.
