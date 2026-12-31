import { during, hit, hop, mix } from '../engine/motion.js';
import { cut, line, move, solid, squash, tint } from '../engine/shapes.js';

const BAG = 'M16.5 24h31a4 4 0 0 1 4 3.7l1.5 20.8a6 6 0 0 1-6 6.5H17a6 6 0 0 1-6-6.5l1.5-20.8a4 4 0 0 1 4-3.7z';
const APPLE = 'M0-5.5c2-2 8.5-1.8 8.5 4C8.5 4 5 8 2.5 8 1.2 8 1 7.3 0 7.3S-1.2 8-2.5 8C-5 8-8.5 4-8.5-1.5c0-5.8 6.5-6 8.5-4z';

// An apple falls into the bag. The bag gets short and fat, and its handle swings after it.
export const added = {
  name: 'added', color: '#f761a1', length: 1300, impact: 40,
  sounds: [[30, 'pick', 0.5, 10], [295, 'drop', 0.9, 24]],
  draw(time, id, fill) {
    const calm = 1 - during(time, 750, 1250, 'linear');
    const isFalling = time > 0 && time < 305;
    const fall = isFalling ? during(time, 30, 300, 'in') : 0;
    const gulp = -0.07 * hop(time, 20, 160, 290) + 0.15 * hop(time, 295, 355, 480) - 0.08 * hop(time, 420, 530, 670) + 0.05 * hop(time, 640, 710, 850);
    const swing = hit(time - 320, 2.6, 0.2) * calm;
    const apple = { x: 32 + 1.5 * Math.sin(5 * fall), y: mix(-10, 38, fall), turn: mix(-50, 25, fall), from: [0, 0] };
    const smile = `M23.5 33.5c0 ${(10 + 30 * Math.max(0, gulp)).toFixed(2)} 17 ${(10 + 30 * Math.max(0, gulp)).toFixed(2)} 17 0`;
    return `<g ${move(squash(gulp))}><g ${move({ y: 14 * Math.max(0, gulp), turn: 9 * swing, from: [32, 26] })}>${line('M22.5 26v-6.5a9.5 9.5 0 0 1 19 0V26', { width: 5, color: tint('#c93a78', fill) })}</g></g>
      <g opacity="${isFalling ? Math.min(1, time / 50).toFixed(2) : 0}"><g ${move(apple)}>${solid(APPLE, { color: '#ff4b4b' })}${line('M.5-6.5C.5-9 1.5-10.5 3.5-11', { width: 2.4, color: '#38b26a' })}</g></g>
      <g ${move({ ...squash(gulp), turn: 3 * swing })}>${cut(id, solid(BAG), line(smile, { width: 4.5 }))}<g opacity="${fill.toFixed(2)}">${line(smile, { width: 4.5, color: '#fff' })}</g></g>`;
  },
};
