import { during, hop, mix, spring } from '../engine/motion.js';
import { circle, cut, line, move, solid, weigh } from '../engine/shapes.js';

const MOUTH = [30, 34];
const PIECES = [
  { late: 0, at: [38, 25], draw: () => line('M35.5 29.5c5.5-1.5 1.5-7.5 7-9.5') },
  { late: 25, at: [25, 15], draw: () => solid(circle(25, 15, 3.4)) },
  { late: 15, at: [51.5, 38], draw: () => solid(circle(51.5, 38, 3.4)) },
  { late: 45, at: [50.5, 14], draw: () => line('M48.5 16l4-4', { width: 6 }) },
];

// The popper kicks back, and everything in it finds a place in the air.
export const celebrated = {
  name: 'celebrated', color: '#ff5fa2', length: 1450, impact: 110, keeps: true,
  sounds: [[0, 'tap', 0.4, 0], [105, 'snap', 1, 26], [150, 'success', 0.7, [10, 60, 12]]],
  draw(time, id) {
    const kick = hop(time, 100, 150, 420) - 0.6 * hop(time, 0, 60, 110);
    const pieces = PIECES.map(({ late, at: [x, y], draw }) => {
      const out = time < 105 ? 1 - during(time, 0, 80, 'in') : spring(time - 105 - late, 1.7, 0.36);
      const isIn = time >= 80 && time < 108 + late;
      return `<g opacity="${isIn ? 0 : 1}" ${move({ x: mix(MOUTH[0] - x, 0, out), y: mix(MOUTH[1] - y, 0, out), turn: time < 105 ? 0 : mix(-110, 0, out), wide: Math.max(0.2, Math.min(1.15, out)), from: [x, y] })}>${draw()}</g>`;
    });
    return `<g ${move(weigh(time, { hit: 105, size: 0.1, turn: 0 }))}>${pieces.join('')}<g ${move({ x: -3 * kick, y: 3 * kick, turn: -8 * kick, wide: 1 + 0.12 * kick, from: [12, 52] })}>${cut(id, solid('M22.5 28 36 41.5 13.5 50.5z', { corner: 6 }), line('M17 36.5l10.5 10.5', { width: 3.5 }))}</g></g>`;
  },
};
