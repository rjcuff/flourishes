import { Flourish, getMuted, onMutedChange, opened, setMuted } from 'flourishes';
import { useEffect, useRef, useState } from 'react';
import { NAME, REPOSITORY } from '../project.js';
import { LINKS } from './links.js';
import { GitHub, Logo, Speaker } from './Logo.jsx';
import { ProBadge } from './ProBadge.jsx';

const MENU = { ...opened, color: 'currentColor' };

const Links = ({ route, onClick }) => LINKS.map(({ label, href }) => (
  <a key={href} href={href} onClick={onClick} aria-current={href === `/${route.split('/')[0]}` ? 'page' : undefined}>{label}</a>
));

export function Header({ route }) {
  const [isMuted, setIsMuted] = useState(getMuted);
  const [isOpen, setIsOpen] = useState(false);
  const menuButton = useRef(null);
  useEffect(() => onMutedChange(setIsMuted), []);

  // An open menu covers the page, so nothing under it can be reached or scrolled.
  useEffect(() => {
    if (!isOpen) return undefined;
    const covered = document.querySelectorAll('main, .footer');
    const isWide = matchMedia('(min-width: 821px)');
    const close = () => setIsOpen(false);
    function press(event) {
      if (event.key !== 'Escape') return;
      close();
      menuButton.current.querySelector('button').focus();
    }
    for (const part of covered) part.inert = true;
    document.documentElement.style.overflow = 'hidden';
    document.addEventListener('keydown', press);
    isWide.addEventListener('change', close);
    return () => {
      for (const part of covered) part.inert = false;
      document.documentElement.style.overflow = '';
      document.removeEventListener('keydown', press);
      isWide.removeEventListener('change', close);
    };
  }, [isOpen]);

  return (
    <>
      <header className="header">
        <a className="logo" href="/" onClick={() => setIsOpen(false)}><Logo />{NAME}</a>
        <nav aria-label="Main"><Links route={route} /></nav>
        <div className="tools">
          <ProBadge isHere={route === 'pricing'} onClick={() => setIsOpen(false)} />
          <button type="button" className="icon-button" onClick={() => setMuted(!isMuted)} aria-pressed={!isMuted} aria-label="Sound" title={isMuted ? 'Turn sound on' : 'Turn sound off'}>
            <Speaker isOn={!isMuted} />
          </button>
          <a className="icon-button" href={REPOSITORY} aria-label="GitHub" title="GitHub"><GitHub /></a>
          <span ref={menuButton} className="menu-button">
            <Flourish of={MENU} label="Menu" isOn={isOpen} onChange={setIsOpen} size={26} className="icon-button" aria-expanded={isOpen} aria-controls="menu" />
          </span>
        </div>
      </header>
      <nav id="menu" className="menu" aria-label="Menu" data-open={isOpen || undefined} inert={!isOpen}><Links route={route} onClick={() => setIsOpen(false)} /></nav>
    </>
  );
}
