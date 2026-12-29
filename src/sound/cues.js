// Every cue is one moment you hear and feel.
//
//   layers    what it sounds like. Each layer is a puff of noise or a tone that dies out:
//               noise: [low, high]  the part of the noise you hear, in Hz
//               tone: Hz            its pitch. bend: Hz is where the pitch slides to
//               at: ms              when it starts
//               rise: ms            how long it takes to get loud. Left out, it is there at once
//               slide: [low, high]  where the noise moves to, for a whoosh that goes up or down
//               fade: ms            how fast it dies out. After about 5 of these it is gone
//               level               how loud, next to the other layers
//   loudness  how loud the whole cue is, from 0 to 1
//   buzz      how long a phone vibrates, in ms. A list is buzz, pause, buzz
//
// The sounds are small plastic and metal parts: a sharp contact first, then the body it is in.
export const CUES = {
  // A finger lands on something, and lets go of it.
  press: {
    layers: [
      { noise: [500, 2600], fade: 2.2, level: 0.7 },
      { tone: 340, bend: 250, fade: 11, level: 0.8 },
    ],
    loudness: 0.2, buzz: 8,
  },
  release: {
    layers: [
      { noise: [1400, 5200], fade: 1.4, level: 0.6 },
      { tone: 620, fade: 7, level: 0.5 },
    ],
    loudness: 0.11, buzz: 6,
  },

  // One step of a slider. A notch is one of the bigger steps.
  tick: {
    layers: [
      { noise: [2600, 9000], fade: 0.9, level: 1 },
      { tone: 2350, fade: 3.2, level: 0.34 },
      { tone: 980, fade: 5, level: 0.4 },
    ],
    loudness: 0.17, buzz: 8,
  },
  notch: {
    layers: [
      { noise: [1500, 7000], fade: 1.4, level: 1 },
      { tone: 1420, fade: 7, level: 0.4 },
      { tone: 610, fade: 12, level: 0.6 },
    ],
    loudness: 0.26, buzz: 14,
  },

  // Something flips over: it lets go, and lands 13 ms later.
  on: {
    layers: [
      { noise: [2400, 8000], fade: 1, level: 0.55 },
      { at: 13, noise: [900, 6500], fade: 2.4, level: 1 },
      { at: 13, tone: 1240, fade: 10, level: 0.3 },
      { at: 13, tone: 520, fade: 20, level: 0.6 },
    ],
    loudness: 0.34, buzz: 20,
  },
  off: {
    layers: [
      { noise: [2000, 7000], fade: 1, level: 0.5 },
      { at: 13, noise: [600, 4200], fade: 2.6, level: 1 },
      { at: 13, tone: 890, fade: 9, level: 0.26 },
      { at: 13, tone: 370, fade: 22, level: 0.7 },
    ],
    loudness: 0.32, buzz: 16,
  },

  // It can go no further.
  stop: {
    layers: [
      { noise: [120, 1300], fade: 5, level: 0.8 },
      { tone: 190, bend: 120, fade: 26, level: 1 },
    ],
    loudness: 0.4, buzz: 26,
  },

  // A ratchet winding up, and the heavy bolt at the end of it.
  wind: {
    layers: [
      { noise: [1800, 7500], fade: 1.2, level: 1 },
      { tone: 1050, fade: 9, level: 0.42 },
      { tone: 1610, fade: 6, level: 0.22 },
    ],
    loudness: 0.2, buzz: 10,
  },
  lock: {
    layers: [
      { noise: [2200, 8000], fade: 1, level: 0.4 },
      { at: 24, noise: [200, 3800], fade: 6, level: 1 },
      { at: 24, tone: 150, bend: 92, fade: 48, level: 1.1 },
      { at: 24, tone: 430, fade: 30, level: 0.5 },
      { at: 24, tone: 705, fade: 22, level: 0.26 },
    ],
    loudness: 0.55, buzz: [10, 14, 45],
  },

  // A key of a keypad.
  key: {
    layers: [
      { noise: [900, 5200], fade: 1.8, level: 1 },
      { tone: 760, fade: 9, level: 0.45 },
      { tone: 300, fade: 15, level: 0.6 },
    ],
    loudness: 0.26, buzz: 10,
  },

  // No: two dull knocks, the second one lower.
  error: {
    layers: [
      { noise: [120, 1100], fade: 5, level: 0.6 },
      { tone: 208, bend: 180, fade: 30, level: 1 },
      { at: 110, noise: [120, 900], fade: 5, level: 0.6 },
      { at: 110, tone: 165, bend: 138, fade: 40, level: 1 },
    ],
    loudness: 0.42, buzz: [24, 80, 34],
  },
  // Yes: two notes of a wooden bar, the second one higher.
  success: {
    layers: [
      { noise: [700, 3200], fade: 2, level: 0.2 },
      { tone: 784, fade: 40, level: 0.8 },
      { at: 95, noise: [700, 3200], fade: 2, level: 0.2 },
      { at: 95, tone: 1175, fade: 54, level: 1 },
      { at: 95, tone: 4640, fade: 10, level: 0.12 },
    ],
    loudness: 0.26, buzz: [12, 80, 20],
  },

  // The lightest touch, for a row in a list or a menu.
  tap: {
    layers: [
      { noise: [300, 1700], fade: 1.6, level: 0.5 },
      { tone: 480, bend: 420, fade: 6, level: 1 },
    ],
    loudness: 0.13, buzz: 5,
  },
  // Something small appears.
  pop: {
    layers: [
      { noise: [900, 3000], fade: 1, level: 0.25 },
      { tone: 300, bend: 980, fade: 15, level: 1 },
    ],
    loudness: 0.24, buzz: 9,
  },
  // A heart, a star: two quick pops, the second one higher.
  like: {
    layers: [
      { noise: [900, 3000], fade: 1, level: 0.2 },
      { tone: 420, bend: 760, fade: 13, level: 0.7 },
      { at: 70, tone: 640, bend: 1270, fade: 22, level: 1 },
    ],
    loudness: 0.25, buzz: [8, 60, 16],
  },

  // You pick something up, put it down, and it jumps to its place.
  pick: {
    layers: [
      { noise: [700, 2600], fade: 1.6, level: 0.5 },
      { tone: 260, bend: 520, fade: 12, level: 1 },
      { at: 26, noise: [2500, 8000], fade: 0.8, level: 0.25 },
    ],
    loudness: 0.2, buzz: 10,
  },
  drop: {
    layers: [
      { noise: [150, 1500], fade: 4, level: 0.8 },
      { tone: 300, bend: 145, fade: 18, level: 1 },
      { at: 58, noise: [150, 1200], fade: 3, level: 0.22 },
      { at: 58, tone: 230, bend: 150, fade: 10, level: 0.26 },
    ],
    loudness: 0.36, buzz: 22,
  },
  snap: {
    layers: [
      { noise: [3000, 11000], fade: 1.1, level: 1 },
      { at: 5, noise: [1600, 8000], fade: 3.4, level: 0.8 },
      { at: 5, tone: 1900, fade: 5, level: 0.45 },
    ],
    loudness: 0.24, buzz: 12,
  },

  // The bolt of lock, going back: a heavy start, and a light click at the end.
  unlock: {
    layers: [
      { noise: [200, 2600], fade: 4, level: 0.8 },
      { tone: 170, bend: 240, fade: 24, level: 0.9 },
      { at: 62, noise: [1800, 8000], fade: 1.8, level: 1 },
      { at: 62, tone: 1120, fade: 12, level: 0.4 },
      { at: 62, tone: 560, fade: 18, level: 0.5 },
    ],
    loudness: 0.4, buzz: [26, 36, 10],
  },
  // A menu or a drawer: a short whoosh that goes up, or down.
  open: {
    layers: [
      { noise: [500, 2400], fade: 1.4, level: 0.3 },
      { rise: 55, noise: [250, 900], slide: [1400, 5200], fade: 26, level: 1 },
      { at: 40, tone: 330, bend: 495, fade: 22, level: 0.2 },
    ],
    loudness: 0.17, buzz: 10,
  },
  close: {
    layers: [
      { noise: [500, 2400], fade: 1.4, level: 0.3 },
      { rise: 22, noise: [1500, 5200], slide: [150, 600], fade: 30, level: 1 },
      { at: 72, tone: 230, bend: 165, fade: 16, level: 0.6 },
    ],
    loudness: 0.18, buzz: 12,
  },

  // A message leaves, and one comes in.
  send: {
    layers: [
      { noise: [900, 3600], fade: 1.4, level: 0.3 },
      { rise: 90, noise: [500, 1500], slide: [3500, 10000], fade: 34, level: 0.8 },
      { rise: 70, tone: 380, bend: 1150, fade: 40, level: 0.4 },
    ],
    loudness: 0.22, buzz: [8, 60, 12],
  },
  receive: {
    layers: [
      { noise: [900, 3000], fade: 1.2, level: 0.16 },
      { tone: 880, fade: 20, level: 0.8 },
      { at: 80, tone: 660, fade: 44, level: 1 },
      { at: 80, tone: 1320, fade: 16, level: 0.18 },
    ],
    loudness: 0.22, buzz: [14, 60, 14],
  },
  // A small bell.
  notify: {
    layers: [
      { noise: [3000, 9000], fade: 0.9, level: 0.25 },
      { tone: 1318, fade: 66, level: 1 },
      { tone: 2637, fade: 38, level: 0.35 },
      { tone: 3560, fade: 22, level: 0.2 },
    ],
    loudness: 0.2, buzz: [18, 90, 18],
  },
  // Careful: the same note twice, with a hard edge.
  warning: {
    layers: [
      { tone: 466, fade: 26, level: 1 },
      { tone: 1398, fade: 16, level: 0.4 },
      { at: 130, tone: 466, fade: 34, level: 1 },
      { at: 130, tone: 1398, fade: 20, level: 0.4 },
    ],
    loudness: 0.24, buzz: [30, 90, 30],
  },

  // Paper that gets crumpled, and lands in the bin.
  trash: {
    layers: [
      { noise: [1200, 6000], fade: 5, level: 0.7 },
      { at: 24, noise: [2200, 9000], fade: 4, level: 0.5 },
      { at: 43, noise: [900, 4500], fade: 6, level: 0.8 },
      { at: 71, noise: [1800, 7000], fade: 5, level: 0.45 },
      { at: 135, noise: [120, 1100], fade: 5, level: 0.8 },
      { at: 135, tone: 175, bend: 120, fade: 20, level: 0.9 },
    ],
    loudness: 0.34, buzz: [6, 20, 6, 20, 6, 60, 24],
  },
  // One step back: a note that slides down.
  undo: {
    layers: [
      { noise: [800, 3000], fade: 1.2, level: 0.25 },
      { tone: 900, bend: 300, fade: 34, level: 1 },
    ],
    loudness: 0.2, buzz: 12,
  },
  // A camera: it opens, and closes.
  shutter: {
    layers: [
      { noise: [1800, 9000], fade: 2, level: 0.9 },
      { tone: 840, fade: 6, level: 0.3 },
      { at: 34, noise: [2500, 7000], fade: 9, level: 0.18 },
      { at: 68, noise: [1000, 6500], fade: 3.4, level: 1 },
      { at: 68, tone: 520, fade: 10, level: 0.4 },
    ],
    loudness: 0.3, buzz: [10, 50, 14],
  },
};
