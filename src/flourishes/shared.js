import { during, hop, mix, spring } from '../engine/motion.js';
import { circle, line, move, solid, weigh } from '../engine/shapes.js';

const FROM = [17, 32];
const TO = [[46, 16.5], [46, 47.5]];

// One dot reaches out to two others, one after the other.
export const shared = {
  name: 'shared', color: '#22b8cf', length: 1200, impact: 130,
  sounds: [[0, 'tap', 0.4, 10], [125, 'pop', 0.9, 18], [215, 'pop', 0.6, 12]],
  draw(time) {
    const arms = TO.map(([x, y], i) => {
      const start = 130 + 90 * i;
      const reach = time < 130 ? 1 - 0.5 * during(time, 0, 110, 'out') : mix(0.5, 1, spring(time - start, 2.2, 0.36));
      const pop = hop(time, start, start + 60, start + 230);
      const end = [mix(FROM[0], x, reach), mix(FROM[1], y, reach)];
      return `${line(`M${FROM.join(' ')}L${end.map((value) => value.toFixed(2)).join(' ')}`, { width: 4.5 })}<g ${move({ wide: 1 + 0.25 * pop, from: end })}>${solid(circle(...end, 8))}</g>`;
    });
    return `<g ${move(weigh(time, { hit: 110, size: 0.07, turn: 4 }))}>${arms.join('')}<g ${move({ wide: 1 + 0.24 * hop(time, 0, 110, 300), from: FROM })}>${solid(circle(...FROM, 8.5))}</g></g>`;
  },
};
