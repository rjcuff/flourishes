// Flourishes Pro in the terminal. The first time, the browser opens, someone presses Connect there,
// and this computer keeps a key of its own.
import { spawn } from 'node:child_process';
import { createHash, randomBytes } from 'node:crypto';
import { chmod, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { homedir, hostname, platform } from 'node:os';
import { join } from 'node:path';

const SITE = process.env.FLOURISHES_SITE ?? 'https://flourishes.dev';
const SERVER = process.env.FLOURISHES_SERVER ?? 'https://pro.flourishes.dev';
export const FOLDER = join(process.env.XDG_CONFIG_HOME ?? join(homedir(), '.config'), 'flourishes');
const FILE = join(FOLDER, 'account.json');
const LINK_LIFE = 15 * 60_000; // ms
const EVERY = 1500; // ms

export const PRO = {
  glass: '85 icons and 25 sounds, cut like a gem and tuned to one chord',
  arcade: '85 pixel icons and 25 sounds from an old game, tuned to one chord',
  soft: '85 icons stuffed like a pillow and 25 sounds of felt on wood, tuned to one chord',
  checkout: 'From the order to the receipt, in one card',
  onboarding: 'A few questions, one at a time, and a warm welcome',
  'upload-flow': 'Many files at once, with stop and try again',
  'streak-counter': 'The days in a row, and the button that adds one',
  'level-up': 'Points that fill a bar, and a card for the new level',
  'reward-reveal': 'A gift that shakes, opens, and shows what is in it',
  'plan-picker': 'The plans, by the month or by the year, with prices that roll',
  'invite-team': 'Type or paste email addresses, and send them all an invite',
  booking: 'A day, a time, and it is booked',
  motion: 'How menus, dialogs, sheets, toasts, tabs and lists move, for each pack',
  'pro-skill': 'Teaches your coding agent to give a whole app one feel, to fix its motion and to draw new icons',
};

const hash = (text) => createHash('sha256').update(text).digest('base64url');
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const read = async () => JSON.parse(await readFile(FILE, 'utf8').catch(() => '{}'));
async function save(data) {
  await mkdir(FOLDER, { recursive: true, mode: 0o700 });
  await writeFile(FILE, JSON.stringify(data), { mode: 0o600 });
  await chmod(FILE, 0o600); // also when the file was there already
}

async function ask(path, { key, body } = {}) {
  const response = await fetch(`${SERVER}/api/${path}`, {
    method: body ? 'POST' : 'GET', body: body && JSON.stringify(body), redirect: 'error',
    headers: { ...(key && { Authorization: `Bearer ${key}` }), ...(body && { 'Content-Type': 'application/json' }) },
    signal: AbortSignal.timeout(20_000),
  }).catch(() => { throw new Error(`${SERVER} could not be reached. Are you online?`); });
  const data = await response.json().catch(() => ({}));
  return { status: response.status, ...data };
}

function openBrowser(link) {
  const [command, ...words] = { darwin: ['open', link], win32: ['rundll32', 'url.dll,FileProtocolHandler', link] }[platform()] ?? ['xdg-open', link];
  // Without a browser, like on a server, the link in the terminal is enough.
  spawn(command, words, { stdio: 'ignore', detached: true }).on('error', () => {}).unref();
}

// The words that are in the terminal and in the browser, so you know that both are yours.
export const getWord = (challenge) => challenge.replace(/[^a-z0-9]/gi, '').slice(0, 4).toUpperCase();

export async function connect(say = console.log) {
  // Stopped halfway, by you or by an agent that waits no longer? Then the same link still works.
  let { waiting } = await read();
  if (!waiting || waiting.site !== SITE || Date.now() - waiting.at > LINK_LIFE) {
    waiting = { verifier: randomBytes(32).toString('base64url'), at: Date.now(), site: SITE };
    await save({ waiting });
  }
  const challenge = hash(waiting.verifier);
  const name = hostname().replace(/\.(local|lan|home)$/, '').slice(0, 40);
  const link = `${SITE}/account?${new URLSearchParams({ connect: challenge, name })}`;
  say(`\nPress Connect in your browser. The code there is ${getWord(challenge)}.\n\n  ${link}\n`);
  openBrowser(link);
  while (Date.now() - waiting.at < LINK_LIFE) {
    const { key, error } = await ask('take', { body: { verifier: waiting.verifier } });
    if (key) {
      await save({ key, site: SITE });
      say('This computer is connected.\n');
      return key;
    }
    if (error) throw new Error(error);
    await wait(EVERY);
  }
  await rm(FILE, { force: true });
  throw new Error('That took too long. Run the command again.');
}

// The key of this computer, or null. FLOURISHES_KEY is for places without a browser.
async function getKey() {
  if (process.env.FLOURISHES_KEY) return process.env.FLOURISHES_KEY;
  const { key, site } = await read();
  return key && site === SITE ? key : null;
}

const NO_PRO = `This account has no Pro right now. Have a look at ${SITE}/account`;

// The files of these parts: [{ path, text }]. Connects first if that has not happened yet.
export async function getProFiles(names, { canConnect = true } = {}) {
  let key = await getKey();
  for (let turn = 0; turn < 2; turn += 1) {
    if (!key) {
      if (!canConnect) throw new Error('This computer is not connected. Run: npx flourishes login');
      key = await connect();
    }
    const { status, files, error } = await ask(`parts?names=${names.join(',')}`, { key });
    if (files) return files;
    if (status === 402) throw new Error(NO_PRO);
    if (status !== 401 || process.env.FLOURISHES_KEY) throw new Error(error ?? 'That did not work. Please try again.');
    key = null; // taken off on the site, so connect again
  }
  throw new Error('That did not work. Please try again.');
}

export async function disconnect() {
  const { key } = await read();
  if (key) await ask('forget', { key, body: {} }).catch(() => {}); // offline, it is still gone from here
  await rm(FILE, { force: true });
}
