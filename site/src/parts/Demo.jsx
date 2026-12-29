import { line, solid } from 'flourishes/draw';
import { Product as After } from '../demo/after/Product.jsx';
import { Product as Before } from '../demo/before/Product.jsx';

const LAMP = solid('M23 12h18l9 22H14z', { corner: 5 }) + line('M32 36v15M22 53h20');

function Shop({ title, scan, children }) {
  return (
    <article className="card">
      <div className="stage shop">
        <svg viewBox="0 0 64 64" aria-hidden="true" dangerouslySetInnerHTML={{ __html: LAMP }} />
        <p><b>Desk lamp</b><span>$38</span></p>
        {children}
      </div>
      <div className="card-line"><p><b>{title}</b><span>Feel score {scan.score}</span></p></div>
    </article>
  );
}

export function Demo({ scans }) {
  return (
    <div className="demo">
      <Shop title="Without flourishes" scan={scans.before}><Before /></Shop>
      <Shop title="With flourishes" scan={scans.after}><After /></Shop>
    </div>
  );
}
