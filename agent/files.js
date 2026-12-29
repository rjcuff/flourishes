import { readdir, readFile, stat } from 'node:fs/promises';
import { extname, join, relative } from 'node:path';

const SKIPPED = new Set(['node_modules', 'dist', 'build', 'out', 'coverage', 'public', 'vendor', '__tests__', '__mocks__', 'e2e', 'cypress']);
const CODE = new Set(['.js', '.jsx', '.ts', '.tsx', '.mjs']);
const STYLE = new Set(['.css', '.scss', '.less']);
const TOO_BIG = 400_000; // characters. That is a bundle, nobody wrote it

// All the code and styles in a folder: { code, styles }, each a list of { path, text }.
export async function readApp(root) {
  const app = { code: [], styles: [] };
  async function visit(folder) {
    const entries = await readdir(folder, { withFileTypes: true });
    await Promise.all(entries.map(async (entry) => {
      const path = join(folder, entry.name);
      if (entry.name.startsWith('.')) return;
      if (entry.isDirectory()) {
        if (!SKIPPED.has(entry.name)) await visit(path);
        return;
      }
      const kind = CODE.has(extname(entry.name)) ? 'code' : STYLE.has(extname(entry.name)) ? 'styles' : null;
      if (!entry.isFile() || !kind || /\.(test|spec|stories|d|config|min)\.\w+$/.test(entry.name)) return;
      if ((await stat(path)).size > TOO_BIG) return;
      app[kind].push({ path: relative(root, path).replaceAll('\\', '/'), text: await readFile(path, 'utf8') });
    }));
  }
  await visit(root);
  for (const list of Object.values(app)) list.sort((a, b) => a.path.localeCompare(b.path));
  return app;
}
