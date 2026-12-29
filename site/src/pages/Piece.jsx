import { pieces } from 'virtual:facts';
import { files } from 'virtual:sources';
import { Code, Tabs } from '../parts/Code.jsx';
import { PIECES } from '../pieceList.js';
import { SHOWS } from '../pieces.jsx';
import { PACKAGE } from '../project.js';

export default function Piece({ piece }) {
  const { name, title, about } = piece;
  const Show = SHOWS[name];
  const { use, usage } = pieces[name];
  const [jsx, css] = files[name];
  return (
    <div className="detail">
      <nav className="side" aria-label="Components">
        {PIECES.map((other) => <a key={other.name} href={`/${other.name}`} aria-current={other === piece ? 'page' : undefined}>{other.title}</a>)}
      </nav>
      <article>
        <header>
          <h1>{title}</h1>
          <p className="lead">{about}. {use}</p>
        </header>
        <div className="show"><div className="stage bench"><Show /></div></div>
        <Tabs
          label="Code"
          tabs={[
            { name: 'Use it', content: <div className="stack"><Code>{`npx ${PACKAGE} add ${name}`}</Code><Code>{usage}</Code></div> },
            { name: jsx.name, content: <Code>{jsx.text}</Code> },
            { name: css.name, content: <Code>{css.text}</Code> },
          ]}
        />
      </article>
    </div>
  );
}
