// The same library and scan, as tools that a coding agent can call.
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { McpServer, StdioServerTransport, z } from '../vendor/mcp.js';
import { COMPONENTS, getFiles } from '../agent/components.js';
import { flourishes, getSource, getUsage, names, USES } from '../agent/library.js';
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
