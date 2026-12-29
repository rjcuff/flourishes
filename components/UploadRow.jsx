'use client';

import { done, playSound, uploaded, useFlourish, useTapBuzz } from 'flourishes';
import { useEffect, useRef, useState } from 'react';
import './UploadRow.css';

const LABELS = { idle: 'Choose a file', busy: 'Uploading', done: 'Uploaded', failed: 'Try again' };

// It comes and goes, so it looks after its own tick on an iPhone.
function Stop({ onClick }) {
  const button = useRef(null);
  useTapBuzz(button);
  return (
    <button ref={button} type="button" className="upload-stop" aria-label="Stop" onClick={onClick}>
      <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 6l8 8M14 6l-8 8" /></svg>
    </button>
  );
}

// Pick a file or drop one, and see how far it is.
//   <UploadRow onUpload={(file, { onProgress, signal }) => upload(file, onProgress, signal)} />
// Return a promise, and call onProgress with 0 to 1. signal says when someone stopped it.
export function UploadRow({ onUpload, accept, labels = LABELS }) {
  const [state, setState] = useState('idle'); // idle, busy, done or failed
  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const [isOver, setIsOver] = useState(false);
  const [cloud, cloudPlayer] = useFlourish(uploaded, { size: 26 });
  const [check, checkPlayer] = useFlourish(done, { size: 26 });
  const input = useRef(null);
  const button = useRef(null);
  const work = useRef(null);
  useTapBuzz(button);
  useEffect(() => () => work.current?.abort(), []);

  async function start(newFile) {
    if (!newFile || work.current) return;
    const own = new AbortController();
    work.current = own;
    setFile(newFile);
    setProgress(0);
    setState('busy');
    cloudPlayer.current.play();
    try {
      await onUpload(newFile, { onProgress: (share) => { if (!own.signal.aborted) setProgress(Math.max(0, Math.min(1, share))); }, signal: own.signal });
      if (own.signal.aborted) return;
      setProgress(1);
      setState('done');
      checkPlayer.current.play();
    } catch {
      if (own.signal.aborted) return;
      setState('failed');
      playSound('error');
    } finally {
      if (work.current === own) work.current = null;
    }
  }

  function stop() {
    work.current?.abort();
    work.current = null;
    playSound('undo', { force: 0.6 });
    setState('idle');
    button.current.focus({ preventScroll: true });
  }

  function press() {
    if (state === 'busy') return;
    if (state === 'failed') { start(file); return; }
    input.current.click();
  }

  const drag = (isNowOver) => (event) => { event.preventDefault(); setIsOver(isNowOver && state !== 'busy'); };
  const percent = Math.round(progress * 100);
  const hasFile = state !== 'idle';
  return (
    <div className="upload-row" data-state={state} data-over={isOver || undefined} onDragOver={drag(true)} onDragLeave={drag(false)} onDrop={(event) => { drag(false)(event); start(event.dataTransfer.files[0]); }}>
      <span className="upload-bar" style={{ transform: `scaleX(${hasFile ? progress : 0})` }} />
      <input ref={input} type="file" accept={accept} hidden onChange={(event) => { start(event.target.files[0]); event.target.value = ''; }} />
      <button ref={button} type="button" className="upload-main" aria-disabled={state === 'busy' || undefined} onClick={press}>
        <span className="upload-icon"><span>{cloud}</span><span>{check}</span></span>
        <span className="upload-text">
          <span className="upload-name">{hasFile ? file.name : labels.idle}</span>
          {hasFile && <span className="upload-note">{labels[state]}</span>}
        </span>
      </button>
      {state === 'busy' && (
        <>
          <span className="upload-percent" role="progressbar" aria-label={file.name} aria-valuenow={percent}>{percent}%</span>
          <Stop onClick={stop} />
        </>
      )}
      <span className="upload-status" role="status">{state === 'done' || state === 'failed' ? `${file.name}: ${labels[state]}` : ''}</span>
    </div>
  );
}
