// Turns what happens around the logos on and off.
export const EffectPill = ({ isOn, onChange }) => (
  <button type="button" role="switch" className="pill effect-pill" aria-checked={isOn} onClick={() => onChange(!isOn)}>
    <i aria-hidden="true" />Effect
  </button>
);
