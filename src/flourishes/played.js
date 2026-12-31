import { during, hit, mix } from '../engine/motion.js';
import { move, solid, weigh } from '../engine/shapes.js';

// The left and the right half of both signs, corner by corner.
const HALVES = [
  [[[20, 14], [34, 22.5], [34, 41.5], [20, 50]], [[18, 15], [25, 15], [25, 49], [18, 49]]],
  [[[34, 22.5], [49, 32], [49, 32], [34, 41.5]], [[39, 15], [46, 15], [46, 49], [39, 49]]],
];

// Play comes apart into the two bars of pause.
export const played = {
  name: 'played', color: '#1fb978', length: 950, impact: 30, keeps: true, toggles: true,
  sounds: [[0, 'tap', 0.4, 0], [35, 'on', 0.7, 18]],
  draw(time, id, fill) {
    const open = during(fill, 0, 1);
    const give = fill * hit(time - 120, 2.8, 0.26) * (1 - during(time, 550, 900));
    const halves = HALVES.map(([play, pause]) => `M${play.map(([x, y], i) => `${mix(x, pause[i][0], open).toFixed(2)} ${mix(y, pause[i][1], open).toFixed(2)}`).join('L')}z`);
    return `<g ${move(weigh(time, { hit: 80, size: 0.11, turn: 4 }))}><g ${move({ turn: 0 })}>${halves.map((half) => solid(half, { corner: 5 })).join('')}</g></g>`;
  },
};
