import { during, hit, spring } from '../engine/motion.js';
import { cut, move, solid } from '../engine/shapes.js';

const FLAME = 'M34.5 8.500c1.5 10 14.5 15.5 14.5 30A17 17 0 0 1 32 55.5 17 17 0 0 1 15 38.500c0-6.5 3.2-11 7-14.5 .4 3.6 1.7 5.7 4 6.500C25 21.5 28.5 13 34.5 8.500z';
const INSIDE = 'M32.5 35.500c.8 4 5.5 5.6 5.5 10.200a6 6 0 0 1-12 0c0-4 4.6-5.6 6.5-10.200z';

// Goes low, flares up, and flickers until it burns steady.
export const lit = {
  name: 'lit', color: '#ff7a1a', length: 1300, impact: 130, keeps: true,
  sounds: [[0, 'tap', 0.4, 10], [125, 'open', 1, 24], [260, 'pop', 0.6, 12]],
  draw(time, id) {
    const calm = 1 - during(time, 700, 1200, 'linear');
    const low = during(time, 0, 125, 'out');
    const up = time < 125 ? 1 - 0.18 * low : 0.82 + 0.18 * spring(time - 125, 2.8, 0.36);
    const sway = hit(time - 125, 2.4, 0.16) * calm;
    const late = hit(time - 195, 2.4, 0.16) * calm;
    return `<g ${move({ turn: 5 * sway, wide: 1 + 0.5 * (1 - up), high: up, from: [32, 55] })}>${cut(id, solid(FLAME), `<g ${move({ turn: -9 * late, high: 1 + 0.12 * late, from: [32, 52] })}>${solid(INSIDE)}</g>`)}</g>`;
  },
};
