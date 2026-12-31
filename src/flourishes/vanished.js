import { during, hop } from '../engine/motion.js';
import { cut, move, solid } from '../engine/shapes.js';

const EYES = 'M25.5 24.5a3.3 4.3 0 1 1 0 8.6a3.3 4.3 0 1 1 0-8.6zM38.5 24.5a3.3 4.3 0 1 1 0 8.6a3.3 4.3 0 1 1 0-8.6z';

// The ghost floats up, fades until you can barely see it, and comes back.
export const vanished = {
  name: 'vanished', color: '#a99bff', length: 1450, impact: 40,
  sounds: [[30, 'pick', 0.5, 12], [860, 'pop', 0.5, 10]],
  draw(time, id) {
    const up = during(time, 0, 480, 'out') * (1 - during(time, 760, 1150));
    const gone = during(time, 200, 520) * (1 - during(time, 740, 900));
    const sway = Math.sin(time / 130) * during(time, 0, 150) * (1 - during(time, 800, 1300));
    const [a, b, c] = [2.5 * sway, -2.5 * sway, 2.5 * sway].map((value) => Number(value.toFixed(2)));
    const body = `M13.5 28.5a18.5 18.5 0 0 1 37 0V${52 + a}C47 ${56 + a} 44.5 ${48 + b} 41 ${48.5 + b}S35.5 ${54.5 + c} 32 ${54.5 + c}S26.5 ${48.5 + b} 23 ${48.5 + b}S17 ${56 + a} 13.5 ${52 + a}z`;
    return `<g ${move({ x: 2.2 * sway, y: -6 * up, turn: 4 * sway, wide: 1 + 0.03 * hop(time, 860, 940, 1100) })} opacity="${(1 - 0.82 * gone).toFixed(2)}">${cut(id, solid(body, { corner: 1.5 }), `<g ${move({ x: 1.6 * sway })}>${solid(EYES)}</g>`)}</g>`;
  },
};
