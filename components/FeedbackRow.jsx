'use client';

import { approved, Flourish } from 'flourishes';
import { useState } from 'react';
import './FeedbackRow.css';

const LABELS = { ask: 'Was this helpful?', thanks: 'Thanks for telling us', up: 'Helpful', down: 'Not helpful' };
const disapproved = { ...approved, color: '#ff6f61' }; // the same thumb, and the css turns it over

// Was this any good? One press answers it, and another one takes it back.
//   <FeedbackRow onChange={(answer) => rate(answer)} />
// answer is 'up', 'down' or null. Leave out value and the row remembers it by itself.
export function FeedbackRow({ value, onChange, labels }) {
  const words = { ...LABELS, ...labels };
  const [ownAnswer, setOwnAnswer] = useState(null);
  const answer = value === undefined ? ownAnswer : value;
  const change = (name) => (isOn) => {
    const newAnswer = isOn ? name : null;
    setOwnAnswer(newAnswer);
    onChange?.(newAnswer);
  };
  return (
    <div className="feedback-row" role="group" aria-label={words.ask}>
      <span className="feedback-words" role="status">
        <span data-on={!answer || undefined} aria-hidden={Boolean(answer)}>{words.ask}</span>
        <span data-on={answer ? true : undefined} aria-hidden={!answer}>{words.thanks}</span>
      </span>
      <Flourish of={approved} isOn={answer === 'up'} onChange={change('up')} label={words.up} size={24} className="feedback-thumb" />
      <Flourish of={disapproved} isOn={answer === 'down'} onChange={change('down')} label={words.down} size={24} className="feedback-thumb feedback-down" />
    </div>
  );
}
