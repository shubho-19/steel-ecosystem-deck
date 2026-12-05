// Build: inlines CSS, JS, font, icons and slide partials into ONE self-contained HTML file.
// Usage:  node build.mjs            -> ./steel-ecosystem-deck.html
// Edit slide content in src/slides/NN-name.html (+ .css / .js), colours in src/theme.css,
// data (stats, matrix, roadmap) in src/data.js.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const src = f => path.join(root, 'src', f);
const read = f => fs.readFileSync(src(f), 'utf8');

const slideDir = src('slides');
const names = [...new Set(fs.readdirSync(slideDir).map(f => f.replace(/\.(html|css|js)$/, '')))].sort();
const part = (n, ext) => (fs.existsSync(path.join(slideDir, n + '.' + ext)) ? fs.readFileSync(path.join(slideDir, n + '.' + ext), 'utf8') : '');

const logo = `<svg viewBox="0 0 34 28" aria-hidden="true"><path d="M4 25V12.5L17 4l13 8.5V25" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="4" cy="25" r="2.4" fill="currentColor"/><circle cx="30" cy="25" r="2.4" fill="currentColor"/><circle cx="17" cy="4" r="2.4" fill="currentColor"/></svg>`;

let slidesHtml = '';
names.forEach((n, i) => {
  let h = part(n, 'html').trim();
  if (!h) return;
  const m = /<section([^>]*)>/.exec(h);
  const chapter = (/data-chapter="([^"]*)"/.exec(m[1]) || [])[1] || '';
  const title = (/data-title="([^"]*)"/.exec(m[1]) || [])[1] || '';
  const brand = i === 0 ? 'Steel MART <small>working name</small>' : 'Steel &amp; PEB Ecosystem';
  const head = `<header class="top"><div class="brand">${logo}<span>${brand}</span></div><div class="chapter">${chapter}</div></header>`;
  h = h.replace(m[0], `<section${m[1]} data-n="${i + 1}" aria-label="Slide ${i + 1}: ${title}">${head}`);
  slidesHtml += h + '\n\n';
});

let css = read('theme.css') + '\n' + read('base.css') + '\n' + names.map(n => part(n, 'css')).join('\n');
const font = f => `data:font/woff2;base64,${fs.readFileSync(src('assets/' + f)).toString('base64')}`;
css = css.replaceAll('__N__', String(slidesHtml.split('<section class="slide ').length - 1));
css = css.replaceAll('__SPACEGROTESK__', font('spacegrotesk-latin-var.woff2'))
  .replaceAll('__INTER__', font('inter-latin-opsz.woff2'))
  .replaceAll('__PLEX400__', font('plexmono-latin-400.woff2'))
  .replaceAll('__PLEX500__', font('plexmono-latin-500.woff2'));

const js = ['deck.js', 'data.js'].map(read).join('\n') + '\n' + names.map(n => part(n, 'js')).join('\n') + '\nDeck.start();\n';

// Lucide icon sprite: every <use href="#i-name"> found in the markup
const scan = slidesHtml + read('index.html') + js;
const iconFiles = fs.readdirSync(src('icons')).filter(f => f.endsWith('.svg')).map(f => f.replace(/\.svg$/, ''));
const icons = new Set([...scan.matchAll(/#i-([a-z0-9-]+)/g)].map(m => m[1]));
for (const n of iconFiles) if (scan.includes(`'${n}'`) || scan.includes(`"${n}"`)) icons.add(n);
let sprite = '';
for (const name of [...icons].sort()) {
  const f = src(`icons/${name}.svg`);
  if (!fs.existsSync(f)) { console.warn('missing icon:', name); continue; }
  const inner = fs.readFileSync(f, 'utf8').replace(/<!--[\s\S]*?-->/g, '').replace(/<svg[^>]*>/, '').replace('</svg>', '').trim();
  sprite += `<symbol id="i-${name}" viewBox="0 0 24 24">${inner}</symbol>`;
}
sprite = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${sprite}</defs></svg>`;

const html = read('index.html')
  .replace('/*__CSS__*/', () => css)
  .replace('<!--__SPRITE__-->', () => sprite)
  .replace('<!--__SLIDES__-->', () => slidesHtml)
  .replace('/*__JS__*/', () => js);

const out = path.join(root, 'steel-ecosystem-deck.html');
fs.writeFileSync(out, html);
console.log(`built ${path.basename(out)}  ${(html.length / 1024).toFixed(0)} KB  slides=${names.length} icons=${icons.size}`);
