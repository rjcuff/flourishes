import { starred, useFlourish } from 'flourishes';
import { useEffect, useState } from 'react';
import { NAME, REPOSITORY } from '../project.js';
import { GitHub } from './Logo.jsx';

const KEY = 'flourishes-star';
const WATCH_TIME = 650; // ms. The star turns and lights up, and then GitHub opens. Safari blocks a new tab after 1000
const API = REPOSITORY.replace('github.com/', 'api.github.com/repos/');
const shorten = (count) => (count < 1000 ? String(count) : `${(Math.floor(count / 100) / 10)}k`);

// A browser can forbid to remember things. Then the star is only yellow until the page closes.
const wasPressed = () => { try { return localStorage.getItem(KEY) !== null; } catch { return false; } };
const remember = () => { try { localStorage.setItem(KEY, 'pressed'); } catch { /* see above */ } };

async function getStars(options) {
  const response = await fetch(API, options);
  const { stargazers_count: count } = response.ok ? await response.json() : {};
  return Number.isInteger(count) ? count : null;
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
    getStars().then(setStars, () => setStars(null));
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
