import { hop } from '../engine/motion.js';
import { line, move } from '../engine/shapes.js';

// The arrow pulls back, and everything is where it was.
export const undone = {
  name: 'undone', color: '#8b6cff', length: 800, impact: 110,
  sounds: [[105, 'undo', 0.9, 14]],
  draw(time) {
    const pull = hop(time, 0, 120, 420);
    const late = hop(time, 50, 190, 620);
    return `<g ${move({ x: -8 * pull, turn: -14 * late, wide: 1 + 0.08 * pull, high: 1 - 0.08 * pull })}>${line('M25 14 14 25l11 11')}${line('M15 25h23a12.5 12.5 0 0 1 0 25H25')}</g>`;
  },
};
