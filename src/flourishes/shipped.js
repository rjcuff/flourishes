import { during, hit, hop } from '../engine/motion.js';
import { box, circle, cut, line, move, solid, tint } from '../engine/shapes.js';

const CAB = 'M40 25h7.5a5 5 0 0 1 4.2 2.3l5 7.7a5 5 0 0 1 .8 2.7V42a4 4 0 0 1-4 4H40z';
const WINDOW = 'M44.5 29.5h2.8a2 2 0 0 1 1.7.9l2.9 4.6h-7.4z';
const WHEELS = [18.5, 46];

// It leans back, sets off, and the box on it bounces after every bump.
export const shipped = {
  name: 'shipped', color: '#ff9238', length: 1450, impact: 40,
  sounds: [[30, 'wind', 0.6, 10], [185, 'open', 0.8, 22], [420, 'tick', 0.5, 8]],
  draw(time, id, fill) {
    const calm = 1 - during(time, 850, 1400, 'linear');
    const back = during(time, 0, 150, 'out') * (1 - during(time, 160, 260, 'in'));
    const go = during(time, 180, 400, 'out') * (1 - during(time, 620, 1150));
    const nose = 7 * hit(time - 170, 1.8, 0.24) * calm;
    const bump = 3.5 * hop(time, 300, 370, 450) + 2 * hop(time, 470, 530, 600);
    const late = 5 * hop(time, 340, 430, 540) + 3 * hop(time, 545, 610, 690);
    const roll = (-5 * back + 9 * go) * 9; // as far as it drives
    const holes = WHEELS.map((x) => solid(circle(x, 48, 9))).join('');
    const wheels = WHEELS.map((x) => `<g ${move({ turn: roll, from: [x, 48] })}>${cut(`${id}-${Math.round(x)}`, solid(circle(x, 48, 6.3)), solid(circle(x, 48, 2)) + solid(circle(x, 44.6, 1))).replace('fill="currentColor" mask', `fill="${tint('#4b5a78', fill)}" mask`)}</g>`).join('');
    const puffs = [[4, 49, 3.8, 200], [-1, 45, 2.8, 270], [2, 52, 2.4, 340]].map(([x, y, size, start]) => {
      const seen = time > start && time < start + 420;
      const far = seen ? during(time, start, start + 420, 'out') : 0;
      return `<g opacity="${seen ? (0.7 * (1 - far)).toFixed(2) : 0}"><g ${move({ x: -10 * far, y: -5 * far, wide: 0.4 + far, from: [x, y] })}>${solid(circle(x, y, size), { color: '#c9c3bd' })}</g></g>`;
    }).join('');
    return `${puffs}<g ${move({ x: -5 * back + 9 * go })}><g ${move({ y: -bump, turn: -nose, from: [18, 48] })}>
      ${cut(`${id}-cab`, solid(CAB, { corner: 1 }), holes + solid(WINDOW, { corner: 1.5 })).replace('fill="currentColor" mask', `fill="${tint('#3f8cff', fill)}" mask`)}<g opacity="${fill.toFixed(2)}">${solid(WINDOW, { corner: 1.5, color: '#d6e9ff' })}</g>
      <g ${move({ y: -late * 0.6, turn: 3 * hit(time - 230, 2.2, 0.2) * calm, from: [10, 45] })}>${cut(id, solid(box(5.5, 14, 31.5, 32, 5.5)), holes + line('M14 24.5h14.5', { width: 4 }))}<g opacity="${fill.toFixed(2)}">${line('M14 24.5h14.5', { width: 4, color: '#fff' })}</g></g></g>${wheels}</g>`;
  },
};
