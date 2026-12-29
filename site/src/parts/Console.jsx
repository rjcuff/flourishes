import { LIBRARY } from '../library.js';
import { Toy } from './Toy.jsx';

const SHOWN = ['liked', 'saved', 'sent', 'copied', 'deleted', 'done', 'failed', 'notified'].map((name) => LIBRARY.find((entry) => entry.name === name));

// The first thing on the page: a few flourishes to press.
export function Console() {
  return (
    <div className="console keys">
      {SHOWN.map((entry) => <Toy key={entry.name} entry={entry} className="key" />)}
    </div>
  );
}
