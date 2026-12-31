import { during, hit, hop, mix } from '../engine/motion.js';
import { box, circle, cut, line, move, solid } from '../engine/shapes.js';

// The shackle flies up and swings open, slams home, and the key turns.
export const locked = {
  name: 'locked', color: '#0ea5c6', length: 1150, impact: 330,
  sounds: [[0, 'unlock', 0.4, 10], [325, 'lock', 0.9, [10, 14, 45]], [500, 'tick', 0.5, 0]],
  draw(time, id) {
    const shut = 1 - during(time, 240, 330, 'in');
    const up = during(time, 0, 130, 'out') * shut;
    const swing = during(time, 40, 190, 'out') * (1 - during(time, 190, 285, 'inOut'));
    const slam = hop(time, 326, 365, 520);
    const shiver = 3.2 * hit(time - 330, 7, 0.16);
    const turn = -90 * during(time, 0, 120, 'out') * (1 - during(time, 420, 520, 'inOut')) + 12 * hit(time - 510, 5, 0.25);
    const key = `${solid(circle(32, 38, 3.6))}${line('M32 39v5.5', { width: 4 })}`;
    return `<g ${move({ x: shiver, wide: 1 + 0.09 * slam, high: 1 - 0.13 * slam + 0.05 * up, from: [32, 55] })}><g ${move({ y: mix(0, -9, up) + 2 * slam, turn: -24 * swing, from: [21, 30] })}>${line('M21 31V20.5a11 11 0 0 1 22 0V31', { width: 5.5 })}</g>
      ${cut(id, solid(box(11.5, 27, 41, 28, 8)), `<g ${move({ turn, from: [32, 40.5] })}>${key}</g>`)}</g>`;
  },
};
