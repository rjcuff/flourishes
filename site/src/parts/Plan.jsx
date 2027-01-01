import { track } from '@vercel/analytics';
import { playSound } from 'flourishes';
import { useId, useLayoutEffect, useRef } from 'react';
import { PRO_SERVER } from '../project.js';
import { PLANS } from './plans.js';
import { Swap, useTurn } from './Swap.jsx';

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

const Parts = ({ plan: { price, per }, state }) => (
  <span className={`price-parts swap-${state}`}>
    <b>{[...price.slice(1)].map((digit, i) => <span key={i} style={{ '--wait': `${i * 35}ms` }}>{digit}</span>)}</b>
    <span style={{ '--wait': '60ms' }}>{per}</span>
  </span>
);

export function Price({ plan }) {
  const at = PLANS.findIndex(({ id }) => id === plan);
  const { now, old, turn } = useTurn(at);
  const { price, per, note } = PLANS[now];
  const way = old === null || now > old ? 1 : -1;
  // In the middle of a card a wider price starts further to the left. So the whole line slides there, as one picture.
  const line = useRef(null);
  const place = useRef(null);
  useLayoutEffect(() => {
    const { left, width } = line.current.parentElement.getBoundingClientRect();
    const read = () => line.current.firstChild.getBoundingClientRect().left - left - width / 2;
    const seen = read();
    for (const animation of line.current.getAnimations()) animation.cancel();
    const end = read();
    const start = (place.current ?? end) + seen - end; // it may still be on its way
    place.current = end;
    if (Math.abs(start - end) < 0.5 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    line.current.animate([{ transform: `translateX(${start - end}px)` }, { transform: 'none' }], { duration: 320, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' });
  }, [turn]);
  return (
    <div className="price">
      <p className="hidden-text" aria-live="polite">{price} {per}. {note}</p>
      <p ref={line} className="price-line" aria-hidden="true" style={{ '--way': way }}>
        <b>$</b>
        <span className="price-turn">
          {turn > 0 && <Parts key={`old ${turn}`} plan={PLANS[old]} state="old" />}
          <Parts key={turn} plan={PLANS[now]} state={turn > 0 ? 'new' : 'still'} />
        </span>
      </p>
      <p className="note" aria-hidden="true"><Swap way={way} wait={85}>{note}</Swap></p>
    </div>
  );
}

// Counts the press and the plan, nothing about who it was. The browser still sends it while the page goes away, and buying never waits for it.
const countPress = (plan) => { try { track('Get Pro', { plan }); } catch { /* buying matters more */ } };

// A form and not a link, so nothing can start a purchase by only loading an address.
export function BuyButton({ plan, children }) {
  return <form onSubmit={() => countPress(plan)} action={`${PRO_SERVER}/api/buy`} method="post"><input type="hidden" name="plan" value={plan} /><button className="button big-button">{children}</button></form>;
}
