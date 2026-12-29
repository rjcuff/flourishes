import { box, cut, hop, line, move, solid, spring } from 'flourishes/draw';

// It lifts, lands softly, and its plus leans along. Everything is on a 64 by 64 grid.
export const starter = {
  name: 'my-flourish', color: '#4a7dff', length: 1000, impact: 150,
  sounds: [[0, 'tap', 0.4, 10], [145, 'drop', 0.9, 24]],
  draw(time, id) {
    const lift = hop(time, 0, 80, 150); // 0 on the ground, 1 at the top
    const land = time < 150 ? 1 : 0.94 + 0.06 * spring(time - 150, 3, 0.5); // gives a little, and settles
    const turn = -12 * hop(time, 40, 130, 380);
    return `<g ${move({ y: -4 * lift, wide: land })}>${cut(id, solid(box(10, 10, 44, 44, 13)), `<g ${move({ turn })}>${line('M32 23v18M23 32h18')}</g>`)}</g>`;
  },
};
