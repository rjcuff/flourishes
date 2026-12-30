import { during, hop, mix } from '../engine/motion.js';
import { box, cut, line, move, solid } from '../engine/shapes.js';

// The letter looks out, slides back in, and the flap shuts on it.
export const mailed = {
  name: 'mailed', color: '#4d94ff', length: 1050, impact: 230,
  sounds: [[0, 'open', 0.5, 10], [225, 'close', 0.9, 22], [300, 'tap', 0.4, 0]],
  draw(time, id) {
    const open = during(time, 0, 110, 'out') * (1 - during(time, 150, 230, 'in'));
    const dip = hop(time, 225, 280, 440);
    const point = mix(36, 23, open) + 1.5 * dip;
    return `${cut(`${id}-letter`, `<g ${move({ y: -13 * open, turn: -3 * open })}>${solid(box(16, 19, 32, 24, 5))}</g>`, solid(box(6, 13.5 + 2 * dip, 52, 42, 10)))}
      <g ${move({ y: 2 * dip, high: 1 - 0.04 * dip, from: [32, 50] })}>${cut(id, solid(box(9, 16, 46, 34, 8)), line(`M9 18.5L29 ${point.toFixed(2)}Q32 ${(point + 2.4).toFixed(2)} 35 ${point.toFixed(2)}L55 18.5`, { width: 4.5 }))}</g>`;
  },
};
