import { during, hit, hop, mix, spring } from '../engine/motion.js';
import { box, cut, line, move, solid } from '../engine/shapes.js';

const STAR = 'M0-9l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L0 4.8l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z';

// The lid flips open, a star on a spring jumps out and wobbles, and goes back in.
export const gifted = {
  name: 'gifted', color: '#ff5d7e', length: 1550, impact: 110, keeps: true,
  sounds: [[0, 'pick', 0.5, 10], [105, 'pop', 0.9, 20], [330, 'success', 0.4, 0], [1125, 'close', 0.8, 24]],
  draw(time, id) {
    const shake = 3.4 * Math.sin(time / 13) * during(time, 0, 30) * (1 - during(time, 70, 110));
    const shut = during(time, 1000, 1130, 'in');
    const open = spring(time - 105, 2, 0.42) * (1 - shut) + 0.12 * hop(time, 1130, 1185, 1250);
    const out = spring(time - 110, 2.2, 0.3) * (1 - during(time, 880, 1040, 'inOut'));
    const lean = 9 * hit(time - 150, 1.9, 0.12) * (1 - during(time, 700, 960, 'linear'));
    const kick = 0.13 * hit(time - 105, 3.6, 0.35) + 0.09 * hop(time, 1128, 1165, 1320);
    const [top, bottom] = [mix(40, 7, out), 44];
    // Six bends from the bottom of the box to the star, and all of them lean.
    const coil = Array.from({ length: 7 }, (_, i) => {
      const share = i / 6;
      return `${(32 + lean * share ** 2 + (i % 6 === 0 ? 0 : i % 2 ? 5.5 : -5.5)).toFixed(2)} ${mix(bottom, top, share).toFixed(2)}`;
    }).join('L');
    const isThere = time > 100 && time < 1045;
    return `<g ${move({ x: shake, wide: 1 + kick, high: 1 - kick, from: [32, 55] })}>
      <clipPath id="${id}-out"><path d="M-20-40H84V33.5H-20z"/></clipPath><g clip-path="url(#${id}-out)" opacity="${isThere ? 1 : 0}"><g opacity=".5">${line(`M${coil}`, { width: 3 })}</g><g ${move({ x: 32 + lean, y: top - 2, turn: 2 * lean, wide: isThere ? 1.15 : 0, from: [0, 0] })}>${solid(STAR, { corner: 3, color: '#ffc53d' })}</g></g>
      ${cut(`${id}-box`, solid('M13 33.5h38V48a7 7 0 0 1-7 7H20a7 7 0 0 1-7-7z'), line('M32 30v28', { width: 4.5 }))}
      <g ${move({ y: -3 * open, x: 4 * open, turn: 64 * open, from: [52, 29] })}>
        <g ${move({ wide: 1 + 0.2 * hop(time, 1135, 1200, 1400), from: [32, 19] })}>${line('M32 19c-3.5-8.5-12.5-10-12.5-4.5 0 3.5 5 4.5 12.5 4.5zM32 19c3.5-8.5 12.5-10 12.5-4.5 0 3.5-5 4.5-12.5 4.5z', { width: 4.5 })}</g>
        ${cut(`${id}-lid`, solid(box(9.5, 20, 45, 10.5, 4)), line('M32 18v15', { width: 4.5 }))}</g></g>`;
  },
};
