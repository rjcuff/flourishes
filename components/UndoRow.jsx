'use client';

import { deleted, undone, useFlourish, useTapBuzz } from 'flourishes';
import { useCallback, useEffect, useRef, useState } from 'react';
import './UndoRow.css';

const CLOSE_TIME = 220; // ms. The same as in the css

// A row in a list that can be deleted, and brought back for a while after that.
//   <ul>{files.map((file) => <UndoRow key={file.id} name={file.name} onDelete={() => remove(file.id)}>…</UndoRow>)}</ul>
// onDelete is called when it can no longer be undone. Take the row out of your list there.
export function UndoRow({ name, onDelete, time = 6000, children }) {
  const [state, setState] = useState('here'); // here, gone or closed
  const [bin, binPlayer] = useFlourish(deleted, { size: 22 });
  const [arrow, arrowPlayer] = useFlourish(undone, { size: 20 });
  const button = useRef(null);
  const newest = useRef({});
  const isGone = state !== 'here';
  useTapBuzz(button);
  useEffect(() => { newest.current = { state, onDelete }; });

  const finish = useCallback(() => {
    if (newest.current.isDone || newest.current.state === 'here') return;
    const { onDelete: tell } = newest.current;
    newest.current = { isDone: true };
    tell?.();
  }, []);

  useEffect(() => {
    if (state !== 'closed') return undefined;
    const timer = setTimeout(finish, CLOSE_TIME);
    return () => clearTimeout(timer);
  }, [state, finish]);
  useEffect(() => finish, [finish]); // leaving the page is not an undo

  function press() {
    if (isGone) {
      binPlayer.current.turnOff({ isQuiet: true });
      arrowPlayer.current.play();
      setState('here');
    } else {
      binPlayer.current.play();
      setState('gone');
    }
  }

  return (
    <li className="undo-row" data-state={state} inert={state === 'closed'}>
      <div className="undo-inside">
        <div className="undo-content" inert={isGone}>{children}</div>
        <span className="undo-note" aria-hidden="true">Deleted {name}</span>
        <button ref={button} type="button" className="undo-button" onClick={press} aria-label={isGone ? `Undo, bring back ${name}` : `Delete ${name}`}>
          <span className="undo-bin">{bin}</span>
          <span className="undo-back">
            {isGone && <i style={{ animationDuration: `${time}ms` }} onAnimationEnd={() => setState('closed')} />}
            {arrow}Undo
          </span>
        </button>
      </div>
      <span className="undo-status" role="status">{isGone ? `Deleted ${name}` : ''}</span>
    </li>
  );
}
