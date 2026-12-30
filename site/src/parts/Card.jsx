import { code } from 'virtual:facts';
import { PACKAGE } from '../project.js';
import { CopyButton } from './Code.jsx';
import { Toy } from './Toy.jsx';

// entry is from library.js or shared.js. A shared one says who made it.
export function Card({ entry, effect = true }) {
  const { name, title, about, by } = entry;
  const { react, plain } = code[name] ?? {};
  return (
    <li className="card">
      <Toy entry={entry} effect={effect} className="stage" />
      <div className="card-line">
        {by
          ? <p><b>{title}</b><span>By {by.link ? <a href={by.link}>{by.name}</a> : by.name}</span></p>
          : <a href={`/${name}`}><b>{title}</b><span>{about}</span></a>}
        <CopyButton text={by ? `npx ${PACKAGE} add ${name}` : (!effect && plain) || react} label={`Copy ${by ? 'the command that adds' : 'the code of'} ${title}`} />
      </div>
    </li>
  );
}
