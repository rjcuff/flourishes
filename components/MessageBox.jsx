'use client';

import { playSound, sent, useFlourish, useTapBuzz } from 'flourishes';
import { useRef, useState } from 'react';
import './MessageBox.css';

// A place to write in. Enter sends, Shift and Enter starts a new line.
//   <MessageBox onSend={(text) => send(text)} />
// Return a promise. If it fails, the text comes back, so nobody has to write it again.
export function MessageBox({ onSend, placeholder = 'Message', label = placeholder, failedText = 'Not sent. Try again' }) {
  const [text, setText] = useState('');
  const [leaving, setLeaving] = useState(null); // { id, text }, on its way out
  const [hasFailed, setHasFailed] = useState(false);
  const [plane, player] = useFlourish(sent, { size: 22 });
  const button = useRef(null);
  const field = useRef(null);
  const count = useRef(0);
  useTapBuzz(button);
  const message = text.trim();

  async function send() {
    if (!message) return;
    player.current.play();
    count.current += 1;
    setLeaving({ id: count.current, text });
    setHasFailed(false);
    setText('');
    field.current.focus();
    try {
      await onSend?.(message);
    } catch {
      playSound('error');
      setHasFailed(true);
      setText((newText) => (newText ? `${text}\n${newText}` : text));
    }
  }

  function press(event) {
    // While you pick a letter, like in Japanese, Enter is not for us.
    if (event.key !== 'Enter' || event.shiftKey || event.nativeEvent.isComposing) return;
    event.preventDefault();
    send();
  }

  return (
    <div className="message-box" data-failed={hasFailed || undefined}>
      <span className="message-line">
        <span className="message-field">
          {/* The same text again, so the box is as high as what is in it. */}
          <span className="message-size" aria-hidden="true">{text}{'\u200b'}</span>
          <textarea ref={field} rows={1} value={text} placeholder={placeholder} aria-label={label} enterKeyHint="send" onChange={(event) => { setText(event.target.value); setHasFailed(false); }} onKeyDown={press} />
          {leaving && <span key={leaving.id} className="message-leaving" aria-hidden="true" onAnimationEnd={() => setLeaving(null)}>{leaving.text}</span>}
        </span>
        <button ref={button} type="button" className="message-send" onClick={send} aria-label="Send" aria-disabled={!message || undefined}>{plane}</button>
      </span>
      <span className="message-note" role="status">{hasFailed && <span>{failedText}</span>}</span>
    </div>
  );
}
