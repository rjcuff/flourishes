import { during, hit } from '../engine/motion.js';
import { line, move, solid } from '../engine/shapes.js';

const STEAM = ['M21.5 19.5c-3.6-3.6 3.6-6.4 0-10.5', 'M34.5 19.5c-3.6-3.6 3.6-6.4 0-10.5'];

// The cup tips, the old steam floats off, and fresh steam curls up.
export const brewed = {
  name: 'brewed', color: '#c98650', length: 1350, impact: 40,
  sounds: [[35, 'tap', 0.7, 14], [330, 'pop', 0.45, 8]],
  draw(time) {
    const calm = 1 - during(time, 650, 1200, 'linear');
    const rock = hit(time - 20, 1.7, 0.2) * calm;
    const steam = STEAM.map((path, i) => {
      const late = 90 * i;
      const isOld = time < 300 + late;
      const off = isOld ? during(time, 40 + late, 290 + late, 'in') : 0;
      const grow = isOld ? 1 : during(time, 330 + late, 950 + late, 'out');
      const sway = isOld ? 0 : 2 * Math.sin((time - 330 - late) / 150) * (1 - during(time, 700, 1250, 'linear'));
      return `<g ${move({ x: sway, y: -10 * off })} opacity="${(1 - off).toFixed(2)}">${line(path, { width: 4.5, draw: grow })}</g>`;
    }).join('');
    return `${steam}<g ${move({ turn: 8 * rock, from: [28, 55] })}>${line('M44 31h3.5a7 7 0 0 1 0 14H42')}${solid('M13.5 25h29a3 3 0 0 1 3 3v12.5A14.5 14.5 0 0 1 31 55h-6a14.5 14.5 0 0 1-14.5-14.5V28a3 3 0 0 1 3-3z')}</g>`;
  },
};
