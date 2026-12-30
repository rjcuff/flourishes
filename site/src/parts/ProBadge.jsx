import { playSound } from 'flourishes';
import { useRef } from 'react';

// Cut like a gem: every face meets in one point and has its own shade.
const FACES = [
  ['25 15 14 0 38 0', '#f0fbff'], ['25 15 38 0 62 0 62 9', '#c3ebff'], ['25 15 62 9 62 36 47 36', '#74c8fa'],
  ['25 15 47 36 21 36', '#55b4f0'], ['25 15 21 36 0 36 0 21', '#83d0fc'], ['25 15 0 21 0 0 14 0', '#b0e3ff'],
];
const STARS = [[56, 1, 15], [4, 32, 11], [44, 35, 8]]; // x, y and size
const STAR = 'M0-10C.8-3 3-.8 10 0 3 .8.8 3 0 10-.8 3-3 .8-10 0-3-.8-.8-3 0-10z';

// The way to Pro, at the top of every page. A diamond: light runs over its faces when
// the page opens and on a press, and it twinkles under the mouse.
export function ProBadge({ isHere, onClick }) {
  const faces = useRef(null);
  // The first half second is the wait after the page opens.
  function press() {
    for (const animation of faces.current.getAnimations({ subtree: true })) { animation.currentTime = animation.animationName === 'facet' ? 500 : 0; animation.play(); }
    playSound('pick');
  }
  return (
    <a className="pro-badge" href="/pricing" onPointerDown={press} onClick={onClick} aria-current={isHere ? 'page' : undefined}>
      <svg ref={faces} className="faces" viewBox="0 0 62 36" preserveAspectRatio="none" aria-hidden="true">
        {FACES.map(([points, shade], i) => <polygon key={points} points={points} fill={shade} stroke={shade} style={{ '--i': i }} />)}
      </svg>
      <span>Pro</span>
      <svg className="stars" viewBox="0 0 62 36" aria-hidden="true">{STARS.map(([x, y, size], i) => <g key={x} transform={`translate(${x} ${y}) scale(${size / 20})`}><path d={STAR} style={{ '--i': i }} /></g>)}</svg>
    </a>
  );
}
