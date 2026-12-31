import { during, hop, mix, spring } from '../engine/motion.js';
import { box, cut, line, move, solid, weigh } from '../engine/shapes.js';

// The card slides through, comes back, and its line is signed.
export const paid = {
  name: 'paid', color: '#2ebd63', length: 1300, impact: 260,
  sounds: [[0, 'pick', 0.5, 10], [120, 'tick', 0.5, 10], [255, 'success', 0.9, [14, 80, 30]]],
  draw(time, id) {
    const back = during(time, 0, 90, 'out') * (1 - during(time, 90, 170, 'in'));
    const go = during(time, 90, 200, 'in');
    const home = time < 260 ? 0 : spring(time - 200, 2.4, 0.6);
    const x = time < 200 ? -6 * back + 14 * go : mix(14, 0, time < 260 ? spring(time - 200, 2.4, 0.6) : home);
    const signed = during(time, 270, 470, 'out') * (1 - during(time, 1060, 1160, 'in'));
    const plain = 1 - during(time, 170, 250) * (1 - during(time, 1160, 1260));
    return `<g ${move(weigh(time, { hit: 255, size: 0.08, turn: 0 }))}><g ${move({ x, turn: -6 * back + 8 * hop(time, 90, 210, 500) })}>${cut(id, solid(box(8.5, 15, 47, 34, 8)), `<rect x="4" y="22.5" width="56" height="6" fill="currentColor"/><g opacity="${plain}">${line('M17.5 39.5h8', { width: 4 })}</g>${line('M34 38.5l3.5 3.5 8-8.5', { width: 4, draw: signed })}`)}</g></g>`;
  },
};
