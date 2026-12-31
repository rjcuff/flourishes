import { clamp, during, hop, mix, spring } from '../engine/motion.js';
import { line, move, solid } from '../engine/shapes.js';

const HEART = 'M32 53C20 45 10 36.5 10 25.5 10 18.3 15.4 13 22 13c4.2 0 7.8 2.2 10 5.8C34.2 15.2 37.8 13 42 13c6.6 0 12 5.3 12 12.5C54 36.5 44 45 32 53z';

// It fills up like a glass, the color still sloshes, and then it beats twice.
export const liked = {
  name: 'liked', color: '#ff4d6d', length: 1200, impact: 30, keeps: true, toggles: true,
  sounds: [[20, 'pop', 0.4, 8], [270, 'like', 0.9, [10, 60, 20]], [450, 'like', 0.4, 0]],
  draw(time, id, fill) {
    const level = time > 0 ? spring(time - 20, 1.7, 0.6) : 1;
    const calm = time > 0 ? 1 - during(time, 60, 900, 'out') : 0;
    const top = mix(58, 9, level);
    const wave = 7 * calm * Math.sin(time / 62);
    const beat = 0.2 * hop(time, 250, 325, 470) + 0.11 * hop(time, 440, 510, 720);
    const echo = during(time, 290, 760, 'out');
    return `<g opacity="${time > 290 ? 0.4 * (1 - echo) : 0}" ${move({ wide: 1 + 0.5 * echo })}>${solid(HEART)}</g>
      <g ${move({ wide: 1 + beat, high: 1 + 1.15 * beat, turn: -5 * hop(time, 250, 325, 520) + 4 * hop(time, 440, 510, 720), from: [32, 40] })}>${line(HEART)}
      <clipPath id="${id}-glass"><path d="${HEART}"/></clipPath><g clip-path="url(#${id}-glass)" opacity="${clamp(fill * 4)}">${solid(`M0 ${(top + wave).toFixed(2)}Q16 ${(top - 1.6 * wave - 3 * calm).toFixed(2)} 32 ${top.toFixed(2)}T64 ${(top - wave).toFixed(2)}V70H0z`)}</g></g>`;
  },
};
