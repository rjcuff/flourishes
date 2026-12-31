import { during, hop, spring } from '../engine/motion.js';
import { line, move, weigh } from '../engine/shapes.js';

// The chain is pulled tight, and clicks back together.
export const linked = {
  name: 'linked', color: '#6a7dff', length: 950, impact: 30,
  sounds: [[25, 'pick', 0.4, 10], [225, 'snap', 0.9, [12, 16, 24]]],
  draw(time) {
    const pull = during(time, 0, 150, 'out') * (1 - during(time, 160, 235, 'in'));
    const give = time < 235 ? 0 : 1 - spring(time - 235, 3, 0.36);
    const apart = 5.5 * pull - 3 * give * during(time, 235, 260);
    const thin = 1 - 0.12 * pull + 0.05 * hop(time, 235, 280, 430);
    const half = (side) => `<g ${move({ x: side * apart, high: thin })}>${line(side < 0 ? 'M27.5 21.5h-8a10.5 10.5 0 0 0 0 21h8' : 'M36.5 21.5h8a10.5 10.5 0 0 1 0 21h-8', { width: 5.5 })}</g>`;
    const reach = (8 + 0.8 * apart).toFixed(2);
    return `<g ${move(weigh(time, { hit: 150, size: 0.05, turn: 0 }))}><g ${move({ turn: -45 + 8 * give * during(time, 235, 260) })}>${half(-1)}${half(1)}${line(`M${32 - reach} 32h${2 * reach}`, { width: 5.5 })}</g></g>`;
  },
};
