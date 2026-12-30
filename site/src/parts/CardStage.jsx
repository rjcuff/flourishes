import { useLayoutEffect, useRef, useState } from 'react';

const isCalm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Says no, like a head does.
export function shake(element) {
  if (!element || isCalm()) return;
  element.animate([0, -7, 6, -4, 2, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 340, easing: 'ease-out' });
}

// One card for everything on the account page. What was in it leaves while the next thing comes in,
// and the card grows or shrinks along with what is inside.
export function CardStage({ id, children }) {
  const card = useRef(null);
  const inner = useRef(null);
  const [{ now, last }, setShown] = useState({ now: id, last: null });
  const shown = useRef(children);
  const leaving = useRef(null);
  if (now !== id) {
    leaving.current = shown.current;
    setShown({ now: id, last: now });
  }
  shown.current = children;

  useLayoutEffect(() => {
    let height = inner.current.offsetHeight;
    const watcher = new ResizeObserver(() => {
      const next = inner.current.offsetHeight;
      if (next === height) return;
      const [running] = card.current.getAnimations().filter((animation) => animation.id === 'height');
      const start = running ? card.current.offsetHeight : height;
      height = next;
      running?.cancel();
      if (isCalm()) return;
      card.current.dataset.moving = '';
      const glide = card.current.animate([{ height: `${start}px` }, { height: `${next}px` }], { id: 'height', duration: 380, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' });
      glide.onfinish = () => { delete card.current?.dataset.moving; };
    });
    watcher.observe(inner.current);
    return () => watcher.disconnect();
  }, []);

  return (
    <div ref={card} className="panel">
      <div ref={inner} className="panel-inner">
        {last && <div key={last} className="step-old" inert onAnimationEnd={(event) => { if (event.target === event.currentTarget) setShown({ now, last: null }); }}>{leaving.current}</div>}
        <div key={now} className={last ? 'step-in' : undefined}>{children}</div>
      </div>
    </div>
  );
}
