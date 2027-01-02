import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { parseHTML } from 'linkedom';

export const origin = 'https://militarywool.com';
export function render(path = '/', html = readFileSync('templates/index.html', 'utf8')) {
  const { document } = parseHTML(html);
  const location = new URL(path, origin);
  const listeners = {};
  const dialog = document.querySelector('dialog');
  dialog.close = () => { dialog.open = false; };
  dialog.showModal = () => { dialog.open = true; };
  Object.defineProperty(document, 'currentScript', { value: { src: origin + '/js/app.js' } });
  const context = vm.createContext({ document, location, URL, console,
    localStorage: { getItem: () => null, setItem() {} },
    history: { pushState: (_, __, url) => { location.href = new URL(url, location).href; },
      replaceState: (_, __, url) => { location.href = new URL(url, location).href; } },
    window: { scrollTo() {}, addEventListener: (name, fn) => { listeners[name] = fn; } }
  });
  for (const file of ['catalog', 'identification', 'sales', 'app']) {
    vm.runInContext(readFileSync('js/' + file + '.js', 'utf8'), context, { filename: file + '.js' });
  }
  return { document, location, listeners, run: code => vm.runInContext(code, context) };
}
export function publicPaths() {
  const { run } = render();
  const sections = run('routes.filter(Boolean)');
  const paths = new Set(['/']);
  for (const country of run('Object.keys(countries)')) {
    for (const section of sections) paths.add(run(`pageHref(${JSON.stringify(country)}, ${JSON.stringify(section)})`));
  }
  for (const id of run('Object.keys(coats)')) paths.add('/pages/garment-' + id + '.html');
  return [...paths];
}
