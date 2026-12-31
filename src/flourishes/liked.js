import { during, hop, spring } from '../engine/motion.js';
import { line, move, solid } from '../engine/shapes.js';

const HEART = 'M32 53C20 45 10 36.5 10 25.5 10 18.3 15.4 13 22 13c4.2 0 7.8 2.2 10 5.8C34.2 15.2 37.8 13 42 13c6.6 0 12 5.3 12 12.5C54 36.5 44 45 32 53z';

// The color grows from the middle, the heart beats once, and a tiny one floats off.
export const liked = {
  name: 'liked', color: '#ff4d6d', length: 1000, impact: 40, keeps: true, toggles: true,
  sounds: [[35, 'like', 0.9, [10, 60, 20]]],
  draw(time, id, fill) {
    const beat = hop(time, 40, 200, 520);
    const settle = time < 40 ? 1 : 0.9 + 0.1 * spring(time - 40, 2, 0.5);
    const float = during(time < 800 ? time : 0, 170, 800, 'out');
    const tiny = hop(time, 170, 300, 800);
    return `<g ${move({ x: 21 + 3 * Math.sin(float * 5), y: -14 - 15 * float, wide: 0.24 * tiny, turn: 14 })} opacity="${time > 170 && time < 800 ? 0.7 : 0}">${solid(HEART)}</g>
      <g ${move({ wide: settle + 0.09 * beat, high: settle + 0.13 * beat, turn: -6 * beat, from: [32, 46] })}>${line(HEART)}<g ${move({ wide: 0.4 + 0.62 * fill })} opacity="${fill}">${solid(HEART)}</g></g>`;
  },
};
