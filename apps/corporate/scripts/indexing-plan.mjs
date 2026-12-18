import { pathToFileURL } from 'node:url';
import { pages, services } from '../src/content/site.ts';

export function draftIndexing({ origin, prefix = '', training }) {
  const site = new URL(origin);
  if (site.protocol !== 'https:' || site.username || site.password || site.pathname !== '/' || site.search || site.hash) {
    throw new Error('Une origine HTTPS de production est nécessaire pour le plan.');
  }
  if (prefix && !/^\/[a-z\d-]+(?:\/[a-z\d-]+)*$/i.test(prefix)) throw new Error('Préfixe de production invalide.');
  if (training !== 'allow' && training !== 'block') throw new Error('Indiquer la décision entraînement : allow ou block.');

  const catalogue = [pages.home.path, ...Object.values(services).map(service => service.slug),
    pages.magazines.path, pages.work.path, pages.about.path, pages.contact.path];
  const canonicals = catalogue.map(path => new URL(prefix + path, site).href);
  const sitemapUrl = new URL(prefix + '/sitemap.xml', site).href;
  const sitemap = ['<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...canonicals.map(url => '  <url><loc>' + url + '</loc></url>'), '</urlset>'].join('\n');
  const search = ['Googlebot', 'Googlebot-Image', 'Bingbot', 'OAI-SearchBot', 'Claude-SearchBot', 'PerplexityBot'];
  const trainingAgents = ['GPTBot', 'ClaudeBot', 'Google-Extended'];
  const rule = agent => 'User-agent: ' + agent + '\n' +
    (prefix ? 'Disallow: /\nAllow: ' + prefix + '/' : 'Allow: /');
  const robots = [
    rule('*'),
    ...search.map(rule),
    ...trainingAgents.map(agent => training === 'block' ? 'User-agent: ' + agent + '\nDisallow: /' : rule(agent)),
    'Sitemap: ' + sitemapUrl,
  ].join('\n\n');
  return { canonicals, sitemapUrl, sitemap, robots };
}

// This command describes a possible G5 configuration. It never writes to out/.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [origin, training, prefix] = process.argv.slice(2);
  console.log(JSON.stringify(draftIndexing({ origin, training, prefix }), null, 2));
}
