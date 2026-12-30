// The same sound over and over gets on your nerves. So after a few quick ones it gets softer,
// down to a third, and after a short pause it is back.
const FREE = 3; // how many in a row stay as loud as they are
const SOFTER = 0.85; // each one after that
const SOFTEST = 0.35;
const MOST = 10;
const REST = 600; // ms of quiet that make up for one

// heat is how many there were just now. Returns the new one, and how loud this one is, from SOFTEST to 1.
export function getTired(heat, sinceLast) {
  const newHeat = Math.min(MOST, Math.max(0, heat - sinceLast / REST) + 1);
  return { heat: newHeat, share: Math.max(SOFTEST, SOFTER ** Math.max(0, newHeat - FREE)) };
}
