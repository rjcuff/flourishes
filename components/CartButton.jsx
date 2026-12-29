'use client';

import { added, playSound, useFlourish, useTapBuzz } from 'flourishes';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import './CartButton.css';

const useBeforePaint = typeof window === 'undefined' ? useEffect : useLayoutEffect;

// Add to cart, and then how many.
//   <CartButton count={count} onChange={setCount} />
// Leave out count and the button remembers it by itself.
export function CartButton({ count, onChange, max = 99, label = 'Add to cart' }) {
  const [ownCount, setOwnCount] = useState(0);
  const now = count ?? ownCount;
  const isIn = now > 0;
  const [bag, player] = useFlourish(added, { size: 24 });
  const [turn, setTurn] = useState({ now, before: now });
  if (turn.now !== now) setTurn({ now, before: turn.now });

  const words = useRef(null);
  const add = useRef(null);
  const less = useRef(null);
  const more = useRef(null);
  const wasIn = useRef(isIn);
  useTapBuzz(add);
  useTapBuzz(less);
  useTapBuzz(more);

  // The words and the number start in the same place. --near moves the shorter one to the middle.
  const place = useCallback(() => {
    const box = words.current;
    const shown = box.querySelector('[data-on]');
    box.closest('.cart-button').style.setProperty('--near', `${(box.offsetWidth - shown.offsetWidth) / 2}px`);
  }, []);
  useBeforePaint(place, [now, place]);
  useEffect(() => {
    const watcher = new ResizeObserver(place);
    watcher.observe(words.current);
    return () => watcher.disconnect();
  }, [place]);

  // The button you were on is gone, so you go on to the one that took its place.
  useEffect(() => {
    if (wasIn.current === isIn) return;
    wasIn.current = isIn;
    const [from, to] = isIn ? [[add], more] : [[less, more], add];
    if (from.some(({ current }) => current === document.activeElement) || document.activeElement === document.body) to.current.focus({ preventScroll: true });
  }, [isIn]);

  function change(newCount) {
    if (newCount > max) { playSound('stop', { force: 0.6 }); return; }
    if (newCount > now) player.current.play();
    else playSound(newCount === 0 ? 'undo' : 'tap', { force: 0.7, buzz: 12 });
    setOwnCount(newCount);
    onChange?.(newCount);
  }

  const way = turn.now > turn.before ? 'up' : 'down';
  return (
    <span className="cart-button" data-in={isIn || undefined} role="group" aria-label={label}>
      <button ref={add} type="button" className="cart-add" aria-label={label} inert={isIn} onClick={() => change(1)} />
      <span className="cart-face" aria-hidden="true">
        {bag}
        <span ref={words} className="cart-words">
          <span data-on={!isIn || undefined}>{label}</span>
          <span className="cart-count" data-on={isIn || undefined}>
            {turn.before > 0 && turn.before !== turn.now && <span key={`${turn.before}-${way}-out`} className="cart-out" data-way={way}>{turn.before}</span>}
            <span key={`${turn.now}-${way}`} className={turn.before > 0 ? 'cart-new' : undefined} data-way={way}>{Math.max(1, now)}</span>
          </span>
        </span>
      </span>
      <button ref={less} type="button" className="cart-step" aria-label="One less" inert={!isIn} onClick={() => change(now - 1)}><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 10h10" /></svg></button>
      <button ref={more} type="button" className="cart-step cart-more" aria-label="One more" aria-disabled={now >= max || undefined} inert={!isIn} onClick={() => change(now + 1)}><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 10h10M10 5v10" /></svg></button>
      <span className="cart-status" role="status">{isIn ? `${now} in your cart` : ''}</span>
    </span>
  );
}
