// The maths behind every movement. Times are in ms.

// A spring that goes from 0 to 1, a bit past it, and settles.
//   bounces  how many times a second it swings
//   grip     how soon it stops, from 0 (never) to 1 (no bounce at all)
export function spring(ms, bounces = 3, grip = 0.4) {
  if (ms <= 0) return 0;
  const time = ms / 1000;
  const speed = 2 * Math.PI * bounces;
  const rest = Math.sqrt(1 - grip * grip);
  return 1 - Math.exp(-grip * speed * time) * (Math.cos(speed * rest * time) + (grip / rest) * Math.sin(speed * rest * time));
}

// A spring that got hit: it starts at 0, swings to about 1, and comes back to 0.
export function hit(ms, bounces = 4, grip = 0.25) {
  if (ms <= 0) return 0;
  const time = ms / 1000;
  const speed = 2 * Math.PI * bounces;
  return Math.exp(-grip * speed * time) * Math.sin(speed * Math.sqrt(1 - grip * grip) * time) * (1 + grip);
}

export const clamp = (value, low = 0, high = 1) => Math.max(low, Math.min(high, value));
export const mix = (from, to, share) => from + (to - from) * share;

const EASES = {
  linear: (t) => t,
  in: (t) => t ** 2.2, // falling
  out: (t) => 1 - (1 - t) ** 3, // thrown up, or arriving
  inOut: (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2),
};

// Goes from 0 to 1 between start and end.
export const during = (time, start, end, ease = 'inOut') => EASES[ease](clamp((time - start) / (end - start)));

// Goes up from start to top, and falls back down until end.
export const hop = (time, start, top, end) => (
  time < top ? during(time, start, top, 'out') : 1 - during(time, top, end, 'in')
);
