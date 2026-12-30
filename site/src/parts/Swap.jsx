import { useState } from 'react';

// What was there before the last change, so it can leave while the new one comes in.
export function useTurn(value) {
  const [pair, setPair] = useState({ now: value, old: null, turn: 0 });
  if (pair.now !== value) setPair({ now: value, old: pair.now, turn: pair.turn + 1 });
  return pair;
}

// A line of text that turns into the next. Both stand where they belong from the start, and only fade and
// slide. The width of a line never moves: text jumps from pixel to pixel when it has to follow one.
export function Swap({ children: text, way = 1, wait = 0 }) {
  const { now, old, turn } = useTurn(text);
  return (
    <span className="swap" style={{ '--way': way, '--wait': `${wait}ms` }}>
      {turn > 0 && <span key={`old ${turn}`} className="swap-old">{old}</span>}
      <span key={turn} className={turn > 0 ? 'swap-new' : 'swap-still'}>{now}</span>
    </span>
  );
}
