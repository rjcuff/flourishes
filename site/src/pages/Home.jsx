import { useState } from 'react';
import { code } from 'virtual:facts';
import { scans } from 'virtual:scans';
import { RULES } from '../../../agent/words.js';
import { LOGO_RULES } from '../../../agent/logos.js';
import { GROUPS } from '../library.js';
import { Card } from '../parts/Card.jsx';
import { Code, Command, CopyButton, Tabs } from '../parts/Code.jsx';
import { EffectPill } from '../parts/EffectPill.jsx';
import { Console } from '../parts/Console.jsx';
import { Heading } from '../parts/Heading.jsx';
import { Pieces } from '../parts/Pieces.jsx';
import { Demo } from '../parts/Demo.jsx';
import { ABOUT, PACKAGE } from '../project.js';

const ASKS = [
  'Add a like button that feels good',
  'Use flourishes to fix the dead spots',
  'Make a flourish for when someone checks in',
];

function Library() {
  const [group, setGroup] = useState(GROUPS[0]);
  const [isPicked, setIsPicked] = useState(false);
  const [hasEffect, setHasEffect] = useState(true);
  return (
    <section id="library" className="section">
      <Heading title="Go on, press one" />
      <div className="pills" role="group" aria-label="Show">
        {GROUPS.map((entry) => (
          <button key={entry.name} type="button" className="pill" aria-pressed={entry === group} onClick={() => { setGroup(entry); setIsPicked(true); }}>
            {entry.name} <span>{entry.entries.length}</span>
          </button>
        ))}
        {group.name === 'Logos' && <EffectPill isOn={hasEffect} onChange={setHasEffect} />}
      </div>
      <ul className="cards" data-picked={isPicked || undefined}>
        {group.entries.map((entry) => <Card key={entry.name} entry={entry} effect={hasEffect} />)}
      </ul>
      {group.name === 'Logos' && <p className="note">{LOGO_RULES}</p>}
    </section>
  );
}

function Agent() {
  const { score, spots, answering, deadSpots } = scans.before;
  return (
    <section id="agent" className="section">
      <Heading title="Find where nothing answers">Feel Agent scans your code. Your coding agent fixes what it finds.</Heading>
      <Demo scans={scans} />
      <div className="terminal">
        <p className="terminal-command"><code>npx {PACKAGE} scan</code></p>
        <p className="terminal-score"><b>Feel score {score}</b> {answering} of {spots} spots answer when you touch them</p>
        <ul>
          {Object.entries(RULES).map(([rule, { title }]) => {
            const found = deadSpots.filter((spot) => spot.rule === rule);
            return found.length > 0 && (
              <li key={rule}>
                <b>{found.length}</b>
                <div>
                  <p>{title}</p>
                  {found.map(({ path, line, label, flourish }) => <code key={line}>{path}:{line}{label && ` "${label}"`}{flourish && <i>try {flourish}</i>}</code>)}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
      <p className="note">A real scan of the shop on the left. It runs on your computer and changes nothing.</p>
    </section>
  );
}

function Skill() {
  return (
    <section id="skill" className="section split">
      <div>
        <Heading title="Then just ask for it">One command teaches your agent the whole library.</Heading>
        <ul className="asks">
          {ASKS.map((ask) => <li key={ask}><CopyButton text={ask} label="Copy this" className="ask">{ask}</CopyButton></li>)}
        </ul>
      </div>
      <Tabs
        label="Ways to install"
        tabs={[
          { name: 'Skill', content: <Code>{`npx ${PACKAGE} skill`}</Code> },
          { name: 'MCP', content: <Code>{`claude mcp add ${PACKAGE} -- npx -y ${PACKAGE} mcp`}</Code> },
          { name: 'By hand', content: <Code>{`npm install ${PACKAGE}\n\n${code.liked.react}`}</Code> },
        ]}
      />
    </section>
  );
}

export default function Home() {
  return (
    <>
      <section className="hero">
        <h1>Make your app feel<br />as good as it looks</h1>
        <p className="lead">{ABOUT}</p>
        <Console />
        <div className="actions">
          <a className="button" href="/#library">Browse library</a>
          <Command>{`npx ${PACKAGE} skill`}</Command>
        </div>
      </section>
      <Library />
      <Pieces />
      <Agent />
      <Skill />
    </>
  );
}
