'use client';

import { deleted, playSound, useFlourish } from 'flourishes';
import { useEffect, useRef, useState } from 'react';
import './SwipeRow.css';

const OPEN = 76; // px. How far it stays open
const LID_OPEN = 170; // ms. The moment of the icon where the lid is up
const CLOSE_TIME = 220; // ms. The same as in the css

// A row in a list. Slide it to the left to see the bin, and further to throw it in.
//   <ul>{mails.map((mail) => <SwipeRow key={mail.id} name={mail.title} onDelete={() => remove(mail.id)}>…</SwipeRow>)}</ul>
// The bin is a real button, so a mouse and a keyboard can do it too.
export function SwipeRow({ name, onDelete, children }) {
  const [state, setState] = useState('shut'); // shut, open, thrown or closed
  const [bin, player] = useFlourish(deleted, { size: 24 });
  const row = useRef(null);
  const drag = useRef(null);
  const newest = useRef({});
  const isGone = state === 'thrown' || state === 'closed';
  useEffect(() => { newest.current = { onDelete }; });

  // Opening one, or pressing next to it, shuts it.
  useEffect(() => {
    if (state !== 'open') return undefined;
    const leave = (event) => { if (!row.current.contains(event.target)) setState('shut'); };
    document.addEventListener('pointerdown', leave);
    return () => document.removeEventListener('pointerdown', leave);
  }, [state]);

  const slide = (x) => row.current.style.setProperty('--x', `${x}px`);

  function throwAway() {
    if (isGone) return;
    setState('thrown');
    row.current.style.removeProperty('--x');
    player.current.play();
    setTimeout(() => setState('closed'), 760); // the lid is shut
    setTimeout(() => newest.current.onDelete?.(), 760 + CLOSE_TIME);
  }

  function start(event) {
    if (isGone || event.button !== 0) return;
    drag.current = { x: event.clientX, y: event.clientY, from: state === 'open' ? -OPEN : 0, at: performance.now(), now: 0, isFar: false, isSliding: false };
  }
  function moveTo(event) {
    const now = drag.current;
    if (!now) return;
    const x = event.clientX - now.x;
    if (!now.isSliding) {
      if (Math.abs(event.clientY - now.y) > 8 && Math.abs(event.clientY - now.y) > Math.abs(x)) { drag.current = null; return; } // that is scrolling
      if (Math.abs(x) < 6) return;
      now.isSliding = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      row.current.dataset.sliding = '';
    }
    const place = now.from + x;
    now.now = place > 0 ? place * 0.15 : place; // it does not go to the right
    slide(now.now);
    const isFar = -now.now > row.current.offsetWidth * 0.5;
    if (isFar !== now.isFar) {
      now.isFar = isFar;
      row.current.toggleAttribute('data-far', isFar);
      playSound(isFar ? 'notch' : 'tick', { force: isFar ? 0.7 : 0.4 });
    }
    // The lid follows your finger.
    player.current.seek(isFar ? LID_OPEN : LID_OPEN * 0.45 * Math.max(0, Math.min(1, (-now.now - 30) / 90)));
  }
  function end(event) {
    const now = drag.current;
    drag.current = null;
    if (!now?.isSliding) return;
    delete row.current.dataset.sliding;
    row.current.removeAttribute('data-far');
    row.current.style.removeProperty('--x');
    if (event.type === 'pointerup' && now.isFar) { throwAway(); return; }
    player.current.seek(0);
    const speed = (now.now - now.from) / (performance.now() - now.at); // px per ms
    const isOpen = event.type === 'pointerup' && (speed < -0.35 || (speed < 0.35 && now.now < -OPEN / 2));
    if (isOpen && state !== 'open') playSound('tick', { force: 0.5 });
    setState(isOpen ? 'open' : 'shut');
  }

  return (
    <li ref={row} className="swipe-row" data-state={state} inert={isGone}>
      <div className="swipe-inside">
        <button
          type="button"
          className="swipe-bin"
          aria-label={`Delete ${name}`}
          onClick={throwAway}
          onFocus={(event) => { if (event.currentTarget.matches(':focus-visible')) setState('open'); }}
          onBlur={() => setState((now) => (now === 'open' ? 'shut' : now))}
        >
          {bin}
        </button>
        <div className="swipe-content" onPointerDown={start} onPointerMove={moveTo} onPointerUp={end} onPointerCancel={end}>{children}</div>
      </div>
      <span className="swipe-status" role="status">{isGone ? `Deleted ${name}` : ''}</span>
    </li>
  );
}
