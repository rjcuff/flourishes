// Runs after the build. Writes every page as its own html file, so that search engines and link previews
// see it, and it shows before any JavaScript has loaded.
import { existsSync } from 'node:fs';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { ADDRESS, pages, REPOSITORY } from './dist-server/server.js';

const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const template = await readFile('dist/index.html', 'utf8');
const manifest = JSON.parse(await readFile('dist/.vite/manifest.json', 'utf8'));
const font = Object.values(manifest).find(({ src }) => src?.endsWith('/geist-latin-wght-normal.woff2')).file;

// The files that a page needs, so the browser gets them all at once.
function getScripts(key, found = new Set()) {
  const { file, imports = [], isEntry } = manifest[key];
  if (!isEntry && !found.has(file)) {
    found.add(file);
    for (const other of imports) getScripts(other, found);
  }
  return found;
}
const css = await readFile(`dist/${Object.values(manifest).find(({ file }) => file.endsWith('.css')).file}`, 'utf8');

const getPreloads = (name) => [
  `<link rel="preload" href="/${font}" as="font" type="font/woff2" crossorigin>`,
  ...[...getScripts(`src/pages/${name}.jsx`)].map((file) => `<link rel="modulepreload" href="/${file}" crossorigin>`),
].join('');

// What this is, for search engines.
const { description, version, license } = JSON.parse(await readFile('../package.json', 'utf8'));
const FACTS = `<script type="application/ld+json">${JSON.stringify({
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', name: 'Flourishes', url: `${ADDRESS}/` },
    {
      '@type': 'SoftwareSourceCode', name: 'Flourishes', description, version, url: `${ADDRESS}/`, codeRepository: REPOSITORY,
      programmingLanguage: 'JavaScript', runtimePlatform: 'React', license: `https://spdx.org/licenses/${license}`, author: { '@type': 'Person', name: 'Ryan Cuff', url: 'https://ryancuff.com' },
    },
  ],
})}</script>`;

const [{ title: homeTitle, about: homeAbout }] = pages;

for (const { path, title, about, file, html, isPrivate } of pages) {
  const isMissing = path === '404';
  const page = template
    // The styles are in the page itself, so it is on the screen after one trip to the server.
    .replace(/<link rel="stylesheet"[^>]*>/, () => `<style>${css}</style>`)
    .replaceAll(escape(homeTitle), () => escape(title))
    .replaceAll(escape(homeAbout), () => escape(about))
    .replaceAll('/share.png"', existsSync(`dist/share/${path}.png`) ? `/share/${path}.png"` : '/share.png"')
    .replaceAll(`"${ADDRESS}/"`, `"${ADDRESS}/${path}"`)
    .replace('<link rel="canonical"', isPrivate ? '<meta name="robots" content="noindex"><link rel="canonical"' : '<link rel="canonical"')
    .replace('</head>', () => `${getPreloads(file)}${path ? '' : FACTS}</head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${html}</div>`);
  const folder = path && !isMissing ? `dist/${path}` : 'dist';
  await mkdir(folder, { recursive: true });
  await writeFile(isMissing ? 'dist/404.html' : `${folder}/index.html`, page);
}

const places = pages.filter(({ isPrivate }) => !isPrivate).map(({ path }) => `  <url><loc>${ADDRESS}/${path}</loc></url>`);
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${places.join('\n')}\n</urlset>\n`);

// The same list for coding agents, see llmstxt.org.
const [home, ...others] = pages.filter(({ isPrivate }) => !isPrivate);
await writeFile('dist/llms.txt', `# ${home.title}\n\n> ${home.about}\n\nInstall: npm install flourishes\n\n## Pages\n\n${others.map(({ path, title, about }) => `- [${title}](${ADDRESS}/${path}): ${about}`).join('\n')}\n`);
await rm('dist/.vite', { recursive: true });
await rm('dist-server', { recursive: true });
console.log(`Wrote ${pages.length} pages`);
