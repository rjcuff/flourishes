'use client';

import { checked, Flourish } from 'flourishes';
import { useState } from 'react';
import './TaskRow.css';

// Something to do, and to cross off.
//   <TaskRow isDone={task.isDone} onChange={(isDone) => update(task.id, { isDone })}>{task.name}</TaskRow>
// Leave out isDone and the row remembers it by itself.
export function TaskRow({ isDone, onChange, children }) {
  const [isOwnDone, setIsOwnDone] = useState(false);
  const isOn = isDone ?? isOwnDone;
  function change(newIsOn) {
    setIsOwnDone(newIsOn);
    onChange?.(newIsOn);
  }
  return (
    <Flourish of={checked} isOn={isOn} onChange={change} size={24} className="task-row" role="checkbox" aria-checked={isOn}>
      <span className="task-text"><span>{children}</span></span>
    </Flourish>
  );
}
