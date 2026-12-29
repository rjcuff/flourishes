// Writes public/licenses.txt: the license of everything that ends up in the built site.
import { readFile, writeFile } from 'node:fs/promises';

const USED = ['react', 'react-dom', 'scheduler', '@vercel/analytics', '@fontsource-variable/geist', '@fontsource-variable/geist-mono'];
const texts = await Promise.all(USED.map(async (name) => {
  const { version } = JSON.parse(await readFile(`node_modules/${name}/package.json`, 'utf8'));
  return `${name} ${version}\n\n${(await readFile(`node_modules/${name}/LICENSE`, 'utf8')).trim()}`;
}));
const own = (await readFile('../LICENSE', 'utf8')).trim();
await writeFile('public/licenses.txt', `Flourishes\n\n${own}\n\n${texts.map((text) => `${'-'.repeat(60)}\n\n${text}\n`).join('\n')}`);
