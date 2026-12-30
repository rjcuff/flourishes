import assert from 'node:assert/strict';
import { mkdtemp, readdir, rm } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';

// A pretend Pro server, with a tool that is only here to be run.
const TOOL = "export const tools = { motion: ({ folder }, kit) => ({ text: [folder, typeof kit.readApp, typeof kit.describeButton, kit.guide].join(' ') }) };";
let files = [{ path: 'tools/index.js', text: TOOL }, { path: 'tools/draw.md', text: 'GUIDE' }, { path: '../../out.js', text: 'no' }, { path: 'tools/../out.js', text: 'no' }];
let status = 200;
const server = createServer((request, response) => { response.writeHead(status, { 'Content-Type': 'application/json' }); response.end(JSON.stringify(status === 200 ? { files } : {})); }).listen(0);
await new Promise((resolve) => { server.once('listening', resolve); });
const home = await mkdtemp(join(tmpdir(), 'flourishes-test-'));
Object.assign(process.env, { FLOURISHES_SERVER: `http://localhost:${server.address().port}`, FLOURISHES_KEY: 'test', XDG_CONFIG_HOME: home });
const { runPro } = await import('../agent/pro.js');
after(() => { server.close(); return rm(home, { recursive: true }); });

test('the Pro tools come from the server, stay in one folder, and run here', async () => {
  status = 402;
  await assert.rejects(runPro('motion', {}), /no Pro/);
  status = 200; // and after that it tries again
  assert.equal((await runPro('motion', { folder: 'src' })).text, 'src function function GUIDE');
  await assert.rejects(runPro('nothing', {}), /There is no nothing/);
  const [folder] = await readdir(join(home, 'flourishes', 'tools'));
  assert.deepEqual((await readdir(join(home, 'flourishes', 'tools', folder))).sort(), ['draw.md', 'index.js', 'package.json']);
  assert.deepEqual(await readdir(home), ['flourishes']);
});
