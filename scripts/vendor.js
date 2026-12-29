// Packs the code reader and the MCP server kit into vendor/, with their licenses.
// Only the commands use them, so nobody who installs flourishes for their app has to download them.
import { build } from 'esbuild';
import { readdir, readFile, writeFile } from 'node:fs/promises';

const PACKED = {
  parser: "export { parse } from '@babel/parser';",
  mcp: "export { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';\nexport { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';\nexport { z } from 'zod';",
};

const { metafile } = await build({
  entryPoints: Object.keys(PACKED).map((name) => ({ in: `packed:${name}`, out: name })),
  plugins: [{
    name: 'packed',
    setup(it) {
      it.onResolve({ filter: /^packed:/ }, ({ path }) => ({ path: path.slice(7), namespace: 'packed' }));
      it.onLoad({ filter: /.*/, namespace: 'packed' }, ({ path }) => ({ contents: PACKED[path], resolveDir: process.cwd() }));
    },
  }],
  bundle: true,
  minify: true,
  platform: 'node',
  target: 'node20',
  format: 'esm',
  outdir: 'vendor',
  metafile: true,
  legalComments: 'none', // they are all in LICENSES.txt
  // Some of it still calls require().
  banner: { js: "import { createRequire } from 'node:module'; const require = createRequire(import.meta.url);" },
});

const folders = new Set(Object.keys(metafile.inputs).flatMap((path) => path.match(/^node_modules\/(?:@[^/]+\/)?[^/]+/)?.[0] ?? []));
const texts = await Promise.all([...folders].sort().map(async (folder) => {
  const { name, version, license } = JSON.parse(await readFile(`${folder}/package.json`, 'utf8'));
  const file = (await readdir(folder)).find((entry) => /^licen[cs]e/i.test(entry));
  if (!file) throw new Error(`${name} has no license file`);
  return `${name} ${version} (${license})\n\n${(await readFile(`${folder}/${file}`, 'utf8')).trim()}`;
}));
await writeFile('vendor/LICENSES.txt', `The files next to this one have the code of these packages in them.\n\n${texts.join(`\n\n${'-'.repeat(60)}\n\n`)}\n`);
console.log(`Packed ${folders.size} packages`);
