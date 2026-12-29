import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { checkShared, getShareLink, sharedStarter } from '../agent/community.js';

const folder = new URL('../community/', import.meta.url);

test('everything in community/ is fine, and is called what its file is called', async () => {
  for (const file of await readdir(folder)) {
    if (!file.endsWith('.json')) continue;
    const data = JSON.parse(await readFile(new URL(file, folder), 'utf8'));
    assert.deepEqual(checkShared(data), [], file);
    assert.equal(`${data.name}.json`, file);
  }
});

test('the starter is fine, and fits in a link', () => {
  assert.deepEqual(checkShared(sharedStarter), []);
  assert.match(getShareLink('https://github.com/a/b', sharedStarter), /^https:\/\/github\.com\/a\/b\/new\/main\/community\?filename=my-flourish\.json&value=/);
});

test('nothing but data gets through', () => {
  const [part] = sharedStarter.parts;
  const bad = [
    { color: '#fff"/><script>' },
    { by: { name: 'A', link: 'javascript:alert(1)' } },
    { onload: 'x' },
    { title: { toString: 1 } },
    { parts: [{ ...part, shape: 'M0 0"/><script>alert(1)</script>' }] },
    { parts: [{ ...part, holes: [{ shape: 'M0 0" onload="x' }] }] },
    { parts: [{ ...part, width: '5" onload="x', kind: 'line' }] },
    { parts: [{ ...part, around: ['0)"', 0] }] },
    { parts: [{ ...part, moves: [{ at: 100, x: '1' }] }] },
    { parts: [{ ...part, moves: [{ at: 100, __proto__x: 1 }] }] },
    { parts: [{ ...part, moves: [{ at: 100, x: Infinity }] }] },
    { parts: [null] },
    { sounds: [[0, 'alert(1)']] },
    { sounds: [null] },
    { length: 1e9 },
  ];
  for (const change of bad) assert.notDeepEqual(checkShared({ ...sharedStarter, ...change }), [], JSON.stringify(change));
  assert.notDeepEqual(checkShared(null), []);
});
