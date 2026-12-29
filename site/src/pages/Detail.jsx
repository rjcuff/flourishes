import { useRef, useState } from 'react';
import { code } from 'virtual:facts';
import { sources } from 'virtual:sources';
import { LIBRARY } from '../library.js';
import { Code, Tabs } from '../parts/Code.jsx';
import { Timeline } from '../parts/Timeline.jsx';
import { Still, Toy } from '../parts/Toy.jsx';
import { PACKAGE } from '../project.js';

const SPEEDS = [[1, 'Normal'], [0.3, 'Slow'], [0.1, 'Slower']];

export default function Detail({ entry }) {
  const { name, title, about } = entry;
  const [speed, setSpeed] = useState(1);
  const toy = useRef(null);
  const timeline = useRef(null);
  const at = LIBRARY.indexOf(entry);
  const previous = LIBRARY.at(at - 1);
  const next = LIBRARY[(at + 1) % LIBRARY.length];

  function change(newSpeed) {
    setSpeed(newSpeed);
    toy.current.setSpeed(newSpeed);
    toy.current.play({ isQuiet: newSpeed !== 1 });
  }

  return (
    <div className="detail">
      <nav className="side" aria-label="Library">
        {LIBRARY.map((other) => <a key={other.name} href={`/${other.name}`} aria-current={other === entry ? 'page' : undefined}><Still entry={other} />{other.title}</a>)}
      </nav>
      <article>
        <header>
          <h1>{title}</h1>
          <p className="lead">{about}. {code[name].use}</p>
        </header>
        <div className="show">
          <Toy entry={entry} controls={toy} className="stage big" onFrame={(time) => timeline.current?.show(time)} />
          <Timeline entry={entry} controls={timeline} onSeek={(time) => toy.current.seek(time)} />
          <div className="pills" role="group" aria-label="Speed">
            {SPEEDS.map(([value, label]) => <button key={value} type="button" className="pill" aria-pressed={value === speed} onClick={() => change(value)}>{label}</button>)}
            <span className="note">Drag the line to move through time</span>
          </div>
        </div>
        <Tabs
          label="Code"
          tabs={[
            { name: 'React', content: <Code>{code[name].react}</Code> },
            { name: 'Plain JavaScript', content: <Code>{`import { addFlourish, ${name} } from '${PACKAGE}/vanilla';\n\naddFlourish(document.querySelector('button'), ${name});`}</Code> },
            { name: 'Source', content: <Code>{sources[name]}</Code> },
          ]}
        />
        <nav className="turn" aria-label="More">
          <a href={`/${previous.name}`}><Still entry={previous} size={32} />{previous.title}</a>
          <a href={`/${next.name}`}>{next.title}<Still entry={next} size={32} /></a>
        </nav>
      </article>
    </div>
  );
}
