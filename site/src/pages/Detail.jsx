import { useMemo, useRef, useState } from 'react';
import { code } from 'virtual:facts';
import { sources } from 'virtual:sources';
import { LOGO_RULES } from '../../../agent/logos.js';
import { EVERYTHING, LIBRARY, LOGOS } from '../library.js';
import { Code, Tabs } from '../parts/Code.jsx';
import { EffectPill } from '../parts/EffectPill.jsx';
import { Timeline } from '../parts/Timeline.jsx';
import { Still, Toy } from '../parts/Toy.jsx';
import { PACKAGE } from '../project.js';

const SPEEDS = [[1, 'Normal'], [0.3, 'Slow'], [0.1, 'Slower']];

export default function Detail({ entry }) {
  const { name, title, about } = entry;
  const [speed, setSpeed] = useState(1);
  const [hasEffect, setHasEffect] = useState(true);
  const { isLogo, plain } = entry.flourish;
  const shown = useMemo(() => (isLogo && !hasEffect ? { ...entry, flourish: plain } : entry), [entry, isLogo, hasEffect, plain]);
  const toy = useRef(null);
  const timeline = useRef(null);
  const at = EVERYTHING.indexOf(entry);
  const previous = EVERYTHING.at(at - 1);
  const next = EVERYTHING[(at + 1) % EVERYTHING.length];

  function change(newSpeed) {
    setSpeed(newSpeed);
    toy.current.setSpeed(newSpeed);
    toy.current.play({ isQuiet: newSpeed !== 1 });
  }

  return (
    <div className="detail">
      <nav className="side" aria-label={isLogo ? 'Logos' : 'Library'}>
        {(isLogo ? LOGOS : LIBRARY).map((other) => <a key={other.name} href={`/${other.name}`} aria-current={other === entry ? 'page' : undefined}><Still entry={other} />{other.title}</a>)}
      </nav>
      <article>
        <header>
          <h1>{title}</h1>
          <p className="lead">{about}. {code[name].use}</p>
        </header>
        <div className="show">
          <Toy entry={shown} controls={toy} className="stage big" onFrame={(time) => timeline.current?.show(time)} />
          <Timeline entry={shown} controls={timeline} onSeek={(time) => toy.current.seek(time)} />
          <div className="pills" role="group" aria-label="Speed">
            {SPEEDS.map(([value, label]) => <button key={value} type="button" className="pill" aria-pressed={value === speed} onClick={() => change(value)}>{label}</button>)}
            {isLogo && <EffectPill isOn={hasEffect} onChange={setHasEffect} />}
            <span className="note">Drag the line to move through time</span>
          </div>
        </div>
        <Tabs
          label="Code"
          tabs={[
            { name: 'React', content: <Code>{hasEffect || !isLogo ? code[name].react : code[name].plain}</Code> },
            { name: 'Plain JavaScript', content: <Code>{isLogo ? `import { addFlourish } from '${PACKAGE}/vanilla';\nimport { ${name} } from '${PACKAGE}/logos';\n\naddFlourish(document.querySelector('button'), ${name}${hasEffect ? '' : ', { effect: false }'});` : `import { addFlourish, ${name} } from '${PACKAGE}/vanilla';\n\naddFlourish(document.querySelector('button'), ${name});`}</Code> },
            !isLogo && { name: 'Source', content: <Code>{sources[name]}</Code> },
          ].filter(Boolean)}
        />
        {isLogo && <p className="note">{LOGO_RULES}</p>}
        <nav className="turn" aria-label="More">
          <a href={`/${previous.name}`}><Still entry={previous} size={32} />{previous.title}</a>
          <a href={`/${next.name}`}>{next.title}<Still entry={next} size={32} /></a>
        </nav>
      </article>
    </div>
  );
}
