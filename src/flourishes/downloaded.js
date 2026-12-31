import { during, hit, hop } from '../engine/motion.js';
import { line, move } from '../engine/shapes.js';

// The arrow dives into the tray, the tray throws it back like a trampoline, twice.
export const downloaded = {
  name: 'downloaded', color: '#2fbf71', length: 1250, impact: 215,
  sounds: [[0, 'tap', 0.4, 10], [210, 'drop', 0.9, 26], [595, 'drop', 0.45, 12], [800, 'tick', 0.3, 0]],
  draw(time) {
    const calm = 1 - during(time, 800, 1200, 'linear');
    // Up for a run, down into the tray, high up, and a small one more.
    const up = 10 * hop(time, 0, 115, 205) + 19 * hop(time, 270, 430, 590) + 6 * hop(time, 640, 710, 790);
    const deep = 9 * hop(time, 195, 235, 275) + 5 * hop(time, 585, 615, 645);
    const flat = hop(time, 205, 235, 290) + 0.6 * hop(time, 588, 615, 660);
    const fast = hop(time, 130, 195, 212) + hop(time, 480, 575, 592);
    const sag = (8 * hit(time - 205, 4.2, 0.2) + 5 * hit(time - 590, 4.2, 0.22)) * calm;
    const ends = -0.45 * sag;
    return `<g ${move({ y: deep - up, wide: 1 + 0.2 * flat - 0.1 * fast, high: 1 - 0.24 * flat + 0.14 * fast, from: [32, 38] })}>${line('M32 11v26M21.5 27.5 32 38l10.5-10.5')}</g>
      ${line(`M${(11.5 + 0.3 * sag).toFixed(2)} ${(40 + ends).toFixed(2)}V46.5a7 7 0 0 0 7 7Q32 ${(53.5 + 1.7 * sag).toFixed(2)} 45.5 53.5a7 7 0 0 0 7-7L${(52.5 - 0.3 * sag).toFixed(2)} ${(40 + ends).toFixed(2)}`)}`;
  },
};
