// The same library and scan, as tools that a coding agent can call.
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { McpServer, StdioServerTransport, z } from '../vendor/mcp.js';
import { getProFiles, PRO } from '../agent/account.js';
import { COMPONENTS, getFiles } from '../agent/components.js';
import { getLogoUsage, LOGO_RULES, LOGOS } from '../agent/logos.js';
import { flourishes, getSource, getUsage, names, USES } from '../agent/library.js';
import { runPro } from '../agent/pro.js';
import { scan } from '../agent/scan.js';
import { RULES } from '../agent/words.js';

const { version } = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));
const say = (value) => ({ content: [{ type: 'text', text: typeof value === 'string' ? value : JSON.stringify(value, null, 2) }] });
const reads = { readOnlyHint: true };

const server = new McpServer({ name: 'flourishes', version });

server.registerTool('list_flourishes', {
  description: 'Every flourish there is: an icon with its motion, sound and haptics timed together, and when to use it.',
  annotations: reads,
}, () => say(flourishes.map(({ name, length, toggles = false, sounds }) => (
  { name, use: USES[name], length, toggles, sounds: sounds.map(([at, cue]) => `${cue} at ${at} ms`) }
))));

server.registerTool('get_flourish', {
  description: 'How to use one flourish in React, and its source code to copy and change.',
  inputSchema: { name: z.enum(names) },
  annotations: reads,
}, async ({ name }) => say(`${USES[name]}\n\nUse it (npm install flourishes):\n\n${getUsage(name)}\n\nIts source:\n\n${await getSource(name)}`));

server.registerTool('list_components', {
  description: 'Finished React components with flourishes in them, like a like button with a count or a list row with undo, and when to use each.',
  annotations: reads,
}, () => say(Object.entries(COMPONENTS).map(([name, { use }]) => ({ name, use }))));

server.registerTool('get_component', {
  description: 'The jsx and css of one component, to put in the project and change as you like, and how to use it.',
  inputSchema: { name: z.enum(Object.keys(COMPONENTS)) },
  annotations: reads,
}, async ({ name }) => {
  const files = (await getFiles(name)).map((file) => `flourishes/${file.name}:\n\n${file.text}`);
  return say(`${COMPONENTS[name].use}\n\nUse it (npm install flourishes):\n\n${COMPONENTS[name].usage}\n\n${files.join('\n')}`);
});

server.registerTool('list_logos', {
  description: 'Company logos with motion, sound and haptics, like Google, Apple, GitHub and Stripe, for sign in, connect, pay and follow buttons, and how to use them.',
  annotations: reads,
}, () => say({
  logos: Object.entries(LOGOS).map(([name, { title, use }]) => ({ name, title, use })),
  use: getLogoUsage('google'),
  withoutTheEffectAroundIt: getLogoUsage('google', { effect: false }),
  rules: LOGO_RULES,
}));

server.registerTool('list_pro', {
  description: 'The parts of Flourishes Pro: Glass, Arcade and Soft, three packs of icons and sounds that give a whole app one feel, big React components like a checkout, a plan picker or a booking, and a skill. They need a Pro account. The tools plan_feel, check_motion, switch_pack, draw_icon and look_at_icon come with it.',
  annotations: reads,
}, () => say({ parts: PRO, add: 'npx flourishes add glass checkout', connect: 'npx flourishes login' }));

server.registerTool('get_pro', {
  description: 'The files of one part of Flourishes Pro, to read before using or changing it. To put them in the project run `npx flourishes add <name>` instead, that is faster.',
  inputSchema: { name: z.enum(Object.keys(PRO)), file: z.string().optional().describe('Only this file, like flourishes/pro/Checkout.jsx. Without it you get the list of files') },
  annotations: { ...reads, openWorldHint: true },
}, async ({ name, file }) => {
  try {
    const files = await getProFiles([name], { canConnect: false });
    if (!file) return say(files.map(({ path }) => path));
    return say(files.find(({ path }) => path === file)?.text ?? `There is no ${file}. There is: ${files.map(({ path }) => path).join(', ')}`);
  } catch (error) {
    return { ...say(error.message), isError: true };
  }
});

// The Pro tools run here, on this computer. Only their own code comes from the server.
const usePro = (tool) => async (input) => {
  try {
    const { text, image } = await runPro(tool, { ...input, ...(input.folder && { folder: resolve(input.folder) }), ...(input.file && { file: resolve(input.file) }) }, { canConnect: false });
    return { content: [{ type: 'text', text }, ...(image ? [{ type: 'image', data: image, mimeType: 'image/png' }] : [])] };
  } catch (error) {
    return { ...say(error.message), isError: true };
  }
};
const PACKS = ['glass', 'arcade', 'soft'];
const folder = z.string().default('.').describe('The folder of the app');

server.registerTool('plan_feel', {
  description: 'Pro. Lists every button of a React app with a first guess of what it deserves: the one big moment, a flourish, or only a pressed state. Also finds toasts to replace and icons that do not belong. Use it before adding feedback to a whole app. Changes nothing.',
  inputSchema: { folder },
  annotations: { ...reads, openWorldHint: true },
}, usePro('plan'));

server.registerTool('check_motion', {
  description: 'Pro. Reads the css, Tailwind classes and Motion props of an app and finds animations that feel wrong: slow, late, janky, stuck on phones, without a version for less motion, or all different. Each with the line and how to fix it. Changes nothing.',
  inputSchema: { folder },
  annotations: { ...reads, openWorldHint: true },
}, usePro('motion'));

server.registerTool('switch_pack', {
  description: 'Pro. Moves an app to another pack: every import, the big components and the feel of menus and dialogs. Without write it only lists what would change. The new pack has to be in the project first, with `npx flourishes add <pack>`.',
  inputSchema: { folder, pack: z.enum(PACKS), write: z.boolean().default(false).describe('Change the files') },
  annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: true },
}, usePro('switch'));

server.registerTool('draw_icon', {
  description: 'Pro. Everything to draw a new animated icon in the style of the Glass, the Arcade or the Soft pack: the rules, the helpers, a start, and the code of an icon that is close. Then write the file and use look_at_icon.',
  inputSchema: {
    pack: z.enum(PACKS),
    name: z.string().describe('In small letters, like plant-watered'),
    like: z.string().optional().describe('An icon of the pack that is close to it, like added'),
  },
  annotations: { ...reads, openWorldHint: true },
}, usePro('draw'));

server.registerTool('look_at_icon', {
  description: 'Pro. Checks an icon made with draw_icon against the rules of its pack, and gives back a picture of every frame, so you can see the motion and make it better.',
  inputSchema: { file: z.string().describe('Like flourishes/own/plant-watered.js') },
  annotations: { ...reads, openWorldHint: true },
}, usePro('look'));

server.registerTool('find_dead_spots', {
  description: 'Reads a React app and finds where someone does something and nothing answers: buttons without a pressed state, silent errors, waits and copies. Changes nothing. Each one comes with how to fix it.',
  inputSchema: { folder: z.string().default('.').describe('The folder of the app') },
  annotations: reads,
}, async ({ folder }) => {
  const { deadSpots, ...rest } = await scan(resolve(folder));
  const kinds = new Set(deadSpots.map(({ rule }) => rule));
  return say({ ...rest, howToFix: Object.fromEntries(Object.entries(RULES).filter(([rule]) => kinds.has(rule))), deadSpots });
});

export const start = () => server.connect(new StdioServerTransport());
