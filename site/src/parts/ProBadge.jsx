import { playSound } from 'flourishes';
import { useRef } from 'react';

// Cut like a gem: every face meets in one point and has its own shade.
const FACES = [
  ['25 15 14 0 38 0', '#fff'], ['25 15 38 0 62 0 62 9', '#ececec'], ['25 15 62 9 62 36 47 36', '#c6c6c6'],
  ['25 15 47 36 21 36', '#b2b2b2'], ['25 15 21 36 0 36 0 21', '#cbcbcb'], ['25 15 0 21 0 0 14 0', '#e4e4e4'],
];

// The way to Pro, at the top of every page. Light runs over the faces when the page opens and on a press.
export function ProBadge({ isHere, onClick }) {
  const faces = useRef(null);
  // The first half second is the wait after the page opens.
  function press() {
    for (const animation of faces.current.getAnimations({ subtree: true })) { animation.currentTime = 500; animation.play(); }
    playSound('pick');
  }
  return (
    <a className="pro-badge" href="/pricing" onPointerDown={press} onClick={onClick} aria-current={isHere ? 'page' : undefined}>
      <svg ref={faces} viewBox="0 0 62 36" preserveAspectRatio="none" aria-hidden="true">
        {FACES.map(([points, shade], i) => <polygon key={points} points={points} fill={shade} stroke={shade} style={{ '--i': i }} />)}
      </svg>
      <span>Pro</span>
    </a>
  );
}
