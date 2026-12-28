import { mkdirSync, writeFileSync, cpSync, rmSync } from 'node:fs';
import { origin, publicPaths, render } from './render.mjs';

// Commit the generated HTML and crawl files so root-directory deployments work too.
const paths = publicPaths();
rmSync('pages', { recursive: true, force: true });
mkdirSync('pages', { recursive: true });
for (const path of paths) {
  const { document } = render(path);
  document.querySelector('base').setAttribute('href', path === '/' ? './' : '../');
  document.querySelector('noscript').innerHTML = '<p class="storage-status">Browse the links below. Enable JavaScript for filters, saved coats, comparisons, and interactive tools.</p>';
  // Hash links inside rendered reference text also get real crawlable destinations.
  for (const a of document.querySelectorAll('a[href^="#"]')) {
    const match = /^#([a-z]+)\/([a-z]+)$/.exec(a.getAttribute('href'));
    if (match) a.setAttribute('href', 'pages/' + (['fit','saved','compare','about'].includes(match[2]) ? match[2] : match[1] + '-' + match[2]) + '.html');
  }
  writeFileSync(path === '/' ? 'index.html' : path.slice(1), document.toString().trimEnd() + '\n');
}
writeFileSync('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  paths.map(path => '  <url><loc>' + origin + path + '</loc></url>').join('\n') + '\n</urlset>\n');
writeFileSync('robots.txt', 'User-agent: *\nAllow: /\n\nSitemap: ' + origin + '/sitemap.xml\n');
// Only publish runtime files, never internal documentation or build dependencies.
rmSync('dist', { recursive: true, force: true });
mkdirSync('dist');
for (const name of ['index.html', 'Quartermaster.html', 'CNAME', 'pages', 'css', 'js', 'images', 'sitemap.xml', 'robots.txt']) {
  cpSync(name, 'dist/' + name, { recursive: true });
}
writeFileSync('dist/.nojekyll', '');
console.log(`Built ${paths.length} indexable pages and sitemap.xml into dist/.`);
