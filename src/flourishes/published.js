import { hop, spring } from '../engine/motion.js';
import { circle, cut, line, move, solid } from '../engine/shapes.js';

// Four lines go around the globe. The ones at the back are out of sight.
const drawLine = (angle) => {
  const side = 32 + 29 * Math.sin(angle);
  return `<g opacity="${Math.cos(angle) > 0 ? 1 : 0}">${line(`M32 9.5C${side.toFixed(2)} 17 ${side.toFixed(2)} 47 32 54.5`, { width: 4 })}</g>`;
};

// The world turns half around, a bit too far, and comes back.
export const published = {
  name: 'published', color: '#2f9bff', length: 1300, impact: 120,
  sounds: [[0, 'tap', 0.4, 10], [115, 'open', 0.9, 20], [470, 'tick', 0.6, 10]],
  draw(time, id) {
    const turn = time >= 1250 ? 0 : Math.PI * spring(time, 1.15, 0.72);
    const lines = [-3, -1, 1, 3].map((quarter) => drawLine((quarter * Math.PI) / 4 + turn)).join('');
    return `<g ${move({ wide: 1 + 0.04 * hop(time, 0, 180, 460) })}>${cut(id, solid(circle(32, 32, 22)), `${line('M8 32h48', { width: 4 })}${lines}`)}</g>`;
  },
};
