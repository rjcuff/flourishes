import { during, hop, spring } from '../engine/motion.js';
import { circle, cut, line, move, solid, weigh } from '../engine/shapes.js';

const TEETH = Array.from({ length: 8 }, (_, i) => {
  const [x, y] = [Math.sin((i * Math.PI) / 4), Math.cos((i * Math.PI) / 4)];
  return `M${(32 + 13 * x).toFixed(2)} ${(32 + 13 * y).toFixed(2)}L${(32 + 19.3 * x).toFixed(2)} ${(32 + 19.3 * y).toFixed(2)}`;
}).join('');

// Turns back a little, then two teeth on, and clicks.
export const adjusted = {
  name: 'adjusted', color: '#5f9fc4', length: 1200, impact: 200,
  sounds: [[0, 'wind', 0.5, 10], [110, 'wind', 0.6, 0], [195, 'notch', 0.9, 20]],
  draw(time, id) {
    const back = 16 * during(time, 0, 80, 'out');
    // A wheel with eight teeth looks the same after two of them, so it can stay there.
    const turn = time < 80 ? -back : -16 + 106 * spring(time - 80, 1.7, 0.42);
    return `<g ${move(weigh(time, { hit: 80, size: 0.06, turn: 0 }))}>${cut(id, `<g ${move({ turn: time >= 1150 ? 0 : turn })}>${solid(circle(32, 32, 16.5))}${line(TEETH, { width: 8 })}</g>`, `<g ${move({ wide: 1 + 0.25 * hop(time, 195, 270, 460) })}>${solid(circle(32, 32, 6.5))}</g>`)}</g>`;
  },
};
