import react from '@vitejs/plugin-react';
import { existsSync } from 'node:fs';
import { extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { scan } from '../agent/scan.js';
import { COMPONENTS, getFiles } from '../agent/components.js';
import { getSource, getUsage, names, USES } from '../agent/library.js';
import { getLogoUsage, LOGOS } from '../agent/logos.js';
import * as project from './src/project.js';

const getPath = (path) => fileURLToPath(new URL(path, import.meta.url));

// What the pages show from the real tools. virtual:facts is for all of them: when and how to
// use everything. virtual:scans has the scans of the two demo apps, and virtual:sources has the code itself, for the pages that show it.
const makers = {
  async 'virtual:scans'() {
    const [before, after] = await Promise.all(['src/demo/before', 'src/demo/after'].map((folder) => scan(getPath(folder))));
    return { scans: { before, after } };
  },
  async 'virtual:facts'() {
    const code = Object.fromEntries(names.map((name) => [name, { use: USES[name], react: getUsage(name) }]));
    for (const [name, { use }] of Object.entries(LOGOS)) code[name] = { use, react: getLogoUsage(name), plain: getLogoUsage(name, { effect: false }) };
    return { code, pieces: COMPONENTS };
  },
  async 'virtual:sources'() {
    const sources = {};
    for (const name of names) sources[name] = await getSource(name);
    const files = {};
    for (const name of Object.keys(COMPONENTS)) files[name] = await getFiles(name);
    return { sources, files };
  },
};
const facts = {
  name: 'facts',
  resolveId: (id) => (makers[id] ? `\0${id}` : undefined),
  async load(id) {
    const make = id.startsWith('\0') && makers[id.slice(1)];
    if (!make) return undefined;
    return Object.entries(await make()).map(([name, value]) => `export const ${name} = ${JSON.stringify(value)};`).join('\n');
  },
};

const projectName = {
  name: 'project-name',
  transformIndexHtml: (html) => html.replace(/%([A-Z]+)%/g, (whole, key) => project[key] ?? whole),
};

// `npm run preview` finds the pages like a real host does: /docs is docs/index.html, and the rest is 404.html.
const realPages = {
  name: 'real-pages',
  configurePreviewServer(server) {
    server.middlewares.use((request, response, next) => {
      const path = new URL(request.url, 'http://localhost').pathname.replace(/\/$/, '');
      if (!extname(path)) request.url = existsSync(getPath(`./dist${path}/index.html`)) ? `${path}/index.html` : '/404.html';
      next();
    });
  },
};

export default {
  plugins: [react(), facts, projectName, realPages],
  resolve: {
    // The site imports the package by name, as people will. Here that is the src/ next door.
    alias: [
      { find: /^flourishes\/(vanilla|draw)$/, replacement: getPath('../src/$1.js') },
      { find: /^flourishes\/logos$/, replacement: getPath('../src/logos/index.js') },
      { find: /^flourishes$/, replacement: getPath('../src/index.js') },
    ],
    dedupe: ['react'], // src/ uses the one that is installed for the site
  },
  // prerender.js uses the manifest to see which files a page needs.
  build: { manifest: true, cssCodeSplit: false },
  ssr: { noExternal: true }, // so that the pages can be written without node_modules in the way
  server: { fs: { allow: ['..'] } },
};
