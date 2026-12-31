'use client';

import { playSound, shredded, useFlourish } from 'flourishes';
import { useEffect, useRef, useState } from 'react';
import './HoldButton.css';

const PULLED_IN = 620; // ms. The moment of the icon where the page is gone
const BACK_TIME = 600; // ms. A bit longer than in the css, so all of it is over
const isLetGo = (event) => event.type !== 'keyup' || event.key === ' ' || event.key === 'Enter';

// For things that never come back. Holding it feeds the page into the shredder, and letting go pulls it out again.
//   <HoldButton onDelete={() => removeAccount()}>Hold to delete</HoldButton>
export function HoldButton({ onDelete, time = 1100, done = 'Deleted', children = 'Hold to delete' }) {
  const [state, setState] = useState('idle'); // idle, holding, done, and back: on its way to idle
  const button = useRef(null);
  const hold = useRef({ share: 0, isDown: false, isDone: false, frame: 0, felt: 0 });
  const newest = useRef({});
  const [icon, player] = useFlourish(shredded, { size: 22, sound: false });
  useEffect(() => { newest.current = { onDelete }; });
  useEffect(() => () => { cancelAnimationFrame(hold.current.frame); }, []);

  function show(share) {
    button.current.style.setProperty('--held', share);
    player.current.seek(share * PULLED_IN);
  }

  function finish() {
    const now = hold.current;
    now.isDone = true;
    setState('done');
    playSound('trash', { force: 0.9 });
    // The strips fall, and a new page comes in.
    const start = performance.now();
    const fall = (at) => {
      const age = Math.min(shredded.length - PULLED_IN, at - start);
      player.current.seek(PULLED_IN + age);
      if (age < shredded.length - PULLED_IN) now.frame = requestAnimationFrame(fall);
    };
    now.frame = requestAnimationFrame(fall);
    // Leaving the page does not stop it: it already said that it is deleted.
    setTimeout(() => {
      setState('back');
      newest.current.onDelete?.();
      setTimeout(() => {
        // The css keeps the red away here, so nobody sees this change.
        Object.assign(now, { share: 0, felt: 0, isDone: false });
        button.current?.style.setProperty('--held', 0);
        player.current?.seek(0);
        setState('idle');
      }, BACK_TIME);
    }, 1200);
  }

  function run() {
    const now = hold.current;
    cancelAnimationFrame(now.frame);
    let last = performance.now();
    const tick = (at) => {
      const step = Math.min(64, at - last);
      last = at;
      // Going back is three times as fast as going in.
      now.share = Math.max(0, Math.min(1, now.share + (now.isDown ? step / time : (-3 * step) / time)));
      show(now.share);
      if (now.share === 1) { now.isDown = false; finish(); return; }
      const part = Math.floor(now.share * 4);
      if (now.isDown && part > now.felt) playSound('notch', { force: 0.25 + 0.12 * part });
      now.felt = part;
      if (now.isDown || now.share > 0) now.frame = requestAnimationFrame(tick);
    };
    now.frame = requestAnimationFrame(tick);
  }

  function press() {
    const now = hold.current;
    if (now.isDown || now.isDone) return;
    now.isDown = true;
    playSound('tap', { force: 0.5 });
    setState('holding');
    run();
  }
  function letGo(event) {
    const now = hold.current;
    if (!now.isDown || !isLetGo(event)) return;
    now.isDown = false;
    playSound('release', { force: 0.4 });
    setState('idle');
  }

  return (
    <>
      <button
        ref={button}
        type="button"
        className="hold-button"
        data-state={state}
        onPointerDown={(event) => { if (event.button === 0) { event.currentTarget.setPointerCapture(event.pointerId); press(); } }}
        onPointerUp={letGo}
        onPointerCancel={letGo}
        onKeyDown={(event) => { if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); press(); } }}
        onKeyUp={letGo}
        onBlur={letGo}
        onContextMenu={(event) => event.preventDefault()}
      >
        {icon}
        <span className="hold-words"><span aria-hidden={state === 'done'}>{children}</span><span aria-hidden={state !== 'done'}>{done}</span></span>
      </button>
      <span className="hold-status" role="status">{state === 'done' ? done : ''}</span>
    </>
  );
}
