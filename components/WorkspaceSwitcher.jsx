'use client';

import { playSound, switched, useFlourish, useTapBuzz } from 'flourishes';
import { useEffect, useId, useRef, useState } from 'react';
import './WorkspaceSwitcher.css';

const COLORS = ['#6f7dff', '#ff8a3d', '#23b67a', '#e85d9e', '#2f9bff', '#b07cff'];

const Face = ({ workspace, index }) => (
  <>
    <span className="workspace-tile" style={{ '--tile': workspace.color ?? COLORS[index % COLORS.length] }} aria-hidden="true">{[...workspace.name][0]}</span>
    <span className="workspace-text">
      <span className="workspace-name">{workspace.name}</span>
      {workspace.note && <span className="workspace-note">{workspace.note}</span>}
    </span>
  </>
);

// It is only there while the list is open, so it looks after its own tick on an iPhone.
function Option({ isPicked, children, ...props }) {
  const button = useRef(null);
  useTapBuzz(button);
  return (
    <button {...props} ref={button} type="button" role="menuitemradio" aria-checked={isPicked} tabIndex={-1} className="workspace-option">
      {children}
      <svg className="workspace-check" viewBox="0 0 20 20" aria-hidden="true">{isPicked && <path d="M4.5 10.5l3.7 3.7 7.3-8" />}</svg>
    </button>
  );
}

// Which workspace you are in, and the others.
//   <WorkspaceSwitcher workspaces={[{ id, name, note }]} value={id} onChange={setId} />
// Leave out value and it remembers it by itself.
export function WorkspaceSwitcher({ workspaces, value, onChange, label = 'Workspace' }) {
  const [ownValue, setOwnValue] = useState(workspaces[0]?.id);
  const [state, setState] = useState('shut'); // shut, open, or leaving
  const picked = Math.max(0, workspaces.findIndex(({ id }) => id === (value ?? ownValue)));
  const current = workspaces[picked];
  const [rooms, player] = useFlourish(switched, { size: 24 });
  const box = useRef(null);
  const button = useRef(null);
  const menu = useRef(null);
  const listId = useId();
  useTapBuzz(button);

  const isOpen = state === 'open';
  useEffect(() => {
    if (!isOpen) return undefined;
    menu.current.querySelector('[aria-checked=true]')?.focus({ preventScroll: true });
    const outside = (event) => { if (!box.current.contains(event.target)) setState('leaving'); };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [isOpen]);
  // In case the animation never ends, like in a tab in the background.
  useEffect(() => {
    if (state !== 'leaving') return undefined;
    const timer = setTimeout(() => setState('shut'), 200);
    return () => clearTimeout(timer);
  }, [state]);

  function open() {
    playSound('open', { force: 0.5, buzz: 10 });
    setState('open');
  }
  function shut() {
    setState('leaving');
    button.current.focus({ preventScroll: true });
  }
  function pick(id) {
    shut();
    if (id === current.id) { playSound('tap', { force: 0.5 }); return; }
    player.current.play();
    setOwnValue(id);
    onChange?.(id);
  }
  function press(event) {
    if (!isOpen) return;
    if (event.key === 'Escape') { event.stopPropagation(); shut(); return; }
    if (event.key === 'Tab') { shut(); return; }
    const options = [...menu.current.children];
    const at = options.indexOf(document.activeElement);
    const next = { ArrowDown: at + 1, ArrowUp: at - 1, Home: 0, End: options.length - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    options.at(next % options.length).focus();
  }

  if (!current) return null;
  return (
    <div ref={box} className="workspace-switcher" onKeyDown={press}>
      <button ref={button} type="button" className="workspace-button" aria-label={`${label}: ${current.name}`} aria-haspopup="menu" aria-expanded={isOpen} aria-controls={isOpen ? listId : undefined} onClick={() => (isOpen ? shut() : open())}>
        <span key={current.id} className="workspace-current"><Face workspace={current} index={picked} /></span>
        {rooms}
      </button>
      {state !== 'shut' && (
        <div ref={menu} id={listId} role="menu" aria-label={label} className="workspace-list" data-leaving={state === 'leaving' || undefined} inert={state === 'leaving'}>
          {workspaces.map((workspace, i) => <Option key={workspace.id} isPicked={i === picked} onClick={() => pick(workspace.id)}><Face workspace={workspace} index={i} /></Option>)}
        </div>
      )}
    </div>
  );
}
