import { during, hop } from '../engine/motion.js';
import { TONE, line, move, solid, weigh } from '../engine/shapes.js';

const LINE = 'M12 54h40';

// The pencil writes a line, and goes back to where it was.
export const edited = {
  name: 'edited', color: '#a06bff', length: 1150, impact: 90,
  sounds: [[0, 'tap', 0.4, 10], [85, 'tick', 0.8, 10], [300, 'tick', 0.5, 10]],
  draw(time) {
    const down = during(time, 0, 90, 'inOut') * (1 - during(time, 400, 640));
    const across = during(time, 90, 380) * (1 - during(time, 400, 700));
    const shake = Math.sin(time / 28) * hop(time, 90, 200, 380);
    // The old line goes, and a new one is written.
    const drawn = time < 80 ? 1 - during(time, 0, 70, 'out') : during(time, 90, 380);
    return `<g ${move(weigh(time, { hit: 90, size: 0.05, turn: 0 }))}><g opacity="${TONE + (1 - TONE) * hop(time, 60, 200, 1000)}">${line(LINE, { draw: drawn })}</g>
      <g ${move({ x: 32 * across - 2 * down, y: 4 * down + 1.2 * shake, turn: -10 * down + 6 * shake, from: [16, 47] })}>${solid('M17.5 36.5 38.8 15.2a5.5 5.5 0 0 1 7.8 0l1.2 1.2a5.5 5.5 0 0 1 0 7.8L26.5 45.5l-10.6 1.6z', { corner: 4 })}</g></g>`;
  },
};
