import { DOCS } from '../docs.jsx';
import { Code } from '../parts/Code.jsx';

export default function Docs({ doc }) {
  const next = DOCS[DOCS.indexOf(doc) + 1];
  return (
    <div className="detail">
      <nav className="side" aria-label="Docs">
        {DOCS.map(({ path, title }) => <a key={path} href={`/${path}`} aria-current={path === doc.path ? 'page' : undefined}>{title}</a>)}
      </nav>
      <article className="docs">
        <header>
          <h1>{doc.title}</h1>
          <p className="lead">{doc.about}</p>
        </header>
        {doc.parts.map(({ title, text, code, list }) => (
          <section key={title}>
            <h2>{title}</h2>
            {text && <p>{text}</p>}
            {code && <Code>{code}</Code>}
            {list && <ul className="feels">{list.map(([what, about], i) => <li key={i}><b>{what}</b>{about}</li>)}</ul>}
          </section>
        ))}
        {next && <a className="next" href={`/${next.path}`}><span>Next</span>{next.title}</a>}
      </article>
    </div>
  );
}
