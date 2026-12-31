import { clamp, during, hit, hop, mix } from '../engine/motion.js';
import { line, move, solid } from '../engine/shapes.js';

// The ribbon hangs from its top. side is how far the end of it is blown away, tail how deep the notch is.
const getRibbon = (side, tail, length) => {
  const end = 52 + length;
  const at = (place) => (place + side).toFixed(2);
  return `M16 16a6 6 0 0 1 6-6h20a6 6 0 0 1 6 6Q48 34 ${at(48)} ${(end - side * 0.25).toFixed(2)}L${at(32)} ${(41 + tail + length).toFixed(2)} ${at(16)} ${(end + side * 0.25).toFixed(2)}Q16 34 16 16z`;
};

// Jumps up, snaps into place, and its end swings out while the color runs down.
export const saved = {
  name: 'saved', color: '#ffb224', length: 1250, impact: 175, keeps: true, toggles: true,
  sounds: [[0, 'tap', 0.4, 10], [170, 'drop', 0.9, 24], [330, 'tick', 0.3, 0]],
  draw(time, id, fill) {
    const lift = hop(time, 0, 95, 175);
    const calm = 1 - during(time, 700, 1150, 'linear');
    const swing = 11 * hit(time - 175, 2.3, 0.16) * calm;
    const long = 9 * hop(time, 165, 205, 400) - 5 * hop(time, 30, 120, 175);
    const ribbon = getRibbon(swing, 5 * lift, long);
    const run = time > 0 ? during(time, 175, 400, 'out') : 1;
    const drop = 5 * Math.sin(Math.PI * run);
    const low = mix(6, 70, run);
    return `<g ${move({ y: -13 * lift, wide: 1 - 0.07 * lift, from: [32, 10] })}>${line(ribbon)}
      <clipPath id="${id}-ink"><path d="M-4 0H68V${low.toFixed(2)}Q50 ${(low - drop).toFixed(2)} 32 ${(low + drop).toFixed(2)}T-4 ${low.toFixed(2)}z"/></clipPath><g clip-path="url(#${id}-ink)" opacity="${clamp(fill * 5)}">${solid(ribbon, { corner: 5 })}</g></g>`;
  },
};
