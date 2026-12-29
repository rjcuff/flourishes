import { Card } from '../parts/Card.jsx';
import { Code, CopyButton } from '../parts/Code.jsx';
import { Heading } from '../parts/Heading.jsx';
import { SHARED } from '../shared.js';
import { PACKAGE, REPOSITORY } from '../project.js';

const ASK = `Make a flourish for when someone checks in. Start with npx ${PACKAGE} new --share checked-in`;
const STEPS = [
  { title: 'Make one', text: 'Ask your coding agent.', content: <CopyButton text={ASK} label="Copy this" className="ask">{ASK}</CopyButton> },
  { title: 'Look at it', text: 'See every frame, and what is wrong.', content: <Code>{`npx ${PACKAGE} check checked-in.json\nnpx ${PACKAGE} strip checked-in.json`}</Code> },
  { title: 'Send it in', text: 'Opens GitHub with everything filled in.', content: <Code>{`npx ${PACKAGE} share checked-in.json`}</Code> },
];

export default function Community() {
  return (
    <div className="section community">
      <header>
        <h1>Community</h1>
        <p className="lead">Made by people for their own apps. Free to use in yours.</p>
      </header>
      <ul className="cards">
        {SHARED.map((entry) => <Card key={entry.name} entry={entry} />)}
        <li className="card card-open">
          <button type="button" className="stage" onClick={() => document.getElementById('add-yours').scrollIntoView()}>Yours goes here</button>
        </li>
      </ul>
      <section id="add-yours">
        <Heading title="Add yours">Your name and your link go with it.</Heading>
        <ol className="steps">
          {STEPS.map(({ title, text, content }) => <li key={title}><h3>{title}</h3><p>{text}</p>{content}</li>)}
        </ol>
        <p className="note">A shared flourish is only data, so no stranger's code runs in your app. <a href={`${REPOSITORY}/blob/main/CONTRIBUTING.md`}>How to contribute</a></p>
      </section>
    </div>
  );
}
