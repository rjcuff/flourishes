import { during, hit, hop, spring } from '../engine/motion.js';
import { circle, cut, line, move, solid, squash, tint } from '../engine/shapes.js';

const BELL = 'M32 12c-8.8 0-15 6.2-15 14.8 0 7.5-1.7 10.6-4.5 14.2-2 2.5-.4 6 2.8 6h33.4c3.2 0 4.8-3.5 2.8-6-2.8-3.6-4.5-6.7-4.5-14.2C47 18.2 40.8 12 32 12z';

// The bell is hit and swings, its clapper is late, and a red one pops up.
export const notified = {
  name: 'notified', color: '#ffab2e', length: 1500, impact: 40, keeps: true,
  sounds: [[35, 'notify', 0.9, [18, 90, 18]], [215, 'pop', 0.6, 12]],
  draw(time, id, fill) {
    const calm = 1 - during(time, 750, 1400, 'linear');
    const swing = 24 * hit(time, 1.8, 0.13) * calm;
    const late = 40 * hit(time - 90, 1.8, 0.13) * calm;
    const isAway = time > 60;
    const size = isAway ? Math.max(0, spring(time - 210, 2.4, 0.46)) : 1 - during(time, 0, 60, 'in');
    const badge = move({ wide: size, from: [47, 17] });
    return `<g ${move({ ...squash(-0.06 * hop(time, 0, 110, 330)), turn: 0 })}>
      <g ${move({ turn: late * 0.7, from: [32, 14] })}>${solid(circle(32, 50, 6), { color: tint('#e07b12', fill) })}</g>
      ${cut(id, `<g ${move({ turn: swing, from: [32, 9] })}>${solid(BELL)}${line('M32 12V9', { width: 5 })}</g>`, `<g ${badge}>${solid(circle(47, 17, 13))}</g>`)}
      <g ${badge}>${solid(circle(47, 17, 9.5), { color: tint('#ff4557', fill) })}<g opacity="${fill.toFixed(2)}">${line('M45 14.2 47.6 12.6V21.5', { width: 2.8, color: '#fff' })}</g></g></g>`;
  },
};
