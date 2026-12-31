import { clamp, during, hop, mix } from '../engine/motion.js';
import { circle, cut, line, move, solid, weigh } from '../engine/shapes.js';

// Two knobs slide past each other, one a little later than the other.
export const filtered = {
  name: 'filtered', color: '#a274ff', length: 850, impact: 60, keeps: true, toggles: true,
  sounds: [[55, 'tick', 0.8, 12], [150, 'notch', 0.7, 18]],
  draw(time, id, fill) {
    const back = during(time, 0, 60, 'out') - during(time, 60, 120);
    const over = 4 * (time < 170 ? 0 : hop(time, 170, 270, 520));
    const late = clamp(1.35 * fill - 0.35);
    const top = mix(24, 40, clamp(1.35 * fill)) - 4 * back + over;
    const low = mix(40, 24, late) + 4 * back - over;
    const press = 1 + 0.2 * hop(time, 60, 140, 320);
    const knob = (x, y, radius) => `<g ${move({ x: x - 32, wide: press, from: [32, y] })}>${solid(circle(32, y, radius))}</g>`;
    return `<g ${move(weigh(time, { hit: 60, size: 0.06, turn: 0 }))}>${cut(id, line('M10 21.500h44M10 42.500h44'), knob(top, 21.5, 11.5) + knob(low, 42.5, 11.5)) + knob(top, 21.5, 7.5) + knob(low, 42.5, 7.5)}</g>`;
  },
};
