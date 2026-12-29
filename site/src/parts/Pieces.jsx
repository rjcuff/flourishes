import { PIECES } from '../pieceList.js';
import { SHOWS } from '../pieces.jsx';
import { PACKAGE } from '../project.js';
import { CopyButton } from './Code.jsx';
import { Heading } from './Heading.jsx';

export function Pieces() {
  return (
    <section id="components" className="section">
      <Heading title="Ready to drop in">Copy one, and it is yours to change.</Heading>
      <ul className="cards pieces">
        {PIECES.map(({ name, title, about }) => {
          const Show = SHOWS[name];
          return (
            <li key={name} className="card">
              <div className="stage bench"><Show /></div>
              <div className="card-line">
                <a href={`/${name}`}><b>{title}</b><span>{about}</span></a>
                <CopyButton text={`npx ${PACKAGE} add ${name}`} label={`Copy the command that adds ${title}`} />
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
