'use client';

// What people get from 'flourishes': the same as 'flourishes/vanilla', plus the React parts.
import { createElement, memo, useEffect, useId, useRef } from 'react';
import { connectFlourish } from './engine/connect.js';
import { createPlayer, drawFlourish, withEffect } from './engine/player.js';
import { addTapBuzz } from './sound/tapBuzz.js';

export * from './vanilla.js';

// The player changes the drawing for every frame, so React draws it once and then stays away.
const Icon = memo(function Icon({ svg, flourish, id, isOn, size }) {
  const width = typeof size === 'number' ? `${size}px` : size;
  return createElement('svg', {
    ref: svg,
    viewBox: '0 0 64 64',
    'aria-hidden': true,
    style: { display: 'block', flex: 'none', width, height: width, overflow: 'visible' },
    dangerouslySetInnerHTML: { __html: drawFlourish(flourish, 0, id, isOn ? 1 : 0) },
  });
}, (before, after) => before.flourish === after.flourish && before.size === after.size);

const useSvgId = () => `flourish${useId().replace(/\W/g, '')}`;

function useNewest(value) {
  const ref = useRef(value);
  useEffect(() => { ref.current = value; });
  return ref;
}

// A button that plays a flourish when you press it. Other props go to the button.
//   <Flourish of={liked} label="Like" isOn={isLiked} onChange={setIsLiked} />
//   <Flourish of={google} effect={false}>Continue with Google</Flourish>
//   <Flourish of={loading} until={() => save(file)}>Save</Flourish>
export function Flourish({ of, label, isOn, defaultOn = false, sound = true, effect = true, until, onChange, onFrame, size = '1.5em', style, children, ...props }) {
  const flourish = withEffect(of, effect);
  const button = useRef(null);
  const svg = useRef(null);
  const controls = useRef(null);
  const newest = useNewest({ until, onChange, onFrame, isOn });
  const id = useSvgId();
  const startsOn = Boolean(flourish.toggles && (isOn ?? defaultOn));

  useEffect(() => {
    controls.current = connectFlourish(button.current, svg.current, flourish, {
      id,
      isOn: newest.current.isOn ?? defaultOn,
      hasSound: sound,
      until: () => newest.current.until?.(),
      onChange: (newIsOn) => newest.current.onChange?.(newIsOn),
      onFrame: (time) => newest.current.onFrame?.(time),
    });
    return controls.current.remove;
  }, [flourish, sound, id]);

  // When your state changes for another reason than a press.
  useEffect(() => { if (isOn !== undefined) controls.current.set(isOn, { isQuiet: true }); }, [isOn]);

  return createElement('button', {
    type: 'button',
    'aria-label': label ?? (children ? undefined : flourish.name),
    ...props,
    ref: button,
    style: { display: 'inline-flex', alignItems: 'center', gap: '.5em', touchAction: 'manipulation', ...style },
  }, createElement(Icon, { svg, flourish, id, isOn: startsOn, size }), children);
}

// One small tick for every tap on an iPhone, for a button of your own. Flourish has it already.
export function useTapBuzz(ref) {
  useEffect(() => (ref.current ? addTapBuzz(ref.current) : undefined), [ref]);
}

// For a flourish that nobody presses, like an error that comes back from a server.
//   const [icon, player] = useFlourish(failed);   player.current.play();
export function useFlourish(of, { size = '1.5em', sound = true, effect = true, isOn = false, onFrame, onEnd } = {}) {
  const flourish = withEffect(of, effect);
  const svg = useRef(null);
  const player = useRef(null);
  const newest = useNewest({ onFrame, onEnd });
  const id = useSvgId();
  const startsOn = useRef(isOn); // from then on, use play() and turnOff()

  useEffect(() => {
    player.current = createPlayer(svg.current, flourish, {
      id,
      isOn: startsOn.current,
      hasSound: sound,
      onFrame: (time) => newest.current.onFrame?.(time),
      onEnd: () => newest.current.onEnd?.(),
    });
    return () => player.current.stop();
  }, [flourish, sound, id]);

  return [createElement(Icon, { svg, flourish, id, isOn: startsOn.current, size }), player];
}
