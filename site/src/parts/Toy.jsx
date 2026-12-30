import { connectFlourish, drawFlourish } from 'flourishes/vanilla';
import { memo, useEffect, useId, useImperativeHandle, useRef } from 'react';

const Drawing = memo(function Drawing({ svg, flourish, id }) {
  return <svg ref={svg} viewBox="0 0 64 64" aria-hidden="true" dangerouslySetInnerHTML={{ __html: drawFlourish(flourish, 0, id) }} />;
}, (before, after) => before.flourish === after.flourish);

const wait = (ms) => new Promise((resolve) => { setTimeout(resolve, ms); });

// A flourish on show: press it to play.
// controls gets { play, seek, setSpeed }.
// effect false leaves out what happens around a logo.
export function Toy({ entry, effect = true, controls, onFrame, onPlay, className = '', children }) {
  const button = useRef(null);
  const svg = useRef(null);
  const live = useRef(null);
  const newest = useRef({});
  const id = `toy${useId().replace(/\W/g, '')}`;
  const { title } = entry;
  const flourish = effect ? entry.flourish : entry.flourish.plain ?? entry.flourish;
  useEffect(() => { newest.current = { onFrame, onPlay }; });

  useEffect(() => {
    live.current = connectFlourish(button.current, svg.current, flourish, {
      id,
      until: () => (flourish.loop ? wait(900) : undefined),
      onFrame: (time) => newest.current.onFrame?.(time),
      onChange: () => newest.current.onPlay?.(),
    });
    return live.current.remove;
  }, [flourish, id]);
  useImperativeHandle(controls, () => ({
    play: (options) => live.current.play(options),
    seek: (time) => live.current.seek(time),
    setSpeed: (speed) => live.current.setSpeed(speed),
  }), []);

  return (
    <button ref={button} type="button" className={`toy ${className}`} aria-label={`Play ${title}`}>
      <Drawing svg={svg} flourish={flourish} id={id} />
      {children}
    </button>
  );
}

// The same icon, standing still.
export function Still({ entry, size = 24 }) {
  const id = `still${useId().replace(/\W/g, '')}`;
  return <svg className="still" width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" dangerouslySetInnerHTML={{ __html: drawFlourish(entry.flourish, 0, id) }} />;
}
