import { during, hop, mix } from '../engine/motion.js';
import { line, move, solid } from '../engine/shapes.js';

const GLASS = 'M19.5 11.5v5.5c0 7.5 9.5 10 9.5 15s-9.5 7.5-9.5 15v5.5M44.5 11.5v5.5c0 7.5-9.5 10-9.5 15s9.5 7.5 9.5 15v5.5';
const INSIDE = 'M19.5 11v6c0 7.5 9.5 10 9.5 15s-9.5 7.5-9.5 15v6h25v-6c0-7.5-9.5-10-9.5-15s9.5-7.5 9.5-15v-6z';
const SAND = 13; // how high it stands

// It is turned over, and the sand runs through.
export const waited = {
  name: 'waited', color: '#e0a13a', length: 1500, impact: 30,
  sounds: [[20, 'wind', 0.5, 10], [325, 'drop', 0.8, 20]],
  draw(time, id) {
    const isBack = time >= 1450; // upside down it looks the same
    const at = isBack ? 0 : time;
    const turn = -14 * hop(at, 0, 90, 170) + 180 * during(at, 90, 330, 'inOut') + 9 * hop(at, 325, 390, 540);
    const slide = during(at, 180, 330, 'in');
    const run = during(at, 360, 1350);
    const from = mix(52 - SAND, 32, slide);
    return `<clipPath id="${id}-glass"><path d="${INSIDE}"/></clipPath><g ${move({ turn, wide: 1 + 0.05 * hop(at, 325, 370, 520) })}>
      <g clip-path="url(#${id}-glass)">${solid(`M15 ${from.toFixed(2)}h34v${(SAND * (1 - run)).toFixed(2)}H15z`)}${solid(`M15 12h34v${(SAND * run).toFixed(2)}H15z`)}</g>
      ${line(GLASS, { width: 4.5 })}${line('M15.5 11h33M15.5 53h33', { width: 5.5 })}</g>`;
  },
};
