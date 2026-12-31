import { clamp, during, hit, hop } from '../engine/motion.js';
import { line, move, solid } from '../engine/shapes.js';

// The ribbon hangs from its top. side is how far its end is blown away.
const getRibbon = (side) => {
  const at = (place) => (place + side).toFixed(2);
  return `M16 16a6 6 0 0 1 6-6h20a6 6 0 0 1 6 6Q48 34 ${at(48)} ${(52 - side * 0.25).toFixed(2)}L${at(32)} 41 ${at(16)} ${(52 + side * 0.25).toFixed(2)}Q16 34 16 16z`;
};

// Hops into place, its end swings out, and the color runs down.
export const saved = {
  name: 'saved', color: '#ffb224', length: 1100, impact: 180, keeps: true, toggles: true,
  sounds: [[0, 'tap', 0.4, 10], [175, 'drop', 0.9, 24]],
  draw(time, id, fill) {
    const lift = hop(time, 0, 100, 180);
    const land = hop(time, 176, 225, 420);
    const ribbon = getRibbon(5 * hit(time - 180, 1.9, 0.22) * (1 - during(time, 650, 1050, 'linear')));
    const low = time > 0 ? 6 + 58 * during(time, 180, 420, 'out') : 64;
    return `<g ${move({ y: -6 * lift, wide: 1 + 0.03 * land, high: 1 + 0.05 * lift - 0.05 * land, from: [32, 52] })}>${line(ribbon)}
      <clipPath id="${id}-ink"><rect x="0" y="0" width="64" height="${low.toFixed(2)}"/></clipPath><g clip-path="url(#${id}-ink)" opacity="${clamp(fill * 5)}">${solid(ribbon, { corner: 5 })}</g></g>`;
  },
};
