// The Pro tools: they check the motion of an app and help to draw icons. They come from our server when they are
// needed, and run here, so the code of your app stays on this computer.
import { createHash } from 'node:crypto';
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { drawFlourish } from '../src/engine/player.js';
import { FOLDER, getProFiles } from './account.js';
import { checkFlourish } from './check.js';
import { readApp } from './files.js';
import { checkFile, describeButton, readStyles } from './rules.js';
import * as tree from './tree.js';

let loaded;
async function load(options) {
  const files = await getProFiles(['pro-tools'], options);
  const name = createHash('sha256').update(JSON.stringify(files)).digest('hex').slice(0, 16);
  const folder = join(FOLDER, 'tools', name);
  await mkdir(folder, { recursive: true, mode: 0o700 });
  await writeFile(join(folder, 'package.json'), '{"type":"module"}', { mode: 0o600 });
  for (const { path, text } of files) {
    const file = /^tools\/([\w-]+\.(?:js|md))$/.exec(path)?.[1]; // only plain names, so nothing lands anywhere else
    if (file) await writeFile(join(folder, file), text, { mode: 0o600 });
  }
  const { tools } = await import(pathToFileURL(join(folder, 'index.js')));
  const guide = files.find(({ path }) => path === 'tools/draw.md')?.text ?? '';
  return { tools, guide };
}

// A new address for every version of the file, or Node keeps giving the first one.
const open = async (file) => Object.entries(await import(`${pathToFileURL(resolve(file))}?${(await stat(file)).mtimeMs}`));

// Runs one: { text, image, isWrong }. image is a png in base64.
export async function runPro(name, input, options) {
  loaded ??= load(options).catch((error) => { loaded = undefined; throw error; });
  const { tools, guide } = await loaded;
  if (!Object.hasOwn(tools, name)) throw new Error(`There is no ${name}. There is: ${Object.keys(tools).join(', ')}.`);
  return tools[name](input, {
    ...tree, readApp, checkFile, readStyles, describeButton, checkFlourish, drawFlourish, guide, open,
    getProFiles: (names) => getProFiles(names, options),
    readText: (file) => readFile(file, 'utf8'),
  });
}
