import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { parseHTML, DOMParser } from 'linkedom';
import { render, publicPaths, origin } from './render.mjs';

const paths = publicPaths();
test('sitemap contains every public route and garment, exactly once', () => {
  const xml = readFileSync('dist/sitemap.xml', 'utf8');
  const doc = new DOMParser().parseFromString(xml, 'text/xml');
  assert.equal(doc.documentElement.tagName, 'urlset');
  assert.equal(doc.documentElement.getAttribute('xmlns'), 'http://www.sitemaps.org/schemas/sitemap/0.9');
  const urls = [...doc.querySelectorAll('loc')].map(node => node.textContent);
  assert.deepEqual(urls, paths.map(path => origin + path));
  assert.equal(new Set(urls).size, urls.length);
  assert.ok(urls.every(url => !url.includes('#') && !url.includes('?')));
  const { run } = render();
  assert.equal(paths.filter(path => path.includes('garment-')).length, run('records.length'));
  assert.deepEqual(readdirSync('dist/pages').sort(), paths.filter(path => path !== '/').map(path => path.split('/').pop()).sort());
  assert.match(readFileSync('dist/robots.txt', 'utf8'), /User-agent: \*\nAllow: \/\n\nSitemap: https:\/\/militarywool.com\/sitemap.xml/);
});

test('every deployed page has rendered content, canonical metadata, and working local links/assets', () => {
  const incoming = new Set(['/']);
  for (const path of paths) {
    const html = readFileSync('dist/' + (path === '/' ? 'index.html' : path.slice(1)), 'utf8');
    const { document } = parseHTML(html);
    assert.equal(document.querySelector('link[rel="canonical"]').getAttribute('href'), origin + path);
    assert.ok(document.querySelector('main').textContent.trim().length > 20, path);
    assert.ok(document.title.includes('Military Wool'));
    assert.ok(document.querySelector('meta[name="description"]').content.length > 20);
    assert.doesNotMatch(html, /noindex|nofollow/i);
    const base = new URL(document.querySelector('base').getAttribute('href'), origin + path);
    for (const node of document.querySelectorAll('a[href], img[src], script[src], link[href]')) {
      const raw = node.getAttribute('href') || node.getAttribute('src');
      const url = new URL(raw, base);
      if (url.origin !== origin) continue;
      const file = url.pathname === '/' ? 'index.html' : decodeURIComponent(url.pathname.slice(1));
      assert.ok(existsSync('dist/' + file), `${path}: missing ${raw}`);
      if (node.tagName === 'A') incoming.add(url.pathname);
    }
    const id = /garment-(\d+)/.exec(path)?.[1];
    if (id) {
      assert.ok(document.querySelector('#gallery img'), path);
      assert.ok(document.querySelector('#coat-title').textContent.length > 0, path);
      assert.match(document.querySelector('main').textContent, /What to look for/);
    }
  }
  // These timeline routes and the two retired catalog entries remain available by direct URL.
  const directRoutes = /^\/pages\/(?:(?:all|us|uk|de)-timeline|garment-(?:10|15))\.html$/;
  for (const path of paths) {
    if (!directRoutes.test(path)) assert.ok(incoming.has(path), 'No crawlable inbound link: ' + path);
  }
});

test('legacy routes, static route hydration, history, catalog filters and garment tools still work', () => {
  for (const path of paths) {
    const html = readFileSync('dist/' + (path === '/' ? 'index.html' : path.slice(1)), 'utf8');
    const { document } = render(path, html);
    assert.equal(document.querySelector('link[rel="canonical"]').href, origin + path);
  }
  for (const path of ['/', '/index.html']) {
    const home = render(path);
    assert.equal(home.run('country'), 'us');
    assert.equal(home.document.querySelector('#main h2').textContent, 'U.S. Wool Outerwear');
  }
  const allCountries = render('/pages/all-catalog.html');
  assert.equal(allCountries.run('country'), 'all');
  allCountries.run(allCountries.document.querySelector('.brand').getAttribute('onclick'));
  assert.equal(allCountries.location.pathname, '/pages/us-catalog.html');
  const app = render('/#uk/catalog');
  assert.equal(app.run('country'), 'uk');
  app.run('go(1)');
  assert.equal(app.location.pathname, '/pages/uk-guide.html');
  app.location.href = origin + '/pages/fr-timeline.html';
  app.listeners.popstate();
  assert.equal(app.run('country'), 'fr');
  assert.equal(app.run('page'), 6);
  app.run("setCountry('all'); go(0); F.q='zzzz-no-match'; results()");
  assert.match(app.document.querySelector('#count').textContent, /^0 /);
  const garment = render('/pages/garment-0.html');
  assert.equal(garment.document.querySelector('.garment-back a').getAttribute('href'), '/pages/us-catalog.html');
  assert.equal(garment.document.querySelector('.brand-logo').getAttribute('src'), 'images/militarywool-logo.svg');
  garment.run('photo(1)');
  assert.equal(garment.document.querySelector('.hero').hidden, true);
  assert.equal(garment.document.querySelector('main #tools'), null);
  garment.run('openCoat(1); photo(1); dlg.close(); photo(0)');
  assert.ok(garment.document.querySelector('main #gallery img'));
  garment.run('go(0)');
  assert.ok(garment.document.querySelector('#results'));
  assert.equal(garment.document.querySelector('.brand-logo').getAttribute('src'), 'images/homepage-design/brand-mark.svg');
  const legacy = render('/#test');
  assert.equal(legacy.run('page'), 7);
});

test('homepage uses the linked Figma shell and its compact filters', () => {
  const app = render('/pages/us-catalog.html');
  assert.ok(app.document.body.classList.contains('homepage-mode'));
  const navigation = [...app.document.querySelectorAll('#section-nav a')];
  assert.deepEqual(navigation.map(link => link.textContent), ['Catalog', 'ID guide', 'Fit reference', 'About']);
  assert.equal(navigation.at(-1).getAttribute('href'), '/pages/about.html');
  assert.equal(app.document.querySelectorAll('.filters select').length, 4);
  assert.equal(app.document.querySelector('[aria-label="All countries"] option[selected]').textContent, 'United States');
  assert.equal(app.document.querySelector('.search, #more'), null);
  assert.equal(app.document.querySelectorAll('.homepage-title-art img, .homepage-soldier').length, 4);
  assert.match(readFileSync('css/styles.css', 'utf8'), /body\.homepage-mode #country-nav\s*{[^}]*flex-wrap:\s*wrap[^}]*overflow:\s*visible/s);
  assert.match(readFileSync('css/styles.css', 'utf8'), /@media\(max-width:640px\)[\s\S]*body\.homepage-mode #country-nav\s*{[^}]*overflow-x:\s*auto/s);
  assert.match(app.document.querySelector('.brand-logo').getAttribute('src'), /homepage-design\/brand-mark\.svg/);
  assert.doesNotMatch(app.document.querySelector('footer').textContent, /Sources & price notes/);
  assert.match(app.document.querySelector('footer').textContent, /International collection/);
});

test('Figma catalog previews link to their coats without card controls, on the catalog only', () => {
  const app = render('/pages/all-catalog.html');
  const cards = [...app.document.querySelectorAll('.design-card')];
  assert.equal(cards.length, 17);
  for (const [id, image] of [
    [0, 'roll-collar'], [1, 'navy-ten-button'], [2, 'marine-forest-green'],
    [3, 'air-force-blue-greatcoat'], [5, 'navy-officers-reefer'],
    [6, 'army-ag44'], [7, 'army-short-doeskin'], [8, 'navy-eight-button'],
    [9, 'navy-bridge-coat'], [16, 'marine-officers-overcoat'],
    [17, 'army-officers-greatcoat'], [18, 'army-waac-wac'], [19, 'navy-waves-overcoat'], [20, 'army-mackinaw'],
    [23, 'army-field-overcoat'], [102, 'raf'], [120, 'heer-m36']
  ]) {
    const card = cards.find(node => node.querySelector('a').getAttribute('href') === `/pages/garment-${id}.html`);
    assert.ok(card, `catalog card for ${id}`);
    assert.match(card.querySelector('img').getAttribute('src'), new RegExp(image));
    assert.equal(card.querySelector('button'), null);
  }
  assert.ok(app.document.querySelector('.card'));
  for (const link of app.document.querySelectorAll('#results .grid a')) {
    assert.match(link.getAttribute('href'), /^\/pages\/garment-\d+\.html$/);
    assert.equal(link.getAttribute('onclick'), null);
  }
  assert.equal(app.document.querySelector('.card button, #comp, .tray'), null);
  const garment = render('/pages/garment-0.html');
  assert.equal(garment.document.body.classList.contains('homepage-mode'), false);
  assert.equal(garment.document.querySelectorAll('.design-card').length, 0);
});
