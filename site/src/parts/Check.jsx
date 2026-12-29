import { play } from '../../../src/sound/play.js';

// A checkbox. The real one lies on top, so the keyboard and screen readers get what they know.
export function Check({ isOn, onChange, children }) {
  function change(event) {
    play(event.target.checked ? 'tap' : 'release', { force: 0.5 });
    onChange(event.target.checked);
  }
  return (
    <label className="check">
      <input type="checkbox" checked={isOn} onChange={change} />
      <svg viewBox="0 0 18 18" aria-hidden="true"><rect width="18" height="18" rx="6" /><path d="M5 9.4l2.7 2.7L13 6.6" pathLength="1" /></svg>
      {children}
    </label>
  );
}
