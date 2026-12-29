import { useImperativeHandle, useMemo, useRef } from 'react';
import { CUES } from '../../../src/sound/cues.js';
import { getPattern } from '../../../src/sound/play.js';

const NUMBER = /-?\d*\.?\d+/g;
const STEP = 10; // ms
const HIGH = 40;

// How much of the drawing changes at every moment, from 0 to 1. Measured, not drawn by hand.
function measureMotion({ draw, length, impact }) {
  const drawings = Array.from({ length: Math.floor(length / STEP) + 1 }, (_, i) => draw(i * STEP, 'm', i * STEP < impact ? 0 : 1));
  const changes = drawings.slice(1).map((drawing, i) => {
    const before = drawings[i].match(NUMBER);
    const after = drawing.match(NUMBER);
    if (before.length !== after.length) return null; // a part came or went
    return Math.sqrt(after.reduce((sum, value, k) => sum + Math.min(4, Math.abs(value - before[k])), 0));
  });
  const filled = changes.map((change, i) => change ?? changes[i - 1] ?? 0);
  const smooth = filled.map((_, i) => (filled[i - 1] ?? filled[i]) * 0.25 + filled[i] * 0.5 + (filled[i + 1] ?? filled[i]) * 0.25);
  const top = Math.max(...smooth);
  return smooth.map((change) => change / top);
}

// Every buzz as [when, how long], in ms.
const getBuzzes = (sounds) => sounds.flatMap(([start, cue, force = 1, buzz = getPattern(CUES[cue].buzz, force)]) => {
  let at = start;
  return [buzz].flat().flatMap((time, i) => {
    at += time;
    return i % 2 === 0 && time > 0 ? [[at - time, time]] : [];
  });
});

// Motion, sound and haptics on one line of time. controls gets { show(time) }.
// onSeek(time) makes it possible to drag through it.
export function Timeline({ entry, controls, onSeek }) {
  const { flourish } = entry;
  const { length, sounds, color } = flourish;
  const root = useRef(null);
  const head = useRef(null);
  const curve = useMemo(() => {
    const points = measureMotion(flourish).map((share, i, all) => `${((i / (all.length - 1)) * 1000).toFixed(1)} ${(HIGH - 2 - share * (HIGH - 4)).toFixed(1)}`);
    return `M${points.join('L')}`;
  }, [flourish]);

  useImperativeHandle(controls, () => ({
    show(time) {
      head.current.style.transform = `translateX(${(time / length) * 100}%)`;
      for (const mark of root.current.querySelectorAll('[data-at]')) {
        const since = time - mark.dataset.at;
        mark.toggleAttribute('data-lit', since >= 0 && since < 170);
      }
    },
  }), [length]);

  function seek(event) {
    const { left, width } = root.current.querySelector('.track').getBoundingClientRect();
    onSeek(Math.max(0, Math.min(1, (event.clientX - left) / width)) * length);
  }
  const drag = onSeek && {
    onPointerDown(event) { event.currentTarget.setPointerCapture(event.pointerId); seek(event); },
    onPointerMove(event) { if (event.currentTarget.hasPointerCapture(event.pointerId)) seek(event); },
  };

  const place = (at) => `${(at / length) * 100}%`;

  return (
    <div ref={root} className="timeline" style={{ '--color': color }} data-drag={onSeek ? '' : undefined} {...drag}>
      <span>Motion</span>
      <div className="track">
        <svg viewBox={`0 0 1000 ${HIGH}`} preserveAspectRatio="none" aria-hidden="true"><path d={curve} vectorEffect="non-scaling-stroke" /></svg>
      </div>
      <span>Sound</span>
      <div className="track">{sounds.map(([at, cue, force = 1]) => <i key={at} data-at={at} className="sound" style={{ left: place(at), '--force': force }}><b>{cue}</b></i>)}</div>
      <span>Haptics</span>
      <div className="track">{getBuzzes(sounds).map(([at, time]) => <i key={at} data-at={at} className="buzz" style={{ left: place(at), width: place(time) }} />)}</div>
      <div className="over" aria-hidden="true">
        <div ref={head} className="head" />
      </div>
    </div>
  );
}
