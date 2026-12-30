import { playSound } from 'flourishes';
import { useId, useLayoutEffect, useRef, useState } from 'react';
import { PLANS } from './plans.js';

// Monthly, yearly or lifetime. The light part slides to the one you pick.
export function PlanPicker({ plan, onChange }) {
  const name = useId();
  return (
    <fieldset className="plan-picker" style={{ '--at': PLANS.findIndex(({ id }) => id === plan) }}>
      <legend>How to pay</legend>
      {PLANS.map((one) => (
        <label key={one.id}>
          <input type="radio" name={name} checked={one.id === plan} onChange={() => { playSound('tick'); onChange(one.id); }} />
          {one.name}
        </label>
      ))}
    </fieldset>
  );
}

// One piece of text that turns into the next. The old one leaves while the new one comes in from the
// other side, and the width glides along, so what stands next to it never jumps.
function Swap({ children: text, way, wait = 0 }) {
  const box = useRef(null);
  const width = useRef(null);
  const [{ now, old, turn }, setPair] = useState({ now: text, old: null, turn: 0 });
  if (now !== text) setPair({ now: text, old: now, turn: turn + 1 });
  useLayoutEffect(() => {
    // Pressed again before it was there? Then it goes on from where it is.
    const running = box.current.getAnimations();
    const start = running.length > 0 ? box.current.getBoundingClientRect().width : width.current;
    for (const animation of running) animation.cancel();
    const end = box.current.getBoundingClientRect().width;
    width.current = end;
    if (start === null || Math.abs(start - end) < 0.5 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    box.current.animate([{ width: `${start}px` }, { width: `${end}px` }], { duration: 320, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' });
  }, [turn]);
  return (
    <span ref={box} className="swap" style={{ '--way': way, '--wait': `${wait}ms` }}>
      {turn > 0 && old && <span key={`old ${turn}`} className="swap-old">{old}</span>}
      <span key={turn} className={turn > 0 ? 'swap-new' : undefined}>{now}</span>
    </span>
  );
}

export function Price({ plan }) {
  const at = PLANS.findIndex(({ id }) => id === plan);
  const [{ last, way }, setMove] = useState({ last: at, way: 1 });
  if (last !== at) setMove({ last: at, way: at > last ? 1 : -1 });
  const { price, per, note } = PLANS[at];
  const [tens, ones] = price.slice(1).padStart(2, ' ').trimEnd();
  return (
    <div className="price">
      <p className="hidden-text" aria-live="polite">{price} {per}. {note}</p>
      <p aria-hidden="true"><b>$<Swap way={way}>{tens.trim()}</Swap><Swap way={way} wait={35}>{ones}</Swap></b><Swap way={way} wait={60}>{per}</Swap></p>
      <p className="note" aria-hidden="true"><Swap way={way} wait={85}>{note}</Swap></p>
    </div>
  );
}

// A form and not a link, so nothing can start a purchase by only loading an address.
export function BuyButton({ plan, children }) {
  return <form action="/api/buy" method="post"><input type="hidden" name="plan" value={plan} /><button className="button big-button">{children}</button></form>;
}
