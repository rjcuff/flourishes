import { during, hop, mix, spring } from '../engine/motion.js';
import { circle, cut, line, move, solid, weigh } from '../engine/shapes.js';

// It shuts its eyes, and opens them with a grin.
export const reacted = {
  name: 'reacted', color: '#ffc233', length: 1150, impact: 130, keeps: true, toggles: true,
  sounds: [[0, 'tap', 0.4, 0], [125, 'like', 0.8, [12, 60, 18]]],
  draw(time, id, fill) {
    const shut = hop(time, 0, 80, 190);
    const size = time < 100 ? 1 - 0.05 * during(time, 0, 100, 'out') : 0.95 + 0.05 * spring(time - 100, 2.2, 0.3);
    const eye = (x) => `<g ${move({ high: 1 - 0.86 * shut, from: [x, 26.5] })}>${solid(circle(x, 26.5, 3.6))}</g>`;
    const half = mix(8.5, 11, fill);
    const top = mix(37, 36, fill);
    const mouth = `M${(32 - half).toFixed(2)} ${top.toFixed(2)}Q32 ${mix(46, 37.5, fill).toFixed(2)} ${(32 + half).toFixed(2)} ${top.toFixed(2)}Q32 ${mix(46, 58, fill).toFixed(2)} ${(32 - half).toFixed(2)} ${top.toFixed(2)}z`;
    return `<g ${move(weigh(time, { hit: 100, size: 0.1, turn: 0 }))}><g ${move({ wide: size, turn: -13 * hop(time, 90, 230, 560) })}>${cut(id, solid(circle(32, 32, 22)), eye(24) + eye(40) + solid(mouth, { corner: 4.5 }))}</g></g>`;
  },
};
