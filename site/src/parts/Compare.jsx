// What you get with Pro: hear it, see it, and next to Free.
// Nothing in here is code from Pro. The icons are pictures of the real ones, made by the private repo.
import { addSounds, addTapBuzz, createPlayer, drawFlourish, playSound } from 'flourishes/vanilla';
import { useEffect, useId, useRef, useState } from 'react';
import { LIBRARY } from '../library.js';
import { PIECES } from '../pieceList.js';
import GLASS from './glassIcons.json';

const PRO_FILES = '/pro/';
const ICONS = Object.keys(GLASS.icons).map((name) => LIBRARY.find((entry) => entry.name === name));
const MIX_TIME = 110; // ms. From where it stands to the start
const STEP = 60; // ms between two icons when all of them change
const wantsLessMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Calls onChange(isVisible) when it comes into view, and when it leaves.
function useInView(ref, onChange, options) {
  const newest = useRef(onChange);
  useEffect(() => { newest.current = onChange; });
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => newest.current(entries.at(-1).isIntersecting), options);
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);
}

// The sound of one icon from Pro, ready for playSound(`glass-${name}`).
async function loadSound(name) {
  const { loudness, buzz, starts } = GLASS.icons[name];
  const file = await fetch(`${PRO_FILES}${name}.mp3`).then((answer) => answer.arrayBuffer());
  const Context = window.OfflineAudioContext ?? window.webkitOfflineAudioContext;
  const sound = await new Context(2, 1, 48000).decodeAudioData(file);
  const sides = [0, 1].map((i) => sound.getChannelData(i));
  // An mp3 starts with a bit of nothing, more in one browser than in the other.
  const first = Math.max(0, sides[0].findIndex((now, i) => Math.abs(now) + Math.abs(sides[1][i]) > 0.004));
  const wait = Math.round((starts / 1000) * sound.sampleRate);
  const samples = sides.map((side) => {
    const together = new Float32Array(wait + side.length - first);
    together.set(side.subarray(first), wait);
    return together;
  });
  addSounds({ [`glass-${name}`]: { samples, sampleRate: sound.sampleRate, loudness, buzz, vary: 0 } });
}

const strips = new Map(); // name -> promise of an image
function loadStrip(name) {
  if (!strips.has(name)) {
    const image = new Image();
    image.src = `${PRO_FILES}${name}.webp`;
    strips.set(name, image.decode().then(() => { loadSound(name).catch(() => {}); return image; }));
  }
  return strips.get(name);
}

// Plays the strip of pictures of an icon in a canvas.
function createStrip(canvas, name) {
  const { size, perRow, fps, icons: { [name]: { frames } } } = GLASS;
  const pen = canvas.getContext('2d');
  let frame = 0;
  let shown = frames - 1;
  let sheet = null;
  const put = (at, share = 1) => {
    pen.globalAlpha = share;
    pen.drawImage(sheet, (at % perRow) * size, Math.floor(at / perRow) * size, size, size, 0, 0, size, size);
  };
  const show = (at, from, share = 1) => {
    pen.clearRect(0, 0, size, size);
    pen.globalCompositeOperation = 'lighter'; // two halves make one whole, so it never gets see-through on the way
    if (share < 1) put(from, 1 - share);
    put(at, share);
    pen.globalCompositeOperation = 'source-over';
    shown = at;
  };
  loadStrip(name).then((image) => { sheet = image; if (!frame) show(shown); }, () => {});
  return {
    stop: () => cancelAnimationFrame(frame),
    async play({ isQuiet = false } = {}) {
      await loadStrip(name);
      cancelAnimationFrame(frame);
      if (!isQuiet) { try { playSound(`glass-${name}`, { force: 1 }); } catch { /* it is still on its way */ } }
      if (wantsLessMotion()) { show(frames - 1); return; }
      const from = shown;
      const start = performance.now();
      const tick = (now) => {
        const time = Math.max(0, now - start);
        const at = Math.min(frames - 1, Math.floor((time / 1000) * fps));
        show(at, from, Math.min(1, time / MIX_TIME));
        frame = at < frames - 1 ? requestAnimationFrame(tick) : 0;
      };
      frame = requestAnimationFrame(tick);
    },
  };
}

function Both({ entry, isGlass, turn, isNear }) {
  const { name, title, flourish } = entry;
  const button = useRef(null);
  const svg = useRef(null);
  const canvas = useRef(null);
  const free = useRef(null);
  const glass = useRef(null);
  const id = `both${useId().replace(/\W/g, '')}`;

  useEffect(() => {
    free.current = createPlayer(svg.current, flourish, { id });
    const removeBuzz = addTapBuzz(button.current);
    return () => { free.current.stop(); removeBuzz(); };
  }, [flourish, id]);
  useEffect(() => {
    if (!isNear) return undefined;
    glass.current = createStrip(canvas.current, name);
    return () => glass.current.stop();
  }, [isNear, name]);

  // After a switch the new ones show themselves, one after the other, without a sound.
  const wasGlass = useRef(isGlass);
  useEffect(() => {
    if (wasGlass.current === isGlass) return undefined;
    wasGlass.current = isGlass;
    if (wantsLessMotion()) return undefined;
    const timer = setTimeout(() => (isGlass ? glass : free).current?.play({ isQuiet: true }), turn * STEP);
    return () => clearTimeout(timer);
  }, [isGlass, turn]);

  const play = () => (isGlass ? glass : free).current?.play();
  return (
    <button ref={button} type="button" className="both" data-glass={isGlass || undefined} style={{ '--turn': turn }} aria-label={`Play ${title}, ${isGlass ? 'Glass' : 'free'}`} onClick={play}>
      <svg ref={svg} viewBox="0 0 64 64" aria-hidden="true" dangerouslySetInnerHTML={useFirst(() => ({ __html: drawFlourish(flourish, 0, id) }))} />
      <canvas ref={canvas} width={GLASS.size} height={GLASS.size} />
    </button>
  );
}
// The player draws in the svg, so React has to leave it as it was.
const useFirst = (make) => useState(make)[0];

export function TwoFeels() {
  const [isGlass, setIsGlass] = useState(true);
  const [isNear, setIsNear] = useState(false);
  const section = useRef(null);
  useInView(section, (isVisible) => { if (isVisible) setIsNear(true); }, { rootMargin: '300px' });
  return (
    <section ref={section} className="more">
      <h2>Same press, better feel</h2>
      <p className="lead">Press one. Then switch, and press it again.</p>
      <fieldset className="plan-picker feel-picker" style={{ '--at': isGlass ? 1 : 0 }}>
        <legend>Which icons</legend>
        {['Free', 'Glass'].map((name, i) => <label key={name}><input type="radio" name="feel" checked={isGlass === Boolean(i)} onChange={() => { playSound('tick', { force: 0.4 }); setIsGlass(Boolean(i)); }} />{name}</label>)}
      </fieldset>
      <div className="boths">{ICONS.map((entry, i) => <Both key={entry.name} entry={entry} isGlass={isGlass} turn={i} isNear={isNear} />)}</div>
    </section>
  );
}

const ROWS = [
  ['Icons', `${LIBRARY.length}`, <>{LIBRARY.length} <b>+ 57 in Glass</b></>],
  ['Sounds', '28', <>28 <b>+ 25 in Glass</b></>],
  ['Components', `${PIECES.length} small ones`, <>{PIECES.length} <b>+ 3 whole flows</b></>],
  ['Haptics', 'Made for each icon', 'Made for each icon'],
  ['Skill for your agent', 'Fixes what feels dead', <b>Gives the whole app one feel</b>],
  ['MCP server', 'Free parts', <b>Free and Pro parts</b>],
  ['New packs', 'No', <b>Every one</b>],
];

export const Compare = () => (
  <section className="more">
    <h2>Free next to Pro</h2>
    {/* On a phone the rows are a grid, and then a browser forgets that it is a table. So it says so. */}
    <table className="compare" role="table">
      <thead role="rowgroup"><tr role="row"><td role="cell" /><th role="columnheader">Free</th><th role="columnheader">Pro</th></tr></thead>
      <tbody role="rowgroup">{ROWS.map(([what, free, pro]) => <tr key={what} role="row"><th role="rowheader">{what}</th><td role="cell">{free}</td><td role="cell"><span>{pro}</span></td></tr>)}</tbody>
    </table>
  </section>
);
