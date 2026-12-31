import { during, hit, hop } from '../engine/motion.js';
import { line, move } from '../engine/shapes.js';

// The arrow drops into the tray, and the tray gives and pushes it back.
export const downloaded = {
  name: 'downloaded', color: '#2fbf71', length: 1000, impact: 30,
  sounds: [[0, 'tap', 0.4, 10], [225, 'drop', 0.9, 26]],
  draw(time) {
    const lift = hop(time, 0, 120, 225);
    const calm = 1 - during(time, 600, 950, 'linear');
    const sag = 5 * hit(time - 205, 2.3, 0.3) * calm;
    const tray = `M11.5 ${(40 - 0.3 * sag).toFixed(2)}V46.5a7 7 0 0 0 7 7Q32 ${(53.5 + 1.2 * sag).toFixed(2)} 45.5 53.5a7 7 0 0 0 7-7V${(40 - 0.3 * sag).toFixed(2)}`;
    return `<g ${move({ y: 1.4 * sag - 7 * lift, high: 1 + 0.06 * lift, from: [32, 38] })}>${line('M32 11v26M21.5 27.5 32 38l10.5-10.5')}</g>${line(tray)}`;
  },
};
