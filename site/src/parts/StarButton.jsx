import { starred, useFlourish } from 'flourishes';
import { useEffect, useState } from 'react';
import { NAME, REPOSITORY } from '../project.js';
import { GitHub } from './Logo.jsx';

const KEY = 'flourishes-star';
const COUNT_KEY = 'flourishes-stars';
const FRESH_TIME = 10 * 60 * 1000; // ms. GitHub answers 60 times an hour for everyone on one network, so not on every page
const WATCH_TIME = 650; // ms. The star turns and lights up, and then GitHub opens. Safari blocks a new tab after 1000
const API = REPOSITORY.replace('github.com/', 'api.github.com/repos/');
const shorten = (count) => (count < 1000 ? String(count) : `${(Math.floor(count / 100) / 10)}k`);

// A browser can forbid to remember things. Then the star is only yellow until the page closes.
const wasPressed = () => { try { return localStorage.getItem(KEY) !== null; } catch { return false; } };
const remember = () => { try { localStorage.setItem(KEY, 'pressed'); } catch { /* see above */ } };

const getKept = () => { try { return JSON.parse(localStorage.getItem(COUNT_KEY)); } catch { return null; } };
const keep = (count) => { try { localStorage.setItem(COUNT_KEY, JSON.stringify({ count, at: Date.now() })); } catch { /* see above */ } };

async function getStars(options) {
  const response = await fetch(API, options);
  const { stargazers_count: count } = response.ok ? await response.json() : {};
  if (!Number.isInteger(count)) return null;
  keep(count);
  return count;
}

function Star({ isOn, onPress, children }) {
  const [icon, player] = useFlourish(starred, { size: 22, isOn });
  function open(event) {
    player.current.play();
    onPress();
    if (event.metaKey || event.ctrlKey || event.shiftKey) return; // they choose where it opens
    event.preventDefault();
    setTimeout(() => {
      const tab = window.open(REPOSITORY, '_blank');
      if (tab) tab.opener = null; else location.assign(REPOSITORY);
    }, WATCH_TIME);
  }
  return (
    <a className="star-button" href={REPOSITORY} title="Star it on GitHub" onClick={open} onPointerDown={() => player.current.press()} onPointerUp={() => player.current.release()} onPointerLeave={() => player.current.release()} onPointerCancel={() => player.current.release()}>
      <GitHub />{icon}{children}
    </a>
  );
}

// The way to GitHub, with the real number of stars. Only GitHub knows who gave one, so yellow means: pressed here.
export function StarButton() {
  const [stars, setStars] = useState(undefined); // null when GitHub does not say
  const [isRemembered, setIsRemembered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  useEffect(() => {
    setIsRemembered(wasPressed());
    // The last number stays when GitHub does not answer.
    const kept = getKept();
    if (Number.isInteger(kept?.count)) setStars(kept.count);
    if (Date.now() - kept?.at < FRESH_TIME) return;
    getStars().catch(() => null).then((count) => setStars(count ?? kept?.count ?? null));
  }, []);

  // Who comes back from GitHub may have given one.
  useEffect(() => {
    if (!isPressed) return undefined;
    function look() {
      if (document.visibilityState === 'visible') getStars({ cache: 'no-cache' }).then((count) => { if (count !== null) setStars(count); }, () => {});
    }
    document.addEventListener('visibilitychange', look);
    return () => document.removeEventListener('visibilitychange', look);
  }, [isPressed]);

  // With a new key the star starts again, yellow and without a sound.
  return (
    <Star key={isRemembered ? 'yellow' : 'new'} isOn={isRemembered} onPress={() => { remember(); setIsPressed(true); }}>
      <span className="hidden-text">{`Star ${NAME} on GitHub${stars ? ', stars so far:' : ''}`}</span>
      {stars !== null && <b>{stars === undefined ? '' : shorten(stars)}</b>}
    </Star>
  );
}
