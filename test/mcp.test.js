import assert from 'node:assert/strict';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { LOGOS } from '../agent/logos.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';

const root = fileURLToPath(new URL('..', import.meta.url));
const client = new Client({ name: 'test', version: '1.0.0' });
await client.connect(new StdioClientTransport({ command: process.execPath, args: ['bin/flourishes.js', 'mcp'], cwd: root, env: { ...process.env, XDG_CONFIG_HOME: '/nowhere' } }));
after(() => client.close());

const call = async (name, args = {}) => (await client.callTool({ name, arguments: args })).content[0].text;

test('an agent can list, read and scan', async () => {
  const { tools } = await client.listTools();
  assert.deepEqual(tools.map(({ name }) => name), ['list_flourishes', 'get_flourish', 'list_components', 'get_component', 'list_logos', 'list_pro', 'get_pro', 'plan_feel', 'check_motion', 'switch_pack', 'draw_icon', 'look_at_icon', 'find_dead_spots']);
  assert.equal(JSON.parse(await call('list_flourishes')).length, 85);
  assert.match(await call('get_flourish', { name: 'liked' }), /isOn=\{isOn\}[\s\S]*flourishes\/draw/);
  assert.equal(JSON.parse(await call('list_components')).length, 19);
  assert.equal(JSON.parse(await call('list_logos')).logos.length, Object.keys(LOGOS).length);
  assert.match(await call('get_component', { name: 'undo-row' }), /UndoRow\.jsx[\s\S]*UndoRow\.css/);
  assert.deepEqual(Object.keys(JSON.parse(await call('list_pro')).parts), ['glass', 'arcade', 'soft', 'checkout', 'onboarding', 'upload-flow', 'streak-counter', 'level-up', 'reward-reveal', 'plan-picker', 'invite-team', 'booking', 'motion', 'pro-skill']);
  assert.match(await call('get_pro', { name: 'glass' }), /npx flourishes login/);
  assert.match(await call('check_motion', { folder: 'src' }), /npx flourishes login/);
  assert.ok(JSON.parse(await call('find_dead_spots', { folder: 'src' })).files > 10);
});
