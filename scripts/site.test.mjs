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
  for (const path of paths) assert.ok(incoming.has(path), 'No crawlable inbound link: ' + path);
});

test('legacy routes, static route hydration, history, catalog filters and garment tools still work', () => {
  for (const path of paths) {
    const html = readFileSync('dist/' + (path === '/' ? 'index.html' : path.slice(1)), 'utf8');
    const { document } = render(path, html);
    assert.equal(document.querySelector('link[rel="canonical"]').href, origin + path);
  }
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
  garment.run('toggle(0); choose(0); photo(1)');
  assert.ok(garment.run('saved.includes(0) && pair.includes(0)'));
  assert.equal(garment.document.querySelector('.hero').hidden, true);
  assert.match(garment.document.querySelector('main #tools').textContent, /Saved/);
  garment.run('openCoat(1); photo(1); toggle(1); dlg.close(); photo(0)');
  assert.ok(garment.document.querySelector('main #gallery img'));
  garment.run('go(0)');
  assert.ok(garment.document.querySelector('#results'));
  const legacy = render('/#test');
  assert.equal(legacy.run('page'), 7);
});
