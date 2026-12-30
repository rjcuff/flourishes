import { clamp, during, hit, mix, spring } from '../engine/motion.js';
import { circle, cut, move, solid, TONE } from '../engine/shapes.js';

// Crouches, takes off, and the next one rolls onto the pad.
export const launched = {
  name: 'launched', color: '#ff6a4d', length: 1350, impact: 130, keeps: true,
  sounds: [[0, 'tap', 0.4, 10], [125, 'send', 1, [16, 30, 26]], [560, 'tick', 0.6, 10]],
  draw(time, id) {
    const crouch = during(time, 0, 120, 'out') - during(time, 120, 170, 'in');
    const isGone = time >= 330;
    const home = clamp(spring(time - 420, 1.9, 0.8));
    const y = isGone ? mix(26, 0, home) : 4 * crouch - 46 * during(time, 125, 330, 'in');
    const seen = isGone ? during(time, 420, 540, 'out') : 1 - during(time, 230, 320, 'linear');
    const fire = isGone ? home : 1 - 0.4 * crouch + 0.7 * during(time, 120, 200, 'out');
    return `<g opacity="${seen}" ${move({ turn: 45 })}><g ${move({ y, x: time < 130 ? 0.8 * hit(time, 12, 0.02) : 0 })}>
      <g opacity="${TONE}">${solid('M21.5 32 14.5 39.5v8l8.5-4zM42.5 32l7 7.5v8l-8.5-4z', { corner: 3.5 })}</g>
      ${cut(id, solid('M32 7.5c8 6 11 14 11 22.5 0 5-1.2 9.5-3 13.5H24c-1.8-4-3-8.5-3-13.5C21 21.5 24 13.5 32 7.5z', { corner: 3 }), solid(circle(32, 25.5, 4.8)))}
      <g ${move({ high: fire, from: [32, 48] })}>${solid('M28.5 49.5h7L32 57z', { corner: 3.5 })}</g></g></g>`;
  },
};
