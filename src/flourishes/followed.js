import { during, hop, spring } from '../engine/motion.js';
import { circle, line, move, solid } from '../engine/shapes.js';

// A nod, and the plus turns into a check.
export const followed = {
  name: 'followed', color: '#4a8dff', length: 1150, impact: 130, keeps: true, toggles: true,
  sounds: [[0, 'tap', 0.4, 10], [125, 'on', 0.9, 22]],
  draw(time, id, fill) {
    const nod = hop(time, 0, 130, 330);
    const lift = hop(time, 120, 220, 460);
    const away = 1 - fill;
    const land = time < 130 ? 1 : 0.65 + 0.35 * spring(time - 130, 2.3, 0.34);
    return `<g ${move({ high: 1 + 0.08 * lift - 0.05 * nod, from: [32, 55] })}>${solid('M9 52.5c0-8.6 6.9-15 15.5-15S40 43.9 40 52.5a2.5 2.5 0 0 1-2.5 2.5h-26A2.5 2.5 0 0 1 9 52.5z')}</g>
      <g ${move({ y: 3.5 * nod - 6 * lift })}>${solid(circle(24.5, 21.5, 11))}</g>
      <g opacity="${away}" ${move({ turn: 90 * fill, wide: 1 - 0.3 * fill, from: [49, 25] })}>${line('M49 17.5v15M41.5 25h15')}</g>
      <g ${move({ wide: land, from: [49, 25] })}>${line('M41.5 25.5l5.5 5.5 9.5-11', { draw: during(fill, 0.25, 1, 'out') })}</g>`;
  },
};
