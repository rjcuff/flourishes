import { during, hit, hop, mix } from '../engine/motion.js';
import { box, cut, line, move, solid, squash, tint } from '../engine/shapes.js';

const BIN = 'M14.5 27.5h35l-2.3 21.8a6.5 6.5 0 0 1-6.5 5.7H23.3a6.5 6.5 0 0 1-6.5-5.7z';
const BALL = 'M-1.5-7 4.5-6 7-1.5 5.8 4.5 1 7-5 5.5-7 .5-5.5-4.5z';

// Somebody throws a ball of paper. The lid gets out of the way, and the bin swallows it.
export const deleted = {
  name: 'deleted', color: '#8b6cff', length: 1400, impact: 40,
  sounds: [[30, 'open', 0.5, 10], [395, 'drop', 0.6, 14], [575, 'close', 0.9, 28]],
  draw(time, id, fill) {
    const calm = 1 - during(time, 850, 1350, 'linear');
    const open = during(time, 0, 170, 'out') * (1 - during(time, 440, 580, 'in'));
    const lid = -52 * open + 9 * hit(time - 575, 3, 0.25) * calm;
    const isFlying = time > 40 && time < 400;
    const fly = isFlying ? during(time, 40, 400, 'linear') : 0;
    const paper = { x: mix(64, 33, fly), y: mix(6, 40, fly ** 2.6) - 10 * Math.sin(Math.PI * Math.min(1, fly * 1.3)), turn: -330 * fly, from: [0, 0] };
    const gulp = 0.15 * hop(time, 395, 450, 560) - 0.09 * hop(time, 500, 590, 720) + 0.07 * hop(time, 690, 760, 900);
    return `<g opacity="${isFlying ? Math.min(1, 8 * fly).toFixed(2) : 0}"><g ${move(paper)}>${solid(BALL, { corner: 3, color: '#ffc53d' })}${line('M-3-2 1 .5 3.5-2.5M-1 3.5 1 .5', { width: 1.8, color: '#c98310' })}</g></g>
      <g ${move({ ...squash(gulp), turn: 5 * hop(time, 40, 200, 420) - 5 * hop(time, 395, 480, 680) })}>
        ${cut(id, solid(BIN, { corner: 2 }), line('M26.5 35.5 27.2 46.5M37.5 35.5 36.8 46.5', { width: 4.5 }))}
        <g opacity="${fill.toFixed(2)}">${line('M26.5 35.5 27.2 46.5M37.5 35.5 36.8 46.5', { width: 4.5, color: '#cfc2ff' })}</g>
        <g ${move({ turn: lid, y: -1.5 * open, from: [11, 21] })}>${solid(box(8.5, 16.5, 47, 7.5, 3.7), { color: tint('#6a48e8', fill) })}${line('M25.5 15v-1.5a4 4 0 0 1 4-4h5a4 4 0 0 1 4 4V15', { width: 4.5, color: tint('#6a48e8', fill) })}</g></g>`;
  },
};
