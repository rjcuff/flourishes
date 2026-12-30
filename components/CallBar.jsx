'use client';

import { Flourish, joined, playSound, silenced, useFlourish, useTapBuzz } from 'flourishes';
import { useEffect, useRef, useState } from 'react';
import './CallBar.css';

const LABELS = { join: 'Join call', mute: 'Mute microphone', leave: 'Leave call' };
const HANG_UP = 'M8 36.5C8 26 19 20.5 32 20.5S56 26 56 36.5v2.2a4.6 4.6 0 0 1-5.7 4.5l-7-1.7A4.6 4.6 0 0 1 39.8 37v-4.2C35 31.2 29 31.2 24.2 32.8V37a4.6 4.6 0 0 1-3.5 4.5l-7 1.7A4.6 4.6 0 0 1 8 38.7z';

const two = (number) => String(number).padStart(2, '0');
function getTime(seconds) {
  const [hours, minutes] = [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60];
  return `${hours ? `${hours}:${two(minutes)}` : minutes}:${two(seconds % 60)}`;
}

// How long it has been. It starts at 0 every time that it appears.
function Clock() {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    const start = Date.now();
    const timer = setInterval(() => setSeconds(Math.floor((Date.now() - start) / 1000)), 250);
    return () => clearInterval(timer);
  }, []);
  return <span className="call-clock">{getTime(seconds)}</span>;
}

// Join a call, mute yourself, and leave.
//   <CallBar isIn={isIn} onChange={setIsIn} isMuted={isMuted} onMute={setIsMuted} />
// Leave out isIn or isMuted and the bar remembers it by itself.
export function CallBar({ isIn, onChange, isMuted, onMute, labels }) {
  const words = { ...LABELS, ...labels };
  const [isOwnIn, setIsOwnIn] = useState(false);
  const [isOwnMuted, setIsOwnMuted] = useState(false);
  const isOn = isIn ?? isOwnIn;
  const isQuiet = isMuted ?? isOwnMuted;
  const [camera, cameraPlayer] = useFlourish(joined, { size: 26 });
  const join = useRef(null);
  const leave = useRef(null);
  const wasOn = useRef(isOn);
  useTapBuzz(join);
  useTapBuzz(leave);

  // The button you were on is gone, so you go on to the one that takes you back.
  useEffect(() => {
    if (wasOn.current === isOn) return;
    wasOn.current = isOn;
    const [from, to] = isOn ? [join, leave] : [leave, join];
    if (document.activeElement === from.current || document.activeElement === document.body) to.current.focus({ preventScroll: true });
  }, [isOn]);

  function change(newIsOn) {
    if (newIsOn) cameraPlayer.current.play(); else playSound('close', { buzz: 24 });
    setIsOwnIn(newIsOn);
    onChange?.(newIsOn);
  }
  function mute(newIsMuted) {
    setIsOwnMuted(newIsMuted);
    onMute?.(newIsMuted);
  }

  return (
    <div className="call-bar" data-in={isOn || undefined} role="group" aria-label={words.join}>
      <button ref={join} type="button" className="call-join" aria-label={words.join} inert={isOn} onClick={() => change(true)} />
      <span className="call-face" aria-hidden="true">
        {camera}
        <span className="call-words">
          <span data-on={!isOn || undefined}>{words.join}</span>
          <span data-on={isOn || undefined}>{isOn && <Clock />}</span>
        </span>
      </span>
      <span className="call-tools" inert={!isOn}>
        <Flourish of={silenced} isOn={isQuiet} onChange={mute} label={words.mute} size={24} className="call-tool" />
        <button ref={leave} type="button" className="call-tool call-leave" aria-label={words.leave} onClick={() => change(false)}><svg viewBox="0 0 64 64" aria-hidden="true"><path d={HANG_UP} /></svg></button>
      </span>
    </div>
  );
}
