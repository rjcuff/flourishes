'use client';

import { cleared, useFlourish, useTapBuzz } from 'flourishes';
import { useEffect, useRef, useState } from 'react';
import './ClearList.css';

const STEP = 50; // ms between two rows
const LEAVE_TIME = 300; // ms. The same as in the css

// A list with one button that sweeps all of it away.
//   <ClearList title="Recent" items={recent} onClear={() => setRecent([])} />
// items are { id, name }. For rows of your own, give it renderItem.
export function ClearList({ title, items, onClear, renderItem = (item) => item.name, label = 'Clear', empty = 'All clear' }) {
  const [isSweeping, setIsSweeping] = useState(false);
  const [broom, player] = useFlourish(cleared, { size: 20 });
  const button = useRef(null);
  const newest = useRef({});
  useTapBuzz(button);
  useEffect(() => { newest.current = { onClear }; });
  const isEmpty = items.length === 0;

  function sweep() {
    if (isSweeping || isEmpty) return;
    player.current.play();
    setIsSweeping(true);
    setTimeout(() => {
      setIsSweeping(false);
      newest.current.onClear?.();
    }, cleared.impact + STEP * Math.min(items.length - 1, 8) + LEAVE_TIME);
  }

  return (
    <div className="clear-list" data-sweeping={isSweeping || undefined}>
      <div className="clear-top">
        <span>{title}</span>
        <button ref={button} type="button" onClick={sweep} aria-disabled={isSweeping || isEmpty} aria-label={`${label} ${title}`}>{broom}{label}</button>
      </div>
      <div className="clear-body">
        <ul inert={isSweeping}>
          {items.map((item, i) => <li key={item.id} style={{ '--wait': `${cleared.impact + STEP * Math.min(i, 8)}ms` }}>{renderItem(item)}</li>)}
        </ul>
        <p className="clear-empty" role="status" data-on={isEmpty || undefined}>{isEmpty ? empty : ''}</p>
      </div>
    </div>
  );
}
