import assert from 'node:assert/strict';
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('../out/', import.meta.url));
const routes = {
  '/': 'Magazines',
  '/edition-sur-mesure/': 'Création de magazines sur mesure',
  '/magazines/': 'Nos magazines de territoire',
  '/medias-et-visibilite/': 'Publicité locale et publireportage',
  '/communication/': 'Création de contenus pour les commerces',
  '/realisations/': 'Des magazines, des regards',
  '/la-maison/': 'La maison RODEOH',
  '/contact/': 'Parlons de votre projet',
  '/mentions-legales/': 'Mentions légales',
  '/confidentialite/': 'Confidentialité',
  '/404.html': 'Cette page manque à l’appel',
};
const assets = [
  'encart-tisseront-320.webp', 'encart-tisseront-560.webp',
  'encart-brune-320.webp', 'encart-brune-560.webp',
  'double-page-40-560.webp', 'double-page-40-1040.webp',
  'geste-308.webp', 'geste-413.webp', 'contrechamp-420.webp', 'contrechamp-855.webp',
  'couverture-360.webp', 'couverture-720.webp', 'folios-640.webp', 'folios-1280.webp', 'folios-1760.webp',
  'fresque-540.webp', 'fresque-760.webp', 'fresque-900.webp', 'fresque-1440.webp',
  'portrait-540.webp', 'portrait-900.webp', 'portrait-1440.webp', 'partage-1200.webp',
  'territoire-480.webp', 'territoire-1024.webp', 'atelier-480.webp', 'atelier-720.webp', 'atelier-960.webp',
  'table-480.webp', 'table-960.webp', 'habitat-480.webp', 'habitat-1100.webp',
  'partage-edition-1200.webp', 'partage-annonceurs-1200.webp', 'partage-digital-1200.webp',
  'rodeoh-noir-440.webp',
  'revue-joy-480.webp',
  'revue-joy-960.webp',
  'revue-francs-480.webp',
  'revue-francs-960.webp',
  'revue-coteaux-432.webp',
  'revue-coteaux-864.webp',
  'revue-cafe-432.webp',
  'revue-cafe-864.webp',
  'revue-mustaang-480.webp',
  'revue-mustaang-960.webp',
  'revue-aude-432.webp',
  'revue-aude-864.webp',
  'revue-pierre-432.webp',
  'revue-pierre-864.webp',
  'numero-ouest-220.webp',
  'numero-ouest-400.webp',
  'numero-beaujolais-220.webp',
  'numero-beaujolais-400.webp',
  'numero-rhone-220.webp',
  'numero-rhone-400.webp',
  'numero-saone-220.webp',
  'numero-saone-400.webp',
];
const projects = {
  '/edition-sur-mesure/': 'edition',
  '/medias-et-visibilite/': 'annonceurs',
  '/communication/': 'digital',
};
const identify = ['Il était une fois dans l’Ouest', 'Il était une fois en Beaujolais', 'Val de Saône'];
const price = /[€]|\b(?:180|320|560|800|900|1[\s\u00a0\u202f]?[1235]00)\s*(?:HT|TTC|euros?)\b|(?:kit|tarif)[^"<>]{0,20}\.pdf/i;
const attr = (tag, name) => tag.match(new RegExp(`(?:^|\\s)${name}="([^"]*)"`, 'i'))?.[1];

async function isFile(target) {
  return (await stat(target).catch(() => undefined))?.isFile() ?? false;
}

export async function inspectExport() {
  const prefix = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
  const origin = process.env.RODEOH_SITE_ORIGIN ?? 'http://127.0.0.1:4173';
  const titles = new Set();
  const descriptions = new Set();
  const robots = await readFile(path.join(root, 'robots.txt'), 'utf8');
  assert.match(robots, /Disallow: \/\s*$/);
  assert.equal(await isFile(path.join(root, 'sitemap.xml')), false, 'Sitemap local inattendu');
  const files = await readdir(root, { recursive: true, withFileTypes: true });
  for (const file of files) {
    assert(!/\.(pdf|jpg|jpeg|png|tiff?|ttc|otf|woff2?|ttf|map|zip)$/i.test(file.name), file.name);
    if (file.isFile() && file.name.endsWith('.html')) {
      const html = await readFile(path.join(file.parentPath, file.name), 'utf8');
      assert.match(html, /<meta name="robots" content="noindex, nofollow"/, file.parentPath);
    }
  }
  assert.deepEqual((await readdir(path.join(root, 'magazine'))).sort(), [...assets].sort());

  for (const [route, heading] of Object.entries(routes)) {
    const missing = route === '/404.html';
    const filename = path.join(root, route.slice(1), ...(missing ? [] : ['index.html']));
    const doc = await readFile(filename, 'utf8');
    assert.match(doc, /<html lang="fr"/);
    const h1 = [...doc.matchAll(/<h1\b[^>]*>(.*?)<\/h1>/gs)];
    assert.equal(h1.length, 1, route);
    assert.ok(h1[0][1].includes(heading), route);
    const title = doc.match(/<title>([^<]+)<\/title>/)?.[1];
    const tags = [...doc.matchAll(/<meta\b[^>]*>/g)].map(match => match[0]);
    const content = (name, value) => attr(tags.find(tag => attr(tag, name) === value) ?? '', 'content');
    const description = content('name', 'description');
    assert.ok(title && description && !titles.has(title) && !descriptions.has(description), route + ' : métadonnées uniques');
    titles.add(title);
    descriptions.add(description);
    const canonical = [...doc.matchAll(/<link\b[^>]*>/g)].map(match => match[0]).find(tag => attr(tag, 'rel') === 'canonical');
    assert.equal(canonical && attr(canonical, 'href'), missing ? undefined : origin + prefix + route);
    if (!missing) {
      assert.equal(content('property', 'og:url'), origin + prefix + route);
      const suffix = projects[route] ? '-' + projects[route] : '';
      assert.equal(content('property', 'og:image'), origin + prefix + '/magazine/partage' + suffix + '-1200.webp');
    }
    const graph = [...doc.matchAll(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].map(match => JSON.parse(match[1]));
    assert.equal(graph.filter(item => item['@type'] === 'Organization').length, 1, route);
    if (route !== '/' && !missing) assert.ok(graph.some(item => item['@type'] === 'BreadcrumbList'), route);
    if (projects[route]) {
      assert.ok(graph.some(item => item['@type'] === 'Service'), route);
      assert.match(doc, /Préparer votre projet/, route);
      const links = [...doc.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '').matchAll(/<a\b[^>]*>/g)];
      assert.ok(links.filter(([tag]) => attr(tag, 'href') === prefix + '/contact/?projet=' + projects[route]
        && (attr(tag, 'class') ?? '').split(' ').includes('button')).length >= 2, route + ' : CTA d’ouverture et de fin');
    }
    if (route === '/magazines/') for (const name of identify) assert.ok(doc.includes(name), name);

    const extract = doc.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
    assert.doesNotMatch(extract + JSON.stringify(graph), price, route);
    assert.doesNotMatch(extract.replaceAll('exemple@atelier.invalid', ''), /[\w.+-]+@[\w.-]+\.[a-z]{2,}/i, route);
    assert.match(extract, /<main id="contenu"/, route);
    const images = [...extract.matchAll(/<img\b[^>]*>/g)].map(match => match[0]);
    for (const image of images) {
      for (const property of ['alt', 'width', 'height', 'srcSet', 'sizes']) assert.ok(attr(image, property), route + ' ' + property);
    }
    if (route === '/') assert.equal(images.filter(img => attr(img, 'fetchPriority') === 'high').length, 1);
    const links = [...extract.matchAll(/<(?:a|img|link|script)\b[^>]*>/gi)].map(match => match[0]);
    for (const tag of links) {
      const candidates = [attr(tag, 'href'), attr(tag, 'src'), ...((attr(tag, 'srcset') ?? '').split(',').map(p => p.trim().split(' ')[0]))];
      for (const url of candidates.filter(value => value?.startsWith('/'))) {
        assert.ok(url.startsWith(prefix + '/'), route + ' : ' + url);
        const relative = url.slice(prefix.length).split(/[?#]/, 1)[0].slice(1);
        assert.ok(await isFile(path.join(root, relative)) || await isFile(path.join(root, relative, 'index.html')), url);
      }
    }
  }
  return { routes: Object.keys(routes).length, images: assets.length, titles: titles.size, prefix: prefix || '/' };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(await inspectExport());
}
