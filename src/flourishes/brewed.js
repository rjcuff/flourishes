import { during, hit, hop, mix } from '../engine/motion.js';
import { box, circle, cut, line, move, solid, squash, tint } from '../engine/shapes.js';

const CUP = 'M13 27h32v14a13 13 0 0 1-13 13h-6a13 13 0 0 1-13-13z';
const HEART = 'M29 47.5c-4.5-2.8-7-5.2-7-8.3 0-2.2 1.6-3.7 3.6-3.7 1.4 0 2.6.7 3.4 1.9.8-1.2 2-1.9 3.4-1.9 2 0 3.6 1.5 3.6 3.7 0 3.1-2.5 5.5-7 8.3z';

// A lump of sugar drops in, the coffee splashes, and new steam comes up.
export const brewed = {
  name: 'brewed', color: '#ff7f50', length: 1500, impact: 40,
  sounds: [[30, 'pick', 0.4, 8], [265, 'drop', 0.9, 20], [560, 'pop', 0.35, 0]],
  draw(time, id, fill) {
    const calm = 1 - during(time, 800, 1400, 'linear');
    const isFalling = time > 0 && time < 280;
    const fall = isFalling ? during(time, 20, 270, 'in') : 0;
    const gulp = 0.13 * hop(time, 265, 315, 430) - 0.08 * hop(time, 390, 480, 620) + 0.04 * hop(time, 600, 660, 800);
    const steam = [[22, 0], [35, 80]].map(([x, late]) => {
      const isNew = time > 400;
      const off = isNew ? 0 : during(time, 0, 170, 'out');
      const grow = isNew ? during(time, 520 + late, 1050 + late, 'out') : 1;
      return `<g ${move({ x: isNew ? 1.6 * Math.sin((time - 520 - late) / 130) * (1 - during(time, 900, 1400, 'linear')) * during(time, 520, 620) : 0, y: -7 * off })} opacity="${(1 - off).toFixed(2)}">${line(`M${x} 19.5c-3.8-3.4 3.8-6 0-10`, { width: 4.2, draw: grow, color: tint('#e9cdb4', fill) })}</g>`;
    }).join('');
    const drops = [[-1, 20], [1, 38]].map(([side, x]) => {
      const seen = time > 270 && time < 620;
      const far = seen ? during(time, 270, 620, 'linear') : 0;
      return `<g opacity="${seen ? 1 : 0}"><g ${move({ x: x + side * 13 * far, y: 25 - 15 * (seen ? hop(time, 270, 400, 620) : 0) + 14 * far * far, wide: 1 - 0.5 * far, from: [0, 0] })}>${solid(circle(0, 0, 3), { color: '#8a5230' })}</g></g>`;
    }).join('');
    return `${steam}<g opacity="${isFalling ? Math.min(1, time / 50).toFixed(2) : 0}"><g ${move({ x: 29, y: mix(-8, 30, fall), turn: mix(-60, 60, fall), from: [0, 0] })}>${solid(box(-4.5, -4.5, 9, 9, 2.2), { color: '#fff' })}</g></g>${drops}
      <g ${move({ ...squash(gulp), turn: 6 * hit(time - 275, 1.9, 0.22) * calm })}>${line('M44 32h3a6.5 6.5 0 0 1 0 13h-4.5', { width: 4.8, color: tint('#d95d30', fill) })}${cut(id, solid(CUP, { corner: 4 }), solid(HEART))}
        <g opacity="${fill.toFixed(2)}"><g ${move({ wide: 1 + 0.3 * hop(time, 330, 420, 620), from: [29, 41] })}>${solid(HEART, { color: '#fff' })}</g></g></g>`;
  },
};
