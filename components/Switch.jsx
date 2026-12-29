'use client';

import { playSound, useTapBuzz } from 'flourishes';
import { useRef, useState } from 'react';
import './Switch.css';

// On and off.
//   <Switch label="Reminders" isOn={isOn} onChange={setIsOn} />
// Leave out isOn and the switch remembers it by itself.
export function Switch({ label, isOn, onChange, ...props }) {
  const [isOwnOn, setIsOwnOn] = useState(false);
  const isNowOn = isOn ?? isOwnOn;
  const button = useRef(null);
  useTapBuzz(button);

  function press() {
    playSound(isNowOn ? 'off' : 'on', { buzz: isNowOn ? 14 : 20 });
    setIsOwnOn(!isNowOn);
    onChange?.(!isNowOn);
  }
  return (
    <button {...props} ref={button} type="button" role="switch" aria-checked={isNowOn} aria-label={label} className="switch" onClick={press}>
      <span className="switch-knob" />
    </button>
  );
}
