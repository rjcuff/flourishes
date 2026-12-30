'use client';

import { playSound, switched, useFlourish, useTapBuzz } from 'flourishes';
import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import './WorkspaceSwitcher.css';

const COLORS = ['#6f7dff', '#ff8a3d', '#23b67a', '#e85d9e', '#2f9bff', '#b07cff'];
const useBeforePaint = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const Face = ({ workspace, index }) => (
  <span className="workspace-face" data-face={workspace.id}>
    <span className="workspace-tile" style={{ '--tile': workspace.color ?? COLORS[index % COLORS.length] }} aria-hidden="true">{[...workspace.name][0]}</span>
    <span className="workspace-text">
      <span className="workspace-name">{workspace.name}</span>
      {workspace.note && <span className="workspace-note">{workspace.note}</span>}
    </span>
  </span>
);

// It comes and goes, so it looks after its own tick on an iPhone.
function Option({ children, ...props }) {
  const button = useRef(null);
  useTapBuzz(button);
  return <button {...props} ref={button} type="button" role="menuitem" tabIndex={-1} className="workspace-option">{children}</button>;
}

// Which workspace you are in. It opens up to show the others, and the one you pick takes the top place.
//   <WorkspaceSwitcher workspaces={[{ id, name, note }]} value={id} onChange={setId} />
// Leave out value and it remembers it by itself.
export function WorkspaceSwitcher({ workspaces, value, onChange, label = 'Workspace' }) {
  const [ownValue, setOwnValue] = useState(workspaces[0]?.id);
  const [isOpen, setIsOpen] = useState(false);
  const picked = Math.max(0, workspaces.findIndex(({ id }) => id === (value ?? ownValue)));
  const current = workspaces[picked];
  const hasOthers = workspaces.length > 1;
  const [rooms, player] = useFlourish(switched, { size: 24 });
  const box = useRef(null);
  const button = useRef(null);
  const menu = useRef(null);
  const places = useRef(null); // where everything was, right before a pick
  const menuId = useId();
  useTapBuzz(button);

  useEffect(() => {
    if (!isOpen) return undefined;
    const outside = (event) => { if (!box.current.contains(event.target)) setIsOpen(false); };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [isOpen]);

  const getFaces = () => [...box.current.querySelectorAll('[data-face]')];

  // The one you picked starts from where it was.
  useBeforePaint(() => {
    if (!places.current) return;
    const isCalm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    for (const face of getFaces()) {
      const from = places.current.get(face.dataset.face) - face.getBoundingClientRect().top;
      if (isCalm) face.animate({ opacity: [0, 1] }, { duration: 160 });
      else if (from > 0) face.animate({ transform: [`translateY(${from}px)`, 'none'] }, { duration: 300, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' });
      // The one that was on top fades where it was, before the new one gets there.
      else if (from < 0) face.closest('.workspace-option')?.animate({ opacity: [1, 0], transform: Array(2).fill(`translateY(${from}px)`) }, { duration: 90 });
    }
    places.current = null;
  }, [picked]);

  function open() {
    playSound('open', { force: 0.5, buzz: 10 });
    setIsOpen(true);
  }
  function shut() {
    playSound('close', { force: 0.4, buzz: 8 });
    setIsOpen(false);
    button.current.focus({ preventScroll: true });
  }
  function pick(id) {
    places.current = new Map(getFaces().map((face) => [face.dataset.face, face.getBoundingClientRect().top]));
    player.current.play();
    setIsOpen(false);
    setOwnValue(id);
    onChange?.(id);
    button.current.focus({ preventScroll: true });
  }
  function press(event) {
    const { key } = event;
    if (!isOpen) {
      if (key !== 'ArrowDown' || !hasOthers) return;
      event.preventDefault();
      open();
      // The options can only take the focus once they are there to see.
      requestAnimationFrame(() => menu.current?.firstElementChild?.focus({ preventScroll: true }));
      return;
    }
    if (key === 'Escape') { event.stopPropagation(); shut(); return; }
    if (key === 'Tab') { setIsOpen(false); return; }
    const options = [...menu.current.children];
    const at = options.indexOf(document.activeElement);
    const next = { ArrowDown: at + 1, ArrowUp: at < 0 ? -1 : at - 1, Home: 0, End: -1 }[key];
    if (next === undefined) return;
    event.preventDefault();
    options.at(next % options.length).focus();
  }

  if (!current) return null;
  return (
    <div ref={box} className="workspace-switcher" data-open={isOpen || undefined} onKeyDown={press}>
      <div className="workspace-panel">
        <button ref={button} type="button" className="workspace-button" disabled={!hasOthers} aria-label={`${label}: ${current.name}`} aria-haspopup="menu" aria-expanded={isOpen} aria-controls={menuId} onClick={() => (isOpen ? shut() : open())}>
          <Face workspace={current} index={picked} />
          {hasOthers && rooms}
        </button>
        <div ref={menu} id={menuId} role="menu" aria-label={label} className="workspace-list" inert={!isOpen}>
          {workspaces.map((workspace, i) => i !== picked && <Option key={workspace.id} onClick={() => pick(workspace.id)}><Face workspace={workspace} index={i} /></Option>)}
        </div>
      </div>
    </div>
  );
}
