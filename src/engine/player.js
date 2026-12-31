import { play as playCue } from '../sound/play.js';
import { prepareSounds } from '../sound/speaker.js';
import { clamp } from './motion.js';
import { mixDrawings } from './mix.js';
import { move } from './shapes.js';

const MIX_TIME = 90; // ms. How long an interrupted flourish takes to join the new one
const FILL_TIME = 170; // ms. How fast an icon gets its color, from the hit on
const DRAIN_TIME = 240; // ms. And how fast it loses it
const DOWN_TIME = 70; // ms. The shortest press, so that a quick tap is seen as well
const CATCH_UP = 2.4; // once the answer is in, nobody should wait for the loop to end

const easeOut = (share) => 1 - (1 - share) ** 3;
const wantsLessMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// A logo has something small around it when it plays. With effect false it does not.
export const withEffect = (flourish, effect) => (effect ? flourish : flourish.plain ?? flourish);

// One moment of a flourish. fill goes from 0, in the color of the text, to 1, in its own.
// A logo is always in its own colors.
export function drawFlourish({ draw, color, isLogo }, time, id, fill = 0) {
  if (isLogo) return draw(time, id, 1);
  const share = Math.round(easeOut(fill) * 100);
  const paint = { 0: 'currentColor', 100: color }[share] ?? `color-mix(in srgb, ${color} ${share}%, currentColor)`;
  return `<g style="color:${paint}">${draw(time, id, easeOut(fill))}</g>`;
}

// When only places and strengths are new, the browser can keep the rest. That matters for a drawing with a lot in it.
const NAMES = ['transform', 'opacity', 'stroke-width'];
const CHANGES = / (?:transform|opacity|stroke-width)="([^"]*)"/g;
function putDrawing(svg, old, drawing) {
  const attributes = old && old.replace(CHANGES, '') === drawing.replace(CHANGES, '')
    ? [...svg.querySelectorAll(NAMES.map((name) => `[${name}]`).join())].flatMap((part) => [...part.attributes].filter(({ name }) => NAMES.includes(name)))
    : [];
  const values = [...drawing.matchAll(CHANGES)];
  if (attributes.length === 0 || attributes.length !== values.length) { svg.innerHTML = drawing; return; }
  attributes.forEach((attribute, i) => { if (attribute.value !== values[i][1]) attribute.value = values[i][1]; });
}

// Plays a flourish in an svg with viewBox="0 0 64 64".
//   id              a name for its gradients, used by no other icon on the page
//   isOn            starts it in its own color
//   onFrame(time)   after every frame
//   onEnd()         when a flourish has finished
export function createPlayer(svg, flourish, { id, isOn = false, hasSound = true, onFrame, onEnd } = {}) {
  let time = 0;
  let drawing = ''; // what is on the screen now
  let shown = ''; // the same, with the squash of the press
  let act = flourish; // or its failed version
  let run = null; // { from, age, isWaiting, wasWaiting, isQuiet }. from: what it interrupted
  let fill = isOn ? 1 : 0;
  let wantsFill = fill;
  let press = 0; // from 0 to 1, and a little past both
  let pressSpeed = 0;
  let isPressed = false;
  let pressedAt = 0;
  let isLeaving = false; // the finger is gone, and the press is still too short
  let frame = 0;
  let last = 0;
  let speed = 1;

  function show() {
    const now = drawFlourish(act, time, id, fill);
    drawing = run?.from && run.age < MIX_TIME ? mixDrawings(run.from, now, run.age / MIX_TIME) : now;
    // It sits on something: a press makes it lower and wider, and it springs up a little taller. A logo keeps its shape.
    const squash = move(flourish.isLogo ? { wide: 1 - 0.07 * press } : { wide: 1 + 0.05 * press, high: 1 - 0.07 * press, from: [32, 57] });
    const picture = `<g ${squash}>${drawing}</g>`;
    if (picture !== shown) putDrawing(svg, shown, picture);
    shown = picture;
    onFrame?.(time);
  }

  // Everything that sounds from start up to, but not including, end.
  function playSounds(start, end) {
    if (!hasSound || run.isQuiet) return;
    for (const [at, cue, force, buzz] of act.sounds) {
      if (at >= start && at < end) playCue(cue, { force, buzz });
    }
  }

  function moveRun(step) {
    run.age += step;
    const [loopStart, loopEnd] = flourish.loop ?? [];
    const isLooping = flourish.loop && time < loopEnd;
    let next = time + step * (isLooping && run.wasWaiting && !run.isWaiting ? CATCH_UP : 1);
    if (isLooping && run.isWaiting && next >= loopEnd) next = loopStart + (next - loopEnd);
    else playSounds(time, next);
    time = next;
    if (!flourish.keeps && time > flourish.length - DRAIN_TIME) wantsFill = 0;
    if (time < flourish.length) return;
    time = 0;
    act = flourish;
    run = null;
    onEnd?.();
  }

  // Follows the finger, so it can turn around at any moment.
  function movePress(step) {
    if (isLeaving && last - pressedAt >= DOWN_TIME) { isPressed = false; isLeaving = false; }
    const target = isPressed ? 1 : 0;
    const [pull, grip] = isPressed ? [1500, 62] : [560, 25];
    for (let left = step; left > 0; left -= 4) {
      const t = Math.min(4, left) / 1000;
      pressSpeed += ((target - press) * pull - pressSpeed * grip) * t;
      press += pressSpeed * t;
    }
    if (Math.abs(target - press) < 0.002 && Math.abs(pressSpeed) < 0.02) { press = target; pressSpeed = 0; }
  }

  function moveFill(step) {
    if (run && wantsFill === 1 && fill === 0 && time < flourish.impact) return; // the color comes with the hit
    fill = wantsFill === 1 ? clamp(fill + step / FILL_TIME) : clamp(fill - step / DRAIN_TIME);
  }

  function tick(now) {
    // A tab that was in the background should not skip the whole flourish.
    const step = clamp(now - last, 0, 64);
    last = now;
    if (run) moveRun(step * speed);
    if (fill !== wantsFill) moveFill(step);
    movePress(step);
    show();
    const isBusy = run || fill !== wantsFill || pressSpeed !== 0 || press !== (isPressed ? 1 : 0) || isLeaving;
    frame = isBusy ? requestAnimationFrame(tick) : 0;
  }

  function wake() {
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }

  // No jumps and no springs. The color, the sound and a short fade still say that it worked.
  function playCalmly(isQuiet) {
    fill = flourish.keeps ? 1 : 0;
    wantsFill = fill;
    run = null;
    time = 0;
    show();
    svg.animate([{ opacity: 0.35 }, { opacity: 1 }], { duration: 220, easing: 'ease-out' });
    const [, cue, force, buzz] = act.sounds.reduce((most, sound) => (sound[2] > most[2] ? sound : most)); // the hit
    if (hasSound && !isQuiet) playCue(cue, { force, buzz });
    act = flourish;
    onEnd?.();
  }

  // until: a promise. A flourish with a loop goes round until it settles, and says so if it failed.
  function play({ until, isQuiet = false } = {}) {
    wantsFill = 1;
    act = flourish;
    if (wantsLessMotion() && !(until && flourish.loop)) { playCalmly(isQuiet); return; }
    const isWaiting = Boolean(until && flourish.loop);
    run = { from: run && drawing, age: 0, isWaiting, wasWaiting: isWaiting, isQuiet };
    time = 0;
    const thisRun = run;
    if (isWaiting) {
      until.then(
        () => { thisRun.isWaiting = false; },
        () => {
          if (run !== thisRun) return;
          thisRun.isWaiting = false;
          act = flourish.failed ? { ...flourish, ...flourish.failed } : flourish;
        },
      );
    }
    wake();
  }

  // The drawing is new for every frame. A browser drops the click if what you pressed is gone
  // when you let go, so the press has to land on the button and never on the drawing.
  svg.style.pointerEvents = 'none';
  show();

  return {
    play,
    // Back to the color of the text.
    turnOff({ isQuiet = false } = {}) {
      wantsFill = 0;
      if (hasSound && !isQuiet) playCue('release', { force: 0.6 });
      if (wantsLessMotion()) { fill = 0; run = null; time = 0; show(); return; }
      if (run) { run = { ...run, from: drawing, age: 0 }; time = Math.max(time, flourish.impact + 1); }
      wake();
    },
    // Down for as long as a finger is.
    press() {
      if (hasSound) prepareSounds(flourish.sounds.map(([, cue]) => cue));
      if (!wantsLessMotion()) { isPressed = true; isLeaving = false; pressedAt = performance.now(); wake(); }
    },
    release() { if (isPressed) { isLeaving = true; wake(); } },
    // Shows one exact time, without sound.
    seek(newTime) { run = null; time = clamp(newTime, 0, flourish.length); show(); },
    stop() { cancelAnimationFrame(frame); frame = 0; run = null; },
    // 1 is normal, 0.1 is ten times slower. The sounds follow.
    setSpeed(newSpeed) { speed = newSpeed; },
    getTime: () => time,
    isPlaying: () => run !== null,
  };
}
