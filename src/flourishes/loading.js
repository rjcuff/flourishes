import { during, hit, mix, spring } from '../engine/motion.js';
import { circle, cut, line, move, solid } from '../engine/shapes.js';

const LAP = 780; // ms. Once round
const HIT = LAP + 150; // when the ring has filled up
const END = 2400;
const REACH = 21;

const point = (turns, reach) => `${(32 + Math.sin(turns * 2 * Math.PI) * reach).toFixed(2)} ${(32 - Math.cos(turns * 2 * Math.PI) * reach).toFixed(2)}`;

// A piece of the ring, from one place to another in full turns.
const arc = (start, size, reach = REACH) => (
  `M${point(start, reach)}A${reach} ${reach} 0 ${size > 0.5 ? 1 : 0} 1 ${point(start + Math.min(size, 0.999), reach)}`
);
const ring = `<g opacity=".25">${line(circle(32, 32, REACH))}</g>`;

function goRound(time) {
  const lap = time / LAP;
  return ring + line(arc(lap - 0.05 * Math.sin(lap * 2 * Math.PI), 0.27 + 0.16 * Math.sin(lap * Math.PI) ** 2));
}

// The arc closes into a ring, the ring fills up, and the answer is written in it.
function giveAnswer(time, id, mark) {
  const back = during(time, 2060, 2300);
  const full = during(time, LAP + 60, HIT, 'in') * (1 - back);
  const width = mix(5, REACH + 2.5, full);
  const reach = REACH + 2.5 - width / 2;
  const size = 1 - 0.06 * during(time, LAP, HIT) + (time > HIT ? 0.06 * spring(time - HIT, 3, 0.5) : 0);
  const shut = back > 0 ? mix(0.999, 0.27, back) : mix(0.27, 0.999, during(time, LAP, LAP + 90, 'out'));
  const answer = during(time, HIT, HIT + 200, 'out') * (1 - during(time, 1960, 2060, 'in'));
  return `${ring}<g ${move({ wide: size, x: mark.shakes ? 4.5 * hit(time - HIT, 5, 0.18) : 0 })}>${cut(id, line(arc(0, shut, reach), { width }), line(mark.path, { width: 5.5, draw: answer }))}</g>`;
}

const draw = (mark) => (time, id) => (time > LAP && time < 2310 ? giveAnswer(time, id, mark) : goRound(time > LAP ? 0 : time));

// Goes round for as long as it takes. Then it says how it went.
export const loading = {
  name: 'loading', color: '#2ebd63', length: END, impact: HIT, loop: [0, LAP],
  sounds: [[0, 'tap', 0.4, 10], [HIT - 5, 'success', 0.8, [12, 80, 24]]],
  draw: draw({ path: 'M22 33l7 7 13.5-14.5' }),
  // What it does instead when the promise fails.
  failed: {
    color: '#f5483b',
    sounds: [[HIT - 5, 'error', 0.9, [26, 80, 38]]],
    draw: draw({ path: 'M25 25l14 14M39 25 25 39', shakes: true }),
  },
};
