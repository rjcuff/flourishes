import { copied, useFlourish } from 'flourishes';
import { useId, useState } from 'react';

export function CopyButton({ text, label = 'Copy', children, className = 'icon-button' }) {
  const [icon, player] = useFlourish(copied, { size: 24 });
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      window.prompt('Copy this:', text); // some browsers do not let a page copy
      return;
    }
    player.current.play();
  }
  return <button type="button" className={className} onClick={copy} aria-label={children ? undefined : label} title={label}>{children}{icon}</button>;
}

export function Command({ children }) {
  return <CopyButton text={children} label={`Copy ${children}`} className="command"><code>{children}</code></CopyButton>;
}

export function Code({ children }) {
  return (
    <div className="code">
      <pre tabIndex={0}><code>{children}</code></pre>
      <CopyButton text={children} label="Copy code" />
    </div>
  );
}

// tabs is a list of { name, content }.
export function Tabs({ tabs, label }) {
  const [open, setOpen] = useState(0);
  const id = useId();
  function onKeyDown(event) {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    const next = (open + step + tabs.length) % tabs.length;
    setOpen(next);
    event.currentTarget.children[next].focus();
  }
  return (
    <div className="tabs">
      <div role="tablist" aria-label={label} className="pills" onKeyDown={onKeyDown}>
        {tabs.map(({ name }, i) => (
          <button
            key={name} type="button" role="tab" className="pill" id={`${id}-${i}`} aria-controls={`${id}-panel`}
            aria-selected={i === open} tabIndex={i === open ? 0 : -1} onClick={() => setOpen(i)}
          >{name}</button>
        ))}
      </div>
      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-${open}`}>{tabs[open].content}</div>
    </div>
  );
}
