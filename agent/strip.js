import { drawFlourish } from '../src/engine/player.js';

// A film strip of a flourish: one svg with a frame for every few ms, so that an agent can look at the motion.
const FRAME = 96;
const COLUMNS = 8;

export function drawStrip(flourish, frames = 24) {
  const { name, length, impact } = flourish;
  const end = Math.min(length, flourish.loop ? length : 900);
  const times = Array.from({ length: frames }, (_, i) => Math.round((i * end) / (frames - 1)));
  const rows = Math.ceil(frames / COLUMNS);
  const cells = times.map((time, i) => {
    const isHit = Math.abs(time - impact) <= end / (frames - 1) / 2;
    return `<g transform="translate(${(i % COLUMNS) * FRAME} ${Math.floor(i / COLUMNS) * (FRAME + 20)})">
      <rect x="2" y="2" width="${FRAME - 4}" height="${FRAME + 16}" rx="8" fill="${isHit ? '#fff1c9' : '#f4f3f7'}"/>
      <svg x="16" y="20" width="64" height="64" viewBox="0 0 64 64" overflow="visible" color="#1c1b21">${drawFlourish(flourish, time, `strip${i}`, time < impact ? 0 : 1)}</svg>
      <text x="${FRAME / 2}" y="${FRAME + 11}" text-anchor="middle" font-family="sans-serif" font-size="9" fill="#6b6777">${time} ms${isHit ? ', the hit' : ''}</text></g>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${COLUMNS * FRAME}" height="${rows * (FRAME + 20)}"><title>${name}</title><rect width="100%" height="100%" fill="#fff"/>${cells.join('')}</svg>`;
}
