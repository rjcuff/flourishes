'use client';

import { Flourish, followed } from 'flourishes';
import { useCallback, useEffect, useRef, useState } from 'react';
import './FollowButton.css';

// Follow, and Following.
//   <FollowButton isFollowing={isFollowing} onChange={setIsFollowing} />
// Leave out isFollowing and the button remembers it by itself.
export function FollowButton({ isFollowing, onChange, labels = ['Follow', 'Following'] }) {
  const [isOwnFollowing, setIsOwnFollowing] = useState(false);
  const isOn = isFollowing ?? isOwnFollowing;
  const words = useRef(null);
  const shown = useRef(isOn);

  // Both words start in the same place. --near moves the shorter one to the middle.
  const place = useCallback(() => {
    const box = words.current;
    box.parentElement.style.setProperty('--near', `${(box.offsetWidth - box.children[shown.current ? 1 : 0].offsetWidth) / 2}px`);
  }, []);
  useEffect(() => { shown.current = isOn; place(); }, [isOn, place]);
  useEffect(() => {
    const button = words.current.parentElement;
    const watcher = new ResizeObserver(() => {
      button.dataset.still = '';
      place();
      button.getBoundingClientRect();
      delete button.dataset.still;
    });
    watcher.observe(words.current);
    return () => watcher.disconnect();
  }, [place]);

  function change(newIsOn) {
    setIsOwnFollowing(newIsOn);
    onChange?.(newIsOn);
  }
  return (
    <Flourish of={followed} isOn={isOn} onChange={change} size={22} className="follow-button" aria-label={labels[0]}>
      <span ref={words} className="follow-words">
        {labels.map((label, i) => <span key={label} data-on={isOn === (i === 1) || undefined}>{label}</span>)}
      </span>
    </Flourish>
  );
}
