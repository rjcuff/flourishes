import { during, hit, hop } from '../engine/motion.js';
import { box, circle, cut, line, move, solid, squash, tint } from '../engine/shapes.js';

const KEYHOLE = `${solid(circle(32, 38.5, 3.8))}${line('M32 40v5.5', { width: 4 })}`;

// The shackle swings wide open and slams shut. The lock feels it, and the keyhole turns.
export const locked = {
  name: 'locked', color: '#ffb02e', length: 1300, impact: 40,
  sounds: [[30, 'unlock', 0.5, 10], [395, 'lock', 0.9, [10, 14, 45]]],
  draw(time, id, fill) {
    const calm = 1 - during(time, 750, 1250, 'linear');
    const up = during(time, 0, 130, 'out') * (1 - during(time, 290, 400, 'in'));
    const swing = during(time, 70, 230, 'out') * (1 - during(time, 230, 340));
    const gulp = -0.05 * hop(time, 20, 130, 380) + 0.14 * hop(time, 395, 445, 560) - 0.06 * hop(time, 520, 610, 760);
    const turn = 90 * during(time, 400, 520, 'out') * (1 - during(time, 720, 960));
    const hole = move({ turn, from: [32, 40.5] });
    const steel = tint('#93a4bd', fill);
    return `<g ${move({ ...squash(gulp), turn: 5 * hit(time - 400, 2.6, 0.2) * calm })}><g ${move({ y: -9 * up, wide: 1 - 1.7 * swing, from: [43, 30] })}>${line('M21 32V20.5a11 11 0 0 1 22 0V32', { width: 5.8, color: steel })}</g>
      ${cut(id, solid(box(11, 27, 42, 28, 8.5)), `<g ${hole}>${KEYHOLE}</g>`)}<g opacity="${fill.toFixed(2)}"><g ${hole} color="#7a4a00">${KEYHOLE}</g></g></g>`;
  },
};
