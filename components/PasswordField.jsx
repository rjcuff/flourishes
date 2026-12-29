'use client';

import { Flourish, hidden } from 'flourishes';
import { useRef, useState } from 'react';
import './PasswordField.css';

// A password you can have a look at.
//   <PasswordField name="password" autoComplete="current-password" />
// Every prop goes to the input. Give it an id if it has a label of its own.
export function PasswordField({ className = '', disabled, ...props }) {
  const [isHidden, setIsHidden] = useState(true);
  const input = useRef(null);

  function change(newIsHidden) {
    const { selectionStart, selectionEnd } = input.current;
    setIsHidden(newIsHidden);
    const isCalm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    input.current.animate([{ opacity: 0.2, filter: isCalm ? 'none' : 'blur(3px)' }, { opacity: 1, filter: 'none' }], { duration: 200, easing: 'ease-out' });
    // Some browsers put the cursor at the start when the kind of field changes.
    requestAnimationFrame(() => input.current?.setSelectionRange(selectionStart, selectionEnd));
  }

  return (
    <span className={`password-field ${className}`}>
      <input aria-label={props.id ? undefined : 'Password'} {...props} ref={input} disabled={disabled} type={isHidden ? 'password' : 'text'} autoCapitalize="off" spellCheck={false} />
      <Flourish
        of={hidden} isOn={isHidden} onChange={change} disabled={disabled} label="Hide password" size={22}
        onMouseDown={(event) => event.preventDefault()} // you stay in the field
      />
    </span>
  );
}
