#!/usr/bin/env node
import { cp, mkdir, readdir, readFile, stat, writeFile } from 'node:fs/promises';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { connect, disconnect, getProFiles, PRO } from '../agent/account.js';
import { checkFlourish } from '../agent/check.js';
import { checkShared, getShareLink, sharedStarter } from '../agent/community.js';
import { COMPONENTS, getFiles } from '../agent/components.js';
import { LOGO_RULES, LOGOS } from '../agent/logos.js';
import { flourishes, getSource, names, USES } from '../agent/library.js';
import { runPro } from '../agent/pro.js';
import { report } from '../agent/report.js';
import { scan } from '../agent/scan.js';
import { drawStrip } from '../agent/strip.js';
import { fromData } from '../src/engine/fromData.js';

const HELP = `
  npx flourishes scan [folder]      find the dead spots in a React app. Changes nothing
  npx flourishes list               every flourish, component and logo there is
  npx flourishes add saved liked    copy flourishes into your project, to change as you like
  npx flourishes add undo-row       the same for a component: a jsx and a css file
  npx flourishes add glass          the same for Flourishes Pro. Opens your browser the first time
  npx flourishes skill              teach your coding agent to use, fix and make flourishes
  npx flourishes mcp                the same, as an MCP server

  npx flourishes login              connect this computer to your Pro account, and logout to undo it

  npx flourishes pro motion src     find movement that feels wrong, and how to fix it
  npx flourishes pro plan src       every button, and what it deserves
  npx flourishes pro switch soft src  what changes when an app takes another pack. --write does it
  npx flourishes pro draw arcade my-icon   a start for an icon in the style of a pack
  npx flourishes pro look <file>    check that icon, and take a picture of every frame

  npx flourishes new cart-added     start one of your own
  npx flourishes check <file>       find mistakes in it
  npx flourishes strip <file>       draw it as a film strip, to see the motion

  npx flourishes new --share my-idea  start one for the community page. It is only data, no code
  npx flourishes share <file>         check it, and send it in

  scan   --all shows everything, --json is for programs, --min 80 fails below that score
  add    --dir <folder> is where they go, ./flourishes if left out
  skill  --codex puts it in .agents, where Codex looks. Without it, it goes in .claude
`;

function fail(text) {
  console.error(text);
  process.exit(1);
}

// Takes --name value, or --name, out of the words.
function takeOption(words, name, needsValue) {
  const at = words.indexOf(`--${name}`);
  if (at === -1) return undefined;
  const [, value] = words.splice(at, needsValue ? 2 : 1);
  if (needsValue && !value) fail(`--${name} needs a value.`);
  return needsValue ? value : true;
}

// Never writes over a file that is already there: it may have been changed by hand.
async function save(path, text) {
  try {
    await writeFile(path, text, { flag: 'wx' });
    console.log(`Added ${path}`);
  } catch (error) {
    if (error.code !== 'EEXIST') throw error;
    console.log(`Skipped ${path}, it is already there`);
  }
}

// The code of one from the community page, or null.
async function getCommunity(name) {
  const text = await readFile(new URL(`../community/${name}.json`, import.meta.url), 'utf8').catch(() => null);
  if (!text) return null;
  return `import { fromData } from 'flourishes/draw';\n\nexport const ${getVariable(name)} = fromData(${text.trim()});\n`;
}

const getVariable = (name) => name.replace(/-+(.)?/g, (_, letter = '') => letter.toUpperCase());
const isShared = (file) => file?.endsWith('.json');

async function readShared(file) {
  try {
    return JSON.parse(await readFile(file, 'utf8'));
  } catch (error) {
    return fail(`${file} could not be read: ${error.message}`);
  }
}

async function open(file) {
  if (!file) fail('Which file?');
  if (isShared(file)) {
    const data = await readShared(file);
    const problems = checkShared(data);
    if (problems.length > 0) fail(problems.join('\n'));
    return [[data.name, fromData(data)]];
  }
  return Object.entries(await import(pathToFileURL(resolve(file))));
}

async function addPro(names, folder) {
  const root = resolve('.');
  for (const { path, text } of await getProFiles(names).catch((error) => fail(error.message))) {
    // They come from our server, and still nothing may ever land outside of the project.
    const place = resolve(path.startsWith('flourishes/') ? join(folder, path.slice('flourishes/'.length)) : path);
    const home = path.startsWith('flourishes/') ? resolve(folder) : join(root, '.claude', 'skills', 'flourishes-pro');
    if (!place.startsWith(home + sep)) fail(`${path} is not a place in this project.`);
    await mkdir(dirname(place), { recursive: true });
    await save(relative(root, place), text);
  }
  if (names.includes('motion')) console.log(`\nImport ${folder}/motion/motion.css once. For Arcade or Soft, put data-feel="arcade" or data-feel="soft" on <html>.`);
  if (names.every((name) => name === 'motion' || name === 'pro-skill')) return;
  const pack = names.findLast((name) => Object.hasOwn(PACKS, name)) ?? 'glass';
  console.log(`\nImport from ${folder}/${pack} instead of 'flourishes', and everything sounds and looks like ${PACKS[pack]}.`);
}

const PACKS = { glass: 'Glass', arcade: 'Arcade', soft: 'Soft' };

const commands = {
  async login() {
    await connect().catch((error) => fail(error.message));
    console.log('Now try: npx flourishes add glass');
  },
  async logout() {
    await disconnect();
    console.log('This computer is no longer connected.');
  },
  async scan(words) {
    const isFull = takeOption(words, 'all');
    const isJson = takeOption(words, 'json');
    const min = takeOption(words, 'min', true);
    if (min !== undefined && !(Number(min) >= 0)) fail('--min needs a number, like --min 80');
    const root = resolve(words[0] ?? '.');
    if (!(await stat(root).catch(() => null))?.isDirectory()) fail(`There is no folder ${root}`);
    const result = await scan(root);
    console.log(isJson ? JSON.stringify(result, null, 2) : report(result, { isFull }));
    if (min !== undefined && result.score !== null && result.score < min) process.exitCode = 1;
  },
  list() {
    for (const { name } of flourishes) console.log(`  ${name.padEnd(15)} ${USES[name]}`);
    console.log('\nComponents\n');
    for (const [name, { use }] of Object.entries(COMPONENTS)) console.log(`  ${name.padEnd(15)} ${use}`);
    console.log("\nLogos, from 'flourishes/logos'\n");
    for (const [name, { use }] of Object.entries(LOGOS)) console.log(`  ${name.padEnd(15)} ${use}`);
    console.log(`\n  ${LOGO_RULES}`);
    console.log('\nPro\n');
    for (const [name, use] of Object.entries(PRO)) console.log(`  ${name.padEnd(15)} ${use}`);
  },
  async add(words) {
    const folder = takeOption(words, 'dir', true) ?? 'flourishes';
    const shared = (await readdir(new URL('../community/', import.meta.url))).map((file) => file.replace('.json', ''));
    const all = [...names, ...Object.keys(COMPONENTS), ...shared, ...Object.keys(PRO)];
    if (words.length === 0) fail(`Which one? There is: ${all.join(', ')}.`);
    const logos = words.filter((name) => Object.hasOwn(LOGOS, name));
    if (logos.length > 0) fail(`A logo stays in the package, so there is nothing to add. Use it like this:\n\nimport { ${logos.join(', ')} } from 'flourishes/logos';`);
    const unknown = words.filter((name) => !all.includes(name));
    if (unknown.length > 0) fail(`There is no ${unknown.join(', ')}. There is: ${all.join(', ')}.`);
    const pro = words.filter((name) => Object.hasOwn(PRO, name));
    if (pro.length > 0) await addPro(pro, folder);
    if (pro.length === words.length) return;
    const hasTypes = Boolean(await stat('tsconfig.json').catch(() => null));
    await mkdir(folder, { recursive: true });
    for (const name of words.filter((one) => !pro.includes(one))) {
      const files = COMPONENTS[name] ? await getFiles(name, { hasTypes }) : [{ name: `${name}.js`, text: names.includes(name) ? await getSource(name) : await getCommunity(name) }];
      if (hasTypes && !COMPONENTS[name]) files.push({ name: `${name}.d.ts`, text: `import type { FlourishData } from 'flourishes';\n\nexport const ${getVariable(name)}: FlourishData;\n` });
      for (const file of files) await save(join(folder, file.name), file.text);
    }
  },
  async new(words) {
    const forOthers = takeOption(words, 'share');
    const folder = takeOption(words, 'dir', true) ?? 'flourishes';
    const [name] = words;
    if (!/^[a-z][a-z0-9-]*$/.test(name ?? '')) fail('Give it a name in small letters, like: npx flourishes new cart-added');
    if (forOthers) {
      await save(`${name}.json`, `${JSON.stringify({ ...sharedStarter, name }, null, 2)}\n`);
      return;
    }
    const text = await readFile(new URL('../agent/starter.js', import.meta.url), 'utf8');
    await mkdir(folder, { recursive: true });
    await save(join(folder, `${name}.js`), text.replace('const starter', `const ${getVariable(name)}`).replace('my-flourish', name));
  },
  async check([file]) {
    for (const [name, flourish] of await open(file)) {
      const problems = checkFlourish(flourish);
      console.log(problems.length === 0 ? `${name} is fine` : `${name}\n${problems.map((text) => `  ${text}`).join('\n')}`);
      if (problems.length > 0) process.exitCode = 1;
    }
  },
  async share([file]) {
    if (!isShared(file)) fail('Which file? It ends in .json. Start one with: npx flourishes new --share my-idea');
    const [[name]] = await open(file);
    const { bugs } = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));
    console.log(`${name} is fine.`);
    console.log(`\nOpen this to send it in. GitHub makes the pull request for you:\n\n${getShareLink(bugs.replace('/issues', ''), await readShared(file))}`);
  },
  async strip([file]) {
    const all = names.includes(file) ? flourishes.filter(({ name }) => name === file).map((flourish) => [file, flourish]) : await open(file);
    for (const [name, flourish] of all) {
      await writeFile(`${name}-strip.svg`, drawStrip(flourish));
      console.log(`Drew ${name}-strip.svg`);
    }
  },
  async skill(words) {
    const target = join(takeOption(words, 'codex') ? '.agents' : '.claude', 'skills', 'flourishes');
    await cp(fileURLToPath(new URL('../skill', import.meta.url)), target, { recursive: true });
    console.log(`Added ${target}`);
  },
  async pro(words) {
    const like = takeOption(words, 'like', true);
    const write = Boolean(takeOption(words, 'write'));
    const [tool, first, second] = words;
    const input = {
      motion: () => ({ folder: resolve(first ?? '.') }),
      plan: () => ({ folder: resolve(first ?? '.') }),
      switch: () => ({ pack: first, folder: resolve(second ?? '.'), write }),
      draw: () => ({ pack: first, name: second, like }),
      look: () => ({ file: resolve(first ?? fail('Which file?')) }),
    }[tool];
    if (!input) fail('Which one? There is: motion, plan, switch, draw and look.');
    const { text, image, isWrong, name } = await runPro(tool, input()).catch((error) => fail(error.message));
    console.log(text);
    if (image) {
      await writeFile(`${name}-look.png`, Buffer.from(image, 'base64'));
      console.log(`\nThe picture is ${resolve(`${name}-look.png`)}`);
    }
    if (isWrong) process.exitCode = 1;
  },
  async mcp() {
    const { start } = await import('./mcp.js');
    await start();
  },
};

const [command, ...words] = process.argv.slice(2);
if (!Object.hasOwn(commands, command ?? '')) {
  console.log(HELP);
  if (command && command !== 'help' && command !== '--help') process.exitCode = 1;
} else {
  await commands[command](words);
}
