'use client';

import { Flourish, loading } from 'flourishes';
import { useCallback, useEffect, useRef, useState } from 'react';
import './SaveButton.css';

const LABELS = { idle: 'Save', busy: 'Saving', saved: 'Saved', failed: 'Try again' };
const WORDS = Object.keys(LABELS);
const getWord = (state) => (state === 'again' ? 'failed' : state);

// A save button that says how it went.
//   <SaveButton onSave={() => save(file)} />   onSave returns a promise
export function SaveButton({ onSave, labels = LABELS }) {
  const [state, setState] = useState('idle'); // idle, busy, saved, failed, and again: failed, without its cross
  const saving = useRef(null);
  const hasFailed = useRef(false);
  const words = useRef(null);
  const shown = useRef('idle');

  // All words start in the same place, so the letters they share stay where they are.
  // --near moves the word and its icon to the middle: a short word leaves some room.
  const place = useCallback(() => {
    const box = words.current;
    const word = box.children[WORDS.indexOf(getWord(shown.current))];
    box.parentElement.style.setProperty('--near', `${(box.offsetWidth - word.offsetWidth) / 2}px`);
  }, []);

  function show(newState) {
    if (newState === shown.current) return;
    shown.current = newState;
    place();
    setState(newState);
  }

  // At the start, and when your font arrives, it is in its place at once.
  useEffect(() => {
    const box = words.current;
    const watcher = new ResizeObserver(() => {
      box.style.transition = 'none';
      box.dataset.placed = '';
      place();
      box.getBoundingClientRect();
      box.style.transition = '';
    });
    watcher.observe(box);
    return () => watcher.disconnect();
  }, [place]);

  // Pressing again while it is busy does not save twice.
  function save() {
    saving.current ??= (async () => {
      hasFailed.current = false;
      show('busy');
      try {
        await onSave();
      } catch (error) {
        hasFailed.current = true;
        throw error;
      } finally {
        saving.current = null;
      }
    })();
    return saving.current;
  }

  // The words change in the same frame as the icon and the sound.
  function follow(time) {
    if (saving.current) return;
    const isLeaving = time === 0 || time >= loading.length - 400;
    if (isLeaving) show(hasFailed.current ? 'again' : 'idle');
    else if (time >= loading.impact) show(hasFailed.current ? 'failed' : 'saved');
  }

  return (
    <>
      <Flourish of={loading} until={save} onFrame={follow} size={20} className="save-button" data-state={state} aria-busy={state === 'busy'}>
        <span ref={words} className="save-words">
          {WORDS.map((name) => {
            const isOn = name === getWord(state);
            return <span key={name} data-on={isOn || undefined} aria-hidden={!isOn}>{labels[name]}</span>;
          })}
        </span>
      </Flourish>
      <span className="save-status" role="status">{state === 'idle' ? '' : labels[getWord(state)]}</span>
    </>
  );
}
