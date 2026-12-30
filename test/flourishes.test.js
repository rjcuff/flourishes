import assert from 'node:assert/strict';
import { test } from 'node:test';
import { checkFlourish } from '../agent/check.js';
import { COMPONENTS, getFiles } from '../agent/components.js';
import { flourishes, getSource, getUsage, names, USES } from '../agent/library.js';
import { LOGOS } from '../agent/logos.js';
import { starter } from '../agent/starter.js';
import * as logos from '../src/logos/index.js';
import { mixDrawings } from '../src/engine/mix.js';
import { createPlayer, drawFlourish, withEffect } from '../src/engine/player.js';

test('every flourish is fine', () => {
  for (const flourish of [...flourishes, starter]) assert.deepEqual(checkFlourish(flourish), [], flourish.name);
});

test('every flourish says when to use it and how', () => {
  for (const name of names) {
    assert.ok(USES[name], name);
    assert.match(getUsage(name), new RegExp(name), name);
  }
});

test('copied source only needs the package', async () => {
  for (const name of names) {
    const text = await getSource(name);
    assert.doesNotMatch(text, /\.\.\//, name);
    assert.equal(text.match(/import/g).length, 1, name);
  }
});

test('components only need react, the package and their own css', async () => {
  for (const name of Object.keys(COMPONENTS)) {
    const [{ text }] = await getFiles(name);
    const sources = [...text.matchAll(/^import .*?'(.+)';$/gm)].map(([, source]) => source);
    assert.deepEqual(sources.filter((source) => !/^(react|flourishes(\/draw)?|\.\/\w+\.css)$/.test(source)), [], name);
  }
});

test('mistakes are explained', () => {
  const problems = checkFlourish({ ...starter, color: 'red', sounds: [[10, 'quack']], draw: () => '<g x="NaN"/>' }).join('\n');
  for (const part of ['#ff4469', '"quack"', 'NaN', 'No sound is on the hit', 'Nothing moves']) assert.ok(problems.includes(part), part);
});

test('two moments mix number by number', () => {
  assert.equal(mixDrawings('<g x="0" fill="#112233"/>', '<g x="10" fill="#445566"/>', 0.5), '<g x="5" fill="#445566"/>');
  assert.equal(mixDrawings('<g x="0"/>', '<g x="10"/>', 0), '<g x="0"/>');
  assert.equal(mixDrawings('<g/>', '<path d="M1 2"/>', 0.5), '<path d="M1 2"/>');
});

test('a press lands on the button, never on a drawing that is about to be replaced', () => {
  const svg = { style: {}, innerHTML: '' };
  createPlayer(svg, Object.values(flourishes)[0], { id: 'a' });
  assert.equal(svg.style.pointerEvents, 'none');
});

test('a sound of your own takes the place of ours, and an unknown one says so', async () => {
  const { addSounds, getCue } = await import('../src/sound/ownSounds.js');
  assert.ok(getCue('tap').layers);
  const mine = { samples: [new Float32Array(8)], loudness: 0.2 };
  addSounds({ tap: mine, mine });
  assert.equal(getCue('tap'), mine);
  assert.equal(getCue('mine'), mine);
  assert.throws(() => getCue('nope'), /There is no sound "nope"/);
});

test('a logo keeps its shape and its colors, and only moves as a whole', () => {
  for (const logo of Object.values(logos)) {
    assert.deepEqual(checkFlourish(logo), [], logo.name);
    const getArt = (drawing) => drawing.slice(drawing.indexOf('>') + 1);
    const art = getArt(logo.draw(0, 'a')).split('</g><')[0];
    for (let time = 0; time <= logo.length; time += 20) {
      const drawing = drawFlourish(logo, time, 'a', time < logo.impact ? 0 : 1);
      assert.ok(getArt(drawing).startsWith(art), logo.name);
      const [, turn, wide, high] = drawing.match(/rotate\((\S+)\) scale\((\S+) (\S+)\)/);
      assert.equal(turn, '0', logo.name);
      assert.equal(wide, high, logo.name);
    }
  }
});

test('a logo can do without the effect around it', () => {
  assert.deepEqual(Object.keys(LOGOS).sort(), Object.keys(logos).sort());
  for (const logo of Object.values(logos)) {
    assert.deepEqual(checkFlourish(logo.plain), [], logo.name);
    const middle = logo.length / 3;
    assert.ok(logo.draw(middle, 'a').startsWith(logo.plain.draw(middle, 'a')), logo.name);
    assert.equal(withEffect(logo, false), logo.plain);
    assert.equal(withEffect(logo, true), logo);
  }
  const [first] = flourishes;
  assert.equal(withEffect(first, false), first);
});

test('the same sound many times in a row gets softer, and comes back', async () => {
  const { getTired } = await import('../src/sound/tired.js');
  const tap = (count, every, from = { heat: 0 }) => Array.from({ length: count }).reduce((now) => getTired(now.heat, every), from);
  assert.equal(tap(3, 200).share, 1, 'the first few are as loud as ever');
  assert.ok(tap(10, 200).share < 0.7, 'the tenth quick one is softer');
  assert.ok(tap(200, 100).share >= 0.35, 'it never goes away');
  assert.equal(tap(50, 700).share, 1, 'a calm pace changes nothing');
  assert.equal(getTired(tap(200, 100).heat, 6000).share, 1, 'back after a pause');
});
