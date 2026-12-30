import { playSound } from 'flourishes';
import { useId } from 'react';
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

export function Price({ plan }) {
  const { price, per, note } = PLANS.find(({ id }) => id === plan);
  return (
    <div className="price">
      <p aria-live="polite"><b key={price}>{price}</b> <span key={per}>{per}</span></p>
      <p className="note" key={note}>{note}</p>
    </div>
  );
}

// A form and not a link, so nothing can start a purchase by only loading an address.
export function BuyButton({ plan, children }) {
  return <form action="/api/buy" method="post"><input type="hidden" name="plan" value={plan} /><button className="button big-button">{children}</button></form>;
}
