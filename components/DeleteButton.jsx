'use client';

import { deleted, playSound, useFlourish, useTapBuzz } from 'flourishes';
import { useEffect, useRef, useState } from 'react';
import './DeleteButton.css';

const LABELS = { delete: 'Delete', keep: 'Keep', deleted: 'Deleted' };
const PATIENCE = 5000; // ms. Then it stops asking
const SHUT = 1000; // ms. By then the bin is shut, and you have read that it worked
const TOO_FAST = 300; // ms. A double click is not a yes

// Asks "are you sure?" in the same place, without a dialog.
//   <DeleteButton onDelete={() => remove(file.id)} />
// onDelete is called when the bin is shut, so you can take the thing away right then.
export function DeleteButton({ onDelete, name = '', labels = LABELS }) {
  const [state, setState] = useState('idle'); // idle, asking, deleted
  const newest = useRef({});
  const askedAt = useRef(0);
  const box = useRef(null);
  const yes = useRef(null);
  const no = useRef(null);
  const [bin, binPlayer] = useFlourish(deleted, { size: 20 });
  useTapBuzz(yes);
  useTapBuzz(no);
  useEffect(() => { newest.current = { onDelete }; });

  useEffect(() => {
    if (state !== 'asking') return undefined;
    const timer = setTimeout(() => setState('idle'), PATIENCE);
    const leave = (event) => { if (!box.current.contains(event.target)) setState('idle'); };
    document.addEventListener('pointerdown', leave);
    return () => { clearTimeout(timer); document.removeEventListener('pointerdown', leave); };
  }, [state]);

  function press() {
    if (state === 'idle') {
      askedAt.current = performance.now();
      playSound('open', { force: 0.6 });
      setState('asking');
    } else if (state === 'asking' && performance.now() - askedAt.current > TOO_FAST) {
      setState('deleted');
      binPlayer.current.play();
      // Leaving the page does not stop it: it already said that it is deleted.
      setTimeout(() => { setState('idle'); newest.current.onDelete?.(); }, SHUT);
    }
  }
  function keep() {
    playSound('release', { force: 0.6 });
    setState('idle');
    yes.current.focus({ preventScroll: true });
  }

  const what = name && ` ${name}`;
  return (
    <span ref={box} className="delete-button" data-state={state} onKeyDown={(event) => { if (event.key === 'Escape' && state === 'asking') keep(); }}>
      <button ref={no} type="button" className="delete-no" onClick={keep} inert={state !== 'asking'}>{labels.keep}</button>
      <button ref={yes} type="button" className="delete-yes" onClick={press} aria-disabled={state === 'deleted'} aria-label={state === 'asking' ? `Yes, delete${what}` : `${labels.delete}${what}`}>
        {bin}
        <span className="delete-words" aria-hidden="true"><span>{labels.delete}</span><span>{labels.deleted}</span></span>
      </button>
      <span className="delete-status" role="status">{{ asking: `Delete${what}? Press again to delete.`, deleted: `${labels.deleted}${what}` }[state]}</span>
    </span>
  );
}
