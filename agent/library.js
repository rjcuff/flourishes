import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import * as library from '../src/flourishes/index.js';

export const flourishes = Object.values(library);
export const names = flourishes.map(({ name }) => name);

// When to use each one, for people and for coding agents.
export const USES = {
  saved: 'Save or bookmark something. Can be switched off again.',
  liked: 'Like or favorite something. Can be switched off again.',
  sent: 'Send a message, submit a form, publish a post.',
  copied: 'Copy a link or a piece of code.',
  deleted: 'Delete something, or throw it away.',
  added: 'Add something to a cart or a list.',
  uploaded: 'Upload or publish a file.',
  locked: 'Lock something, or make it private.',
  starred: 'Star or favorite something. Can be switched off again.',
  followed: 'Follow a person or a page. Can be switched off again.',
  pinned: 'Pin something to the top. Can be switched off again.',
  hidden: 'Hide something, like a password or a layer. Can be switched off again.',
  opened: 'Open and close a menu.',
  played: 'Play and pause.',
  dimmed: 'Switch between a light and a dark theme.',
  muted: 'Turn sound off and on.',
  expanded: 'Show more, and less again.',
  checked: 'Tick something off. Can be switched off again.',
  shared: 'Share something with others.',
  downloaded: 'Download or export a file.',
  edited: 'Rename or change something.',
  archived: 'Put something away without deleting it.',
  undone: 'Take back what just happened.',
  refreshed: 'Load the newest version of something.',
  scheduled: 'Pick a day, or book something.',
  commented: 'Comment on something, or answer someone.',
  searched: 'Search for something.',
  reminded: 'Set a reminder or an alarm.',
  reacted: 'React to something. Can be switched off again.',
  voted: 'Vote something up. Can be switched off again.',
  recorded: 'Start and stop a recording.',
  connected: 'Connect an account or a device. Can be switched off again.',
  filtered: 'Turn filters on and off.',
  lit: 'A streak goes on for another day.',
  won: 'A goal, a level or a prize is reached.',
  published: 'Publish a site or a post, or make something public.',
  mailed: 'Send an email, or sign up for a newsletter.',
  translated: 'Translate a text, or change the language.',
  generated: 'Let AI write, draw or answer something.',
  joined: 'Join or start a video call.',
  called: 'Call someone.',
  captured: 'Take a photo or a screenshot.',
  granted: 'Create a key, sign in, or give someone access.',
  switched: 'Switch to another workspace, team or project.',
  launched: 'Launch or deploy something.',
  located: 'Find a place, or share where you are.',
  gifted: 'Give or open a gift, or use a code.',
  adjusted: 'Open the settings, or change one.',
  approved: 'Say that something is good or helpful. Can be switched off again.',
  silenced: 'Turn the microphone off and on.',
  warned: 'Something needs a look before it goes wrong.',
  celebrated: 'Something big worked out, like a first sale or a last lesson.',
  home: 'Go home, or back to the start.',
  welcomed: 'Open a profile, or sign up.',
  entered: 'Sign in, or go into something.',
  inspired: 'Show a tip, or have an idea.',
  shipped: 'Ship an order, or follow a delivery.',
  brewed: 'Take a break, or buy someone a coffee.',
  charged: 'Charge a battery, or fill up credits.',
  guarded: 'Protect something, or check that it is safe.',
  linked: 'Link two things, or add a link.',
  tagged: 'Add a tag, or show a price.',
  explored: 'Discover or browse something.',
  waited: 'Show history, or something that waits.',
  read: 'Read an article, or open the docs.',
  grown: 'Open statistics, or show that something grows.',
  flagged: 'Report something, or mark it for later.',
  tuned: 'Play or add music.',
  filed: 'Open a folder, or put something in one.',
  online: 'Go online, or connect to a network.',
  shredded: 'Delete something for good, or remove private data.',
  erased: 'Clear a text, a drawing or the formatting.',
  cleared: 'Clear a list, a history or a cache.',
  exited: 'Log out, or leave something.',
  asked: 'Get help, or ask a question.',
  blocked: 'Block a person, or a sender.',
  printed: 'Print a page or a receipt.',
  scanned: 'Scan a QR code or a document.',
  coded: 'Show the code, or embed something.',
  painted: 'Pick a color or a theme.',
  loading: 'Anything that takes time. Goes round until a promise settles, then shows a check or a cross.',
  paid: 'A payment went through.',
  done: 'A bigger thing is finished, like a payment or a last step.',
  failed: 'Something went wrong.',
  notified: 'Something new arrived.',
};

// What it says on the button.
const VERBS = {
  saved: 'Save', liked: 'Like', starred: 'Star', followed: 'Follow', pinned: 'Pin', hidden: 'Hide', opened: 'Menu',
  played: 'Play', dimmed: 'Dark theme', muted: 'Mute', expanded: 'Show more', checked: 'Done',
  reacted: 'React', voted: 'Upvote', recorded: 'Record', connected: 'Connect', filtered: 'Filters',
  published: 'Publish', mailed: 'Email me', translated: 'Translate', generated: 'Generate', joined: 'Join call',
  called: 'Call', captured: 'Take photo', granted: 'Create key', switched: 'Switch workspace', launched: 'Launch',
  located: 'Find me', gifted: 'Send gift', adjusted: 'Settings', approved: 'Helpful', silenced: 'Mute microphone',
  home: 'Home', welcomed: 'Profile', entered: 'Sign in', inspired: 'Show a tip', shipped: 'Track order',
  brewed: 'Buy me a coffee', charged: 'Add credits', guarded: 'Security', linked: 'Add link', tagged: 'Add tag',
  explored: 'Explore', waited: 'History', read: 'Read more', grown: 'Analytics', flagged: 'Report',
  tuned: 'Music', filed: 'Open folder', online: 'Go online',
  shredded: 'Delete forever', erased: 'Erase', cleared: 'Clear all', exited: 'Log out', asked: 'Help',
  blocked: 'Block', printed: 'Print', scanned: 'Scan code', coded: 'View code', painted: 'Change color',
  commented: 'Comment', searched: 'Search', reminded: 'Remind me',
  sent: 'Send', copied: 'Copy link', deleted: 'Delete', added: 'Add to cart', uploaded: 'Upload', locked: 'Lock',
  shared: 'Share', downloaded: 'Download', edited: 'Rename', archived: 'Archive', undone: 'Undo', refreshed: 'Refresh', scheduled: 'Book',
};

// The code of a flourish, ready to live in someone's project.
export async function getSource(name) {
  const file = await readFile(fileURLToPath(new URL(`../src/flourishes/${name}.js`, import.meta.url)), 'utf8');
  const text = file.replaceAll('\r\n', '\n'); // git on Windows can change the line endings
  const parts = [...text.matchAll(/import \{ (.+?) \} from '\.\.\/engine\/\w+\.js';\n/g)].flatMap(([, list]) => list.split(', '));
  return `import { ${parts.sort().join(', ')} } from 'flourishes/draw';\n${text.replace(/import .+? from '\.\.\/engine\/\w+\.js';\n/g, '')}`;
}

export function getUsage(name) {
  const { toggles, loop } = library[name];
  if (loop) return `import { Flourish, loading } from 'flourishes';\n\n<Flourish of={loading} until={() => save(file)}>Save</Flourish>`;
  if (toggles) return `import { Flourish, ${name} } from 'flourishes';\n\n<Flourish of={${name}} label="${VERBS[name]}" isOn={isOn} onChange={setIsOn} />`;
  if (['failed', 'notified', 'done', 'paid', 'lit', 'won', 'warned', 'celebrated'].includes(name)) return `import { ${name}, useFlourish } from 'flourishes';\n\nconst [icon, player] = useFlourish(${name});\n// when it happens:\nplayer.current.play();`;
  return `import { Flourish, ${name} } from 'flourishes';\n\n<Flourish of={${name}} onClick={onClick}>${VERBS[name]}</Flourish>`;
}
