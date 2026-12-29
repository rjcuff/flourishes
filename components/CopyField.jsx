'use client';

import { copied, useFlourish, useTapBuzz } from 'flourishes';
import { useEffect, useRef, useState } from 'react';
import './CopyField.css';

// A line of text to copy. Press it anywhere.
//   <CopyField text="npm install flourishes" />
export function CopyField({ text, label = 'Copy' }) {
  const [state, setState] = useState('idle');
  const [icon, player] = useFlourish(copied, { size: 24 });
  const button = useRef(null);
  const words = useRef(null);
  const timer = useRef(0);
  useTapBuzz(button);
  useEffect(() => () => clearTimeout(timer.current), []);

  // It only says that it worked when it did.
  async function copy() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      getSelection().selectAllChildren(words.current); // now a shortcut can copy it
      setState('failed');
      return;
    }
    player.current.play();
    setState('copied');
    timer.current = setTimeout(setState, 900, 'idle');
  }

  return (
    <>
      <button ref={button} type="button" className="copy-field" data-state={state} onClick={copy} aria-label={`${label} ${text}`} title={text}>
        <span ref={words} className="copy-text">{text}</span>
        {icon}
      </button>
      <span className="copy-status" role="status">{{ copied: 'Copied', failed: 'Could not copy. The text is selected, so you can copy it with your keyboard' }[state]}</span>
    </>
  );
}
