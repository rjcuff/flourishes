import { addTapBuzz } from '../sound/tapBuzz.js';
import { createPlayer, withEffect } from './player.js';

const SVG = '<svg viewBox="0 0 64 64" width="100%" height="100%" style="display:block;overflow:visible" aria-hidden="true"></svg>';
let count = 0;

// Plays a flourish in a button, every time it is pressed. Returns { play, turnOff, remove }.
//   isOn           for a flourish that toggles, like a heart: whether it starts filled
//   until()        called on every press. Return a promise and loading waits for it
//   onChange(isOn) called on every press
//   effect         false leaves out what happens around a logo
//   onFrame(time)  called for every frame, to move something else along
export function connectFlourish(button, svg, of, { effect = true, id = `flourish${count++}`, isOn = false, hasSound = true, until, onChange, onFrame } = {}) {
  const flourish = withEffect(of, effect);
  const { toggles = false } = flourish;
  let isFilled = toggles && isOn;
  const player = createPlayer(svg, flourish, { id, isOn: isFilled, hasSound, onFrame });
  const removeBuzz = hasSound ? addTapBuzz(button) : () => {};
  const saysIt = ['aria-expanded', 'aria-checked'].some((name) => button.hasAttribute(name)); // a menu or a checkbox
  const say = () => { if (toggles && !saysIt) button.setAttribute('aria-pressed', isFilled); };

  // Turns it on or off without a press, for when your own state changed.
  function set(newIsOn, options) {
    if (!toggles || newIsOn === isFilled) return;
    isFilled = newIsOn;
    say();
    if (isFilled) player.play(options); else player.turnOff(options);
  }

  function click() {
    if (toggles) {
      set(!isFilled);
    } else {
      const promise = until?.();
      player.play({ until: typeof promise?.then === 'function' ? promise : undefined });
    }
    onChange?.(isFilled);
  }

  const listeners = {
    click,
    pointerdown: player.press,
    pointerup: player.release,
    pointercancel: player.release,
    pointerleave: player.release,
  };
  for (const [name, listener] of Object.entries(listeners)) button.addEventListener(name, listener);
  say();

  return {
    set,
    play: player.play,
    seek: player.seek,
    setSpeed: player.setSpeed,
    isPlaying: player.isPlaying,
    remove() {
      player.stop();
      for (const [name, listener] of Object.entries(listeners)) button.removeEventListener(name, listener);
      removeBuzz();
    },
  };
}

// The same, but it also puts the icon in the button.
export function addFlourish(button, flourish, options) {
  const holder = document.createElement('span');
  const { size = '1.5em' } = options ?? {};
  const width = typeof size === 'number' ? `${size}px` : size;
  holder.style.cssText = `display:inline-block;width:${width};height:${width}`;
  holder.innerHTML = SVG;
  button.prepend(holder);
  const controls = connectFlourish(button, holder.firstElementChild, flourish, options);
  return { ...controls, remove() { controls.remove(); holder.remove(); } };
}
