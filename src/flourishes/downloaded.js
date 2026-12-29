import { during, hop, mix, spring } from '../engine/motion.js';
import { line, move } from '../engine/shapes.js';

// The arrow falls into the tray, and the tray gives a little.
export const downloaded = {
  name: 'downloaded', color: '#2fbf71', length: 1050, impact: 170,
  sounds: [[0, 'tap', 0.4, 10], [165, 'drop', 0.9, 26]],
  draw(time) {
    const lift = during(time, 0, 80, 'out') * (1 - during(time, 80, 170, 'in'));
    const isNew = time > 330;
    const y = isNew ? mix(-14, 0, spring(time - 330, 2.4, 0.7)) : -5 * lift + 9 * during(time, 100, 175, 'in');
    const seen = isNew ? during(time, 330, 440, 'out') : 1 - during(time, 230, 320, 'out');
    const give = hop(time, 168, 215, 420);
    return `<g ${move({ y })} opacity="${seen}">${line('M32 11v26M21.5 27.5 32 38l10.5-10.5')}</g>
      <g ${move({ y: 3 * give })}>${line(`M11.5 40v6.5a7 7 0 0 0 7 7h27a7 7 0 0 0 7-7V40`)}</g>`;
  },
};
