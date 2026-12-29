import { during, hop, mix, spring } from '../engine/motion.js';
import { circle, line, move, solid } from '../engine/shapes.js';

const FROM = [17, 32];
const TO = [[46, 16.5], [46, 47.5]];

// One dot reaches out to two others, one after the other.
export const shared = {
  name: 'shared', color: '#22b8cf', length: 1050, impact: 130,
  sounds: [[0, 'tap', 0.4, 10], [125, 'pop', 0.9, 18], [215, 'pop', 0.6, 12]],
  draw(time) {
    const arms = TO.map(([x, y], i) => {
      const start = 130 + 90 * i;
      const reach = time < 130 ? 1 - 0.35 * during(time, 0, 110, 'out') : mix(0.65, 1, spring(time - start + 60, 2.6, 0.5));
      const pop = hop(time, start, start + 60, start + 230);
      const end = [mix(FROM[0], x, reach), mix(FROM[1], y, reach)];
      return `${line(`M${FROM.join(' ')}L${end.map((value) => value.toFixed(2)).join(' ')}`, { width: 4.5 })}<g ${move({ wide: 1 + 0.18 * pop, from: end })}>${solid(circle(...end, 8))}</g>`;
    });
    return `${arms.join('')}<g ${move({ wide: 1 + 0.12 * hop(time, 0, 110, 260), from: FROM })}>${solid(circle(...FROM, 8.5))}</g>`;
  },
};
