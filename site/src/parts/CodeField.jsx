const PLACES = [0, 1, 2, 3, 4, 5];

// The code from the email. state is open, busy, wrong or right.
export function CodeField({ ref, code, state, onType }) {
  // You always type at the end, so the light is always where the next digit goes.
  const toEnd = ({ currentTarget: field }) => { const { length } = field.value; if (field.selectionStart !== length || field.selectionEnd !== length) field.setSelectionRange(length, length); };
  return (
    <div className="otp" data-state={state} style={{ '--at': Math.min(code.length, 5) }}>
      <input ref={ref} value={code} onChange={(event) => onType(event.target.value)} onSelect={toEnd} readOnly={state !== 'open'} inputMode="numeric" autoComplete="one-time-code" aria-label="Code with 6 digits" aria-invalid={state === 'wrong' || undefined} aria-describedby="problem" />
      {PLACES.map((i) => <div key={i} className="otp-place" style={{ '--i': i }} aria-hidden="true">{code[i] && <span key={code[i]}>{code[i]}</span>}</div>)}
      <i className="otp-ring" aria-hidden="true" />
      <svg className="otp-right" viewBox="0 0 60 60" aria-hidden="true"><path pathLength="1" d="M19 31l8 8 15-17" /></svg>
    </div>
  );
}
