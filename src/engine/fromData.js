import { during, mix, spring } from './motion.js';
import { cut, line, move, solid, TONE } from './shapes.js';

// A flourish that is only data: shapes, and where they are at which time. Shared ones are written like this,
// so that nobody runs the code of a stranger. agent/community.js checks every value in it.
const REST = { x: 0, y: 0, turn: 0, wide: 1, high: 1, seen: 1, draw: 1 };

const ease = (time, start, end, name) => {
  if (name !== 'settle') return during(time, start, end, name);
  return time >= end ? 1 : spring(((time - start) / (end - start)) * 700, 3, 0.45); // a small bounce, still at the end
};

// Every move goes on from the one before it. What it leaves out stays as it was.
function getPose(moves, time) {
  let pose = REST;
  let start = 0;
  for (const { at, ease: name = 'inOut', ...changes } of moves) {
    if (time <= start) break;
    const share = ease(time, start, at, name);
    const from = pose;
    pose = Object.fromEntries(Object.entries(from).map(([key, value]) => [key, mix(value, changes[key] ?? value, share)]));
    start = at;
  }
  return pose;
}

const drawShape = ({ shape, kind = 'solid', width = 5, corner = 0 }, draw = 1) => (
  kind === 'line' ? line(shape, { width, draw }) : solid(shape, { corner })
);

export function fromData({ parts, ...rest }) {
  return {
    ...rest,
    draw: (time, id) => parts.map(({ holes = [], moves = [], around = [32, 32], tone = false, ...part }, i) => {
      const { seen, draw, ...pose } = getPose(moves, time);
      const drawing = drawShape(part, draw);
      const opacity = Math.round(seen * (tone ? TONE : 1) * 1000) / 1000;
      return `<g ${move({ ...pose, from: around })} opacity="${opacity}">${holes.length > 0 ? cut(`${id}-${i}`, drawing, holes.map((hole) => drawShape(hole)).join('')) : drawing}</g>`;
    }).join(''),
  };
}
