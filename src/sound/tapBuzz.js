// Safari has no way to buzz from code. But it has its own switch, <input type="checkbox" switch>,
// and that one gives a real tick when a finger flips it. So a hidden one gets flipped by every tap.
//
// How to do that comes from web-haptics by Lochie Axon and ios-haptics by Tijn (both MIT).
// Since iOS 26.5 it only works for a real tap, never for a click from code. That is why the label is there.
const SWITCH_ID = 'flourishes-tap-switch';

const hasNativeSwitch = () => typeof HTMLInputElement !== 'undefined' && 'switch' in HTMLInputElement.prototype;

function addSwitch() {
  const input = document.createElement('input');
  input.type = 'checkbox';
  input.id = SWITCH_ID;
  input.setAttribute('switch', '');
  input.setAttribute('aria-hidden', 'true');
  input.tabIndex = -1;
  input.style.display = 'none';
  document.body.append(input);
}

// Gives a button one real tick on an iPhone, at the moment the finger lets go. It adds an
// invisible label inside the button. A tap on it flips a hidden switch, and still counts as a
// tap on the button. Returns a function that takes it out again.
export function addTapBuzz(button) {
  if (!hasNativeSwitch() || navigator.maxTouchPoints === 0) return () => {};
  if (!document.getElementById(SWITCH_ID)) addSwitch();

  const label = document.createElement('label');
  label.htmlFor = SWITCH_ID;
  label.setAttribute('aria-hidden', 'true');
  label.style.cssText = 'position: absolute; inset: 0; z-index: 1; cursor: inherit; -webkit-tap-highlight-color: transparent';
  if (getComputedStyle(button).position === 'static') button.style.position = 'relative';
  button.append(label);
  // New text in a button can wipe out everything else in it.
  const observer = new MutationObserver(() => { if (label.parentNode !== button) button.append(label); });
  observer.observe(button, { childList: true });
  return () => {
    observer.disconnect();
    label.remove();
  };
}
