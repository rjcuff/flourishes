'use client';

import { Flourish, playSound, translated } from 'flourishes';
import { useEffect, useRef, useState } from 'react';
import './TranslateText.css';

const LABELS = { translate: 'Translate', busy: 'Translating', original: 'Show original', failed: 'Try again' };

// A text in another language, and what it says in yours.
//   <TranslateText text={comment} from="nl" to="en" onTranslate={() => translate(comment)} />
// onTranslate returns the translation, or a promise of it. It is asked for once, and then kept.
export function TranslateText({ text, from, to, onTranslate, labels }) {
  const words = { ...LABELS, ...labels };
  const [state, setState] = useState('translate'); // translate, busy, original (the translation is there) or failed
  const [found, setFound] = useState(null); // { of, text }
  const translation = found?.of === text ? found.text : null;
  const now = state === 'original' && translation === null ? 'translate' : state; // the text itself changed
  const newestText = useRef(text);
  useEffect(() => { newestText.current = text; }, [text]);

  async function press() {
    if (now === 'busy') return;
    if (now === 'original') { setState('translate'); return; }
    if (translation !== null) { setState('original'); return; }
    setState('busy');
    try {
      const answer = await onTranslate(text);
      if (newestText.current === text) setFound({ of: text, text: answer });
      setState(newestText.current === text ? 'original' : 'translate');
    } catch {
      playSound('error');
      setState('failed');
    }
  }

  const isTurned = now === 'original';
  return (
    <div className="translate-text" data-state={now}>
      <div className="translate-both" aria-live="polite">
        <p lang={from} data-on={!isTurned || undefined} aria-hidden={isTurned}>{text}</p>
        {translation !== null && <p lang={to} data-on={isTurned || undefined} aria-hidden={!isTurned}>{translation}</p>}
      </div>
      <Flourish of={translated} size={22} className="translate-button" aria-label={words[now]} aria-disabled={now === 'busy' || undefined} onClick={press}>
        <span className="translate-words" aria-hidden="true">
          {['translate', 'busy', 'original', 'failed'].map((name) => <span key={name} data-on={now === name || undefined}>{words[name]}</span>)}
        </span>
      </Flourish>
    </div>
  );
}
