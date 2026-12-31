import { clamp, during, hop } from '../engine/motion.js';
import { circle, cut, line, move, solid, weigh } from '../engine/shapes.js';

// Four lines go around the globe. Near the side a line gets thin and fades, so it never bites into the edge.
const drawLine = (angle) => {
  const side = (32 + 29.3 * Math.sin(angle)).toFixed(2);
  const front = Math.cos(angle); // 1 in front, 0 at the side, and less than that at the back
  return `<g opacity="${clamp((front - 0.34) / 0.32).toFixed(3)}">${line(`M32 10C${side} 10 ${side} 54 32 54`, { width: clamp(7.2 * front - 1.2, 0, 4) })}</g>`;
};

// The world turns half around, fast at first, and comes to rest.
export const published = {
  name: 'published', color: '#2f9bff', length: 1300, impact: 120,
  sounds: [[0, 'tap', 0.4, 10], [115, 'open', 0.9, 20], [470, 'tick', 0.6, 10]],
  draw(time, id) {
    const turn = time >= 1150 ? 0 : Math.PI * during(time, 0, 1150, 'out'); // half a turn looks like none
    const lines = [-3, -1, 1, 3].map((quarter) => drawLine((quarter * Math.PI) / 4 + turn)).join('');
    return `<g ${move(weigh(time, { hit: 110, size: 0.08, turn: 0 }))}><g ${move({ wide: 1 + 0.08 * hop(time, 0, 180, 520), turn: 12 * hop(time, 0, 260, 900) })}>${cut(id, solid(circle(32, 32, 22)), `${line('M8 32h48', { width: 4 })}${lines}`)}</g></g>`;
  },
};
