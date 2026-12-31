import { during, hop, mix } from '../engine/motion.js';
import { box, line, move, solid, weigh } from '../engine/shapes.js';

// It runs empty, fills up in three gulps, and swells when it is full.
export const charged = {
  name: 'charged', color: '#34c759', length: 1150, impact: 145,
  sounds: [[140, 'tick', 0.6, 8], [305, 'tick', 0.7, 8], [605, 'on', 0.9, 24]],
  draw(time) {
    const empty = 1 - during(time, 0, 110, 'out');
    const gulps = [150, 310, 470].reduce((sum, start) => sum + during(time, start, start + 130, 'out'), 0) / 3;
    const level = time < 115 ? empty : gulps;
    const full = hop(time, 600, 670, 900);
    return `<g ${move(weigh(time, { hit: 110, size: 0.08, turn: 0 }))}><g ${move({ wide: 1 + 0.09 * full, high: 1 + 0.07 * full, from: [30, 32] })}>${line(box(7.5, 17.5, 42.5, 29, 9.5))}
      <g opacity="${level > 0.02 ? 1 : 0}">${solid(box(14, 24, mix(7, 29.5, level), 16, 3.5))}</g><g ${move({ x: 2 * full })}>${line('M57 28v8')}</g></g></g>`;
  },
};
