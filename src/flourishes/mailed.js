import { during, hit, hop, mix, spring } from '../engine/motion.js';
import { box, circle, cut, line, move, solid, TONE } from '../engine/shapes.js';

// The flap swings up, a letter drops in, the flap shuts, and a seal is pressed on it.
export const mailed = {
  name: 'mailed', color: '#4d94ff', length: 1500, impact: 300,
  sounds: [[0, 'open', 0.5, 10], [295, 'drop', 0.7, 16], [480, 'close', 0.6, 14], [600, 'snap', 0.8, 20]],
  draw(time, id) {
    const open = Math.max(0, spring(time, 2.4, 0.6)) * (1 - during(time, 370, 480, 'in'));
    const tip = mix(37, -3, open); // over the front, and later behind it
    const isBehind = tip < 17;
    const isThere = time > 60 && time < 385;
    const fall = during(isThere ? time : 0, 110, 300, 'in');
    const gulp = 0.1 * hit(time - 295, 3.4, 0.35);
    const seal = time < 1270 ? during(time, 540, 600, 'in') : 1 - during(time, 1270, 1400, 'in');
    const stamp = hop(time, 598, 635, 780);
    const letter = `<g ${move({ y: mix(-24, 5, fall), turn: mix(-9, 0, fall), wide: isThere ? during(time, 60, 150, 'out') : 0, from: [32, 26] })}>${cut(`${id}-letter`, solid(box(15, 15, 34, 26, 4)), line('M22 23h12M22 30h20', { width: 3.5 })).replace('fill="currentColor" mask', 'fill="#ffb224" mask')}</g>`;
    return `<g ${move({ wide: 1 + gulp + 0.05 * stamp, high: 1 - gulp - 0.08 * stamp, from: [32, 52] })}>
      <g opacity="${isBehind ? TONE : 0}">${solid(`M13 20H51L32 ${Math.min(17, tip).toFixed(2)}z`, { corner: 6 })}</g>${letter}
      ${cut(id, solid(box(9, 16, 46, 35, 8)), line(`M8 17.5L29 ${Math.max(17, tip - 2).toFixed(2)}Q32 ${Math.max(17, tip + 0.6).toFixed(2)} 35 ${Math.max(17, tip - 2).toFixed(2)}L56 17.5`, { width: isBehind ? 3 : 4.5 }))}
      <g ${move({ wide: seal > 0 ? mix(2.2, 1, time < 1270 ? seal : 1) * (time < 1270 ? 1 : seal) + 0.14 * stamp : 0, from: [32, 36] })} opacity="${time < 1270 ? seal : 1}">${solid(circle(32, 36, 7), { color: '#ff4d6d' })}</g></g>`;
  },
};
