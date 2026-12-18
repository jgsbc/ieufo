import assert from 'node:assert/strict';
import test from 'node:test';
import { draftIndexing } from '../scripts/indexing-plan.mjs';

test('plan G5 hors export : canoniques et sitemap, recherche séparée de l’entraînement', () => {
  const plan = draftIndexing({ origin: 'https://rodeoh.example/', prefix: '/vitrine', training: 'block' });
  assert.equal(new Set(plan.canonicals).size, 8);
  assert.ok(plan.canonicals.every(url => url.startsWith('https://rodeoh.example/vitrine/')));
  assert.ok(plan.canonicals.every(url => plan.sitemap.includes('<loc>' + url + '</loc>')));
  assert.doesNotMatch(plan.sitemap, /mentions-legales|confidentialite|404/);
  assert.match(plan.robots, /User-agent: OAI-SearchBot\nDisallow: \/\nAllow: \/vitrine\//);
  assert.match(plan.robots, /User-agent: GPTBot\nDisallow: \/\n\nUser-agent: ClaudeBot/);
  const allowed = draftIndexing({ origin: 'https://rodeoh.example/', training: 'allow' });
  assert.match(allowed.robots, /User-agent: GPTBot\nAllow: \//);
  assert.throws(() => draftIndexing({ origin: 'https://rodeoh.example/' }), /entraînement/);
  assert.throws(() => draftIndexing({ origin: 'http://127.0.0.1:4173', training: 'block' }), /HTTPS/);
});
