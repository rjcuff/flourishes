'use client';

import { starred, useFlourish, useTapBuzz } from 'flourishes';
import { useEffect, useId, useRef, useState } from 'react';
import './StarRating.css';

const STARS = [1, 2, 3, 4, 5];
const STEP = 45; // ms between one star and the next

function Star({ isOn, delay, isLast }) {
  const [icon, player] = useFlourish(starred, { size: 32, isOn });
  const was = useRef(isOn);
  useEffect(() => {
    if (was.current === isOn) return undefined;
    const timer = setTimeout(() => {
      was.current = isOn;
      if (isOn) player.current.play({ isQuiet: !isLast }); else player.current.turnOff({ isQuiet: !isLast });
    }, delay);
    return () => clearTimeout(timer);
  }, [isOn, delay, isLast, player]);
  return icon;
}

// One to five stars. Press one, or slide over them. The arrow keys work too.
//   <StarRating value={stars} onChange={setStars} />
export function StarRating({ value, onChange, label = 'Rating' }) {
  const [ownValue, setOwnValue] = useState(0);
  const stars = value ?? ownValue;
  const [before, setBefore] = useState(stars);
  const group = useRef(null);
  const isDown = useRef(false);
  const id = useId();
  useTapBuzz(group);

  function change(newStars) {
    if (newStars === stars) return;
    setBefore(stars);
    setOwnValue(newStars);
    onChange?.(newStars);
  }
  function follow(event) {
    if (!isDown.current) return;
    const { left, width } = group.current.getBoundingClientRect();
    change(Math.min(5, Math.max(1, Math.ceil(((event.clientX - left) / width) * 5))));
  }

  return (
    <div
      ref={group} className="star-rating" role="radiogroup" aria-label={label}
      onPointerDown={(event) => { isDown.current = true; follow(event); }} onPointerMove={follow}
      onPointerUp={() => { isDown.current = false; }} onPointerCancel={() => { isDown.current = false; }} onPointerLeave={() => { isDown.current = false; }}
    >
      {STARS.map((star) => {
        const isOn = star <= stars;
        const delay = STEP * Math.max(0, isOn ? star - before - 1 : before - star);
        return (
          <label key={star}>
            <input type="radio" name={id} checked={star === stars} onChange={() => change(star)} aria-label={star === 1 ? '1 star' : `${star} stars`} />
            <Star isOn={isOn} delay={delay} isLast={isOn ? star === stars : star === stars + 1} />
          </label>
        );
      })}
    </div>
  );
}
