// What you get with Pro: hear it, see it, and next to Free.
// Nothing in here is code from Pro. The icons are pictures of the real ones, made by the private repo.
import { addSounds, addTapBuzz, createPlayer, drawFlourish, playSound } from 'flourishes/vanilla';
import { useEffect, useId, useRef, useState } from 'react';
import { LIBRARY } from '../library.js';
import { PIECES } from '../pieceList.js';
import ARCADE from './arcadeIcons.json';
import GLASS from './glassIcons.json';
import SOFT from './softIcons.json';

// The packs, and where their pictures and sounds are.
const PACKS = { glass: { ...GLASS, title: 'Glass', files: '/pro/' }, arcade: { ...ARCADE, title: 'Arcade', files: '/pro/arcade/' }, soft: { ...SOFT, title: 'Soft', files: '/pro/soft/' } };
const FEELS = [['free', 'Free'], ...Object.entries(PACKS).map(([pack, { title }]) => [pack, title])];
const ICONS = Object.keys(GLASS.icons).map((name) => LIBRARY.find((entry) => entry.name === name));
const MIX_TIME = 110; // ms. From where it stands to the start
const STEP = 60; // ms between two icons when all of them change
const wantsLessMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Calls onChange(isVisible) when it comes into view, and when it leaves.
export function useInView(ref, onChange, options) {
  const newest = useRef(onChange);
  useEffect(() => { newest.current = onChange; });
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => newest.current(entries.at(-1).isIntersecting), options);
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);
}

// The sound of one icon from Pro, ready for playSound(`glass-${name}`).
export async function loadSound(pack, name) {
  const { loudness, buzz, starts } = PACKS[pack].icons[name];
  const file = await fetch(`${PACKS[pack].files}${name}.mp3`).then((answer) => answer.arrayBuffer());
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
  addSounds({ [`${pack}-${name}`]: { samples, sampleRate: sound.sampleRate, loudness, buzz, vary: 0 } });
}

const strips = new Map(); // glass-liked -> promise of an image
function loadStrip(pack, name) {
  const key = `${pack}-${name}`;
  if (!strips.has(key)) {
    const image = new Image();
    image.src = `${PACKS[pack].files}${name}.webp`;
    strips.set(key, image.decode().then(() => { loadSound(pack, name).catch(() => {}); return image; }));
  }
  return strips.get(key);
}

// Plays the strip of pictures of an icon in a canvas.
function createStrip(canvas, pack, name) {
  const { size, perRow, fps, icons: { [name]: { frames } } } = PACKS[pack];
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
  loadStrip(pack, name).then((image) => { sheet = image; if (!frame) show(shown); }, () => {});
  return {
    stop: () => cancelAnimationFrame(frame),
    async play({ isQuiet = false } = {}) {
      await loadStrip(pack, name);
      cancelAnimationFrame(frame);
      if (!isQuiet) { try { playSound(`${pack}-${name}`, { force: 1 }); } catch { /* it is still on its way */ } }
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

function Both({ entry, feel, turn, isNear }) {
  const { name, title, flourish } = entry;
  const button = useRef(null);
  const svg = useRef(null);
  const canvases = useRef({});
  const players = useRef({}); // free, and every pack
  const last = useRef(feel);
  const id = `both${useId().replace(/\W/g, '')}`;

  useEffect(() => {
    const all = players.current;
    all.free = createPlayer(svg.current, flourish, { id });
    const removeBuzz = addTapBuzz(button.current);
    return () => { all.free.stop(); removeBuzz(); };
  }, [flourish, id]);
  useEffect(() => {
    if (!isNear) return undefined;
    const all = players.current;
    const load = (packs) => packs.forEach((pack) => { all[pack] = createStrip(canvases.current[pack], pack, name); });
    // The one you see comes first, the others when that is done.
    const others = Object.keys(PACKS).filter((pack) => pack !== last.current);
    load(Object.keys(PACKS).filter((pack) => pack === last.current));
    const timer = setTimeout(() => load(others), 900);
    return () => { clearTimeout(timer); for (const pack of Object.keys(PACKS)) all[pack]?.stop(); };
  }, [isNear, name]);

  // After a switch the new ones show themselves, one after the other, without a sound.
  useEffect(() => {
    if (last.current === feel) return undefined;
    last.current = feel;
    if (wantsLessMotion()) return undefined;
    const timer = setTimeout(() => players.current[feel]?.play({ isQuiet: true }), turn * STEP);
    return () => clearTimeout(timer);
  }, [feel, turn]);

  return (
    <button ref={button} type="button" className="both" style={{ '--turn': turn }} aria-label={`Play ${title}, ${PACKS[feel]?.title ?? 'free'}`} onClick={() => players.current[feel]?.play()}>
      <svg ref={svg} data-on={feel === 'free' || undefined} viewBox="0 0 64 64" aria-hidden="true" dangerouslySetInnerHTML={useFirst(() => ({ __html: drawFlourish(flourish, 0, id) }))} />
      {Object.entries(PACKS).map(([pack, { size }]) => <canvas key={pack} ref={(canvas) => { canvases.current[pack] = canvas; }} data-on={feel === pack || undefined} width={size} height={size} />)}
    </button>
  );
}
// The player draws in the svg, so React has to leave it as it was.
const useFirst = (make) => useState(make)[0];

export function TwoFeels() {
  const [feel, setFeel] = useState('soft');
  const [isNear, setIsNear] = useState(false);
  const section = useRef(null);
  useInView(section, (isVisible) => { if (isVisible) setIsNear(true); }, { rootMargin: '300px' });
  return (
    <section ref={section} className="more">
      <h2>Same press, better feel</h2>
      <p className="lead">Press one. Then switch, and press it again.</p>
      <fieldset className="plan-picker feel-picker" style={{ '--at': FEELS.findIndex(([key]) => key === feel) }}>
        <legend>Which icons</legend>
        {FEELS.map(([key, title]) => <label key={key}><input type="radio" name="feel" checked={feel === key} onChange={() => { playSound('tick', { force: 0.4 }); setFeel(key); }} />{title}</label>)}
      </fieldset>
      <div className="boths">{ICONS.map((entry, i) => <Both key={entry.name} entry={entry} feel={feel} turn={i} isNear={isNear} />)}</div>
    </section>
  );
}

const ROWS = [
  ['Icons', `${LIBRARY.length}`, <>{LIBRARY.length} <b>+ 85 in each pack</b></>],
  ['Sounds', '28', <>28 <b>+ 25 in each pack</b></>],
  ['Components', `${PIECES.length} small ones`, <>{PIECES.length} <b>+ 9 big ones</b></>],
  ['Packs', 'No', <b>Glass, Arcade and Soft</b>],
  ['Haptics', 'Made for each icon', 'Made for each icon'],
  ['Skill for your agent', 'Fixes what feels dead', <b>Gives the whole app one feel</b>],
  ['MCP server', 'Finds dead spots', <b>Plans and checks your motion</b>],
  ['Icons of your own', 'In the free style', <b>In the style of a pack</b>],
  ['Menus, dialogs, tabs', 'No', <b>Move like the pack</b>],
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
