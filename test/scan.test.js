import assert from 'node:assert/strict';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { scan } from '../agent/scan.js';

async function scanText(code, css = '') {
  const folder = await mkdtemp(join(tmpdir(), 'flourishes-'));
  await writeFile(join(folder, 'app.jsx'), code);
  await writeFile(join(folder, 'app.css'), css);
  try { return await scan(folder); } finally { await rm(folder, { recursive: true }); }
}
const getRules = async (code, css) => (await scanText(code, css)).deadSpots.map(({ rule }) => rule);

test('a button with no pressed state is dead', async () => {
  const { deadSpots: [spot], score } = await scanText('const A = () => <button className="card" onClick={save}>Save</button>;');
  assert.equal(score, 0);
  assert.deepEqual(spot, { rule: 'press', path: 'app.jsx', line: 1, label: 'Save', flourish: 'saved' });
});

test('every way to write a pressed state counts', async () => {
  const button = (props) => `const A = () => <button ${props}>Go</button>;`;
  assert.deepEqual(await getRules(button('className="active:scale-95"')), []);
  assert.deepEqual(await getRules(button('className="card"'), '.card:active { scale: .97 }'), []);
  assert.deepEqual(await getRules(button('className="card"'), '.card { color: red; &:active { scale: .97 } }'), []);
  assert.deepEqual(await getRules(button('className="card"'), 'button:active { scale: .97 }'), []);
  assert.deepEqual(await getRules(`import s from './app.css';${button('className={s.card}')}`, '.card:active { scale: .97 }'), []);
  assert.deepEqual(await getRules(`const look = cva('active:scale-95');${button('className={cn(look, className)}')}`), []);
  assert.deepEqual(await getRules('const A = () => <motion.button whileTap={{ scale: 0.97 }}>Go</motion.button>;'), []);
});

test('what it can not know is not reported', async () => {
  assert.deepEqual(await getRules('const A = (props) => <button {...props} />;'), []);
  assert.deepEqual(await getRules('const A = ({ className }) => <button className={className}>Go</button>;'), []);
  assert.deepEqual(await getRules('const A = () => <button disabled>Sold out</button>;'), []);
});

test('silent work', async () => {
  const app = (inside, body = '') => `function A() { ${inside} async function save() { ${body} await fetch('/'); } return <Button onClick={save}>Save</Button>; }`;
  assert.deepEqual(await getRules(app('')), ['wait']);
  assert.deepEqual(await getRules(app('const [isSaving, setIsSaving] = useState(false);', 'setIsSaving(true);')), []);
});

test('silent errors and copies', async () => {
  const app = (body) => `function A() { function go() { ${body} } return <Button onClick={go}>Go</Button>; }`;
  assert.deepEqual(await getRules(app('try { save(); } catch (error) { console.error(error); }')), ['fail']);
  assert.deepEqual(await getRules(app('try { save(); } catch { toast("No"); }')), []);
  assert.deepEqual(await getRules(app('try { save(); } catch { /* fine without */ }')), []);
  assert.deepEqual(await getRules(app('load().catch(() => {});')), ['fail']);
  assert.deepEqual(await getRules(app('navigator.clipboard.writeText(link);')), ['copy']);
  assert.deepEqual(await getRules(app('navigator.clipboard.writeText(link); setHasCopied(true);')), []);
});

test('things that only work with a mouse', async () => {
  assert.deepEqual(await getRules('const A = () => <div onClick={() => open(id)}>Open</div>;'), ['mouse']);
  assert.deepEqual(await getRules('const A = () => <div role="button" tabIndex={0} onClick={() => open(id)}>Open</div>;'), []);
  assert.deepEqual(await getRules('const A = () => <div onClick={(event) => event.stopPropagation()}>Open</div>;'), []);
});

test('an app with nothing to press has no score', async () => {
  assert.equal((await scanText('export const add = (a, b) => a + b;')).score, null);
});
