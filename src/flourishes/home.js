import { during, hit, hop, spring } from '../engine/motion.js';
import { TONE, cut, move, solid } from '../engine/shapes.js';

const HOUSE = 'M32 13.5 50 28V47a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4V28z';
const DOOR = 'M25.5 57V43a6.5 6.5 0 0 1 13 0V57z';

// It stretches, sways, and somebody turns on the light.
export const home = {
  name: 'home', color: '#339cff', length: 1250, impact: 30,
  sounds: [[25, 'tap', 0.4, 10], [105, 'pick', 0.7, 14], [300, 'on', 0.5, 0]],
  draw(time, id) {
    const calm = 1 - during(time, 600, 1150, 'linear');
    const tall = 0.09 * hop(time, 60, 210, 430);
    const light = spring(time - 280, 2, 0.6) * (1 - during(time, 960, 1150));
    return `<g ${move({ turn: 6 * hit(time - 90, 1.7, 0.2) * calm, wide: 1 - 0.6 * tall, high: 1 + tall, from: [32, 56] })}>${cut(id, solid(HOUSE, { corner: 10 }), solid(DOOR))}
      <clipPath id="${id}-door"><path d="${DOOR}"/></clipPath><g opacity="${TONE}" clip-path="url(#${id}-door)"><g ${move({ high: Math.max(0, light), from: [32, 56] })}>${solid('M24 34h16v22H24z')}</g></g></g>`;
  },
};
