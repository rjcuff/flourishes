'use client';

import { Flourish, liked } from 'flourishes';
import { useState } from 'react';
import './LikeButton.css';

const number = new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 });

// Both numbers, one above the other. Only the digits that differ move.
function Count({ off, on, isOn }) {
  const pairs = off.length === on.length ? [...off].map((digit, i) => [digit, on[i]]) : [[off, on]];
  return (
    <span className="like-count" data-on={isOn || undefined} aria-hidden="true">
      {pairs.map(([before, after], i) => (
        <span key={i} className="like-digit" style={{ '--turn': pairs.length - 1 - i }}>
          {before === after ? before : <><span>{before}</span><span>{after}</span></>}
        </span>
      ))}
    </span>
  );
}

// A heart with its count.
//   <LikeButton others={128} isLiked={isLiked} onChange={setIsLiked} />
// others is how many other people like it. Leave out isLiked and the button remembers it by itself.
export function LikeButton({ others = 0, isLiked, onChange, label = 'Like' }) {
  const [isOwnLiked, setIsOwnLiked] = useState(false);
  const isOn = isLiked ?? isOwnLiked;
  function change(newIsOn) {
    setIsOwnLiked(newIsOn);
    onChange?.(newIsOn);
  }
  return (
    <Flourish of={liked} isOn={isOn} onChange={change} size={24} className="like-button" aria-label={`${label}, ${others + (isOn ? 1 : 0)}`}>
      <Count off={number.format(others)} on={number.format(others + 1)} isOn={isOn} />
    </Flourish>
  );
}
