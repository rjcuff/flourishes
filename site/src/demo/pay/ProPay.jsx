// Made by a coding agent with the Pro skill and Glass, from the same prompt as PlainPay.jsx.
// No code of Pro is in here: the icon is a strip of pictures and its sound is an mp3.
import { playSound } from 'flourishes/vanilla';
import { useEffect, useMemo, useRef, useState } from 'react';
import { loadSound, useInView } from '../../parts/Compare.jsx';
import './ProPay.css';

const PAY_TIME = 1200; // ms. Stands in for the server
const HIT = 260; // ms. When the icon is stamped
const SIGNED = 900; // ms. Where the icon is signed and still, so it stays like that
const UNSIGN = 1040; // ms. Where it takes the signature off again
const [SIZE, PER_ROW, END] = [240, 10, 1300]; // of the strip, 60 pictures a second
const wantsLessMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Plays a part of the strip, and calls then() when it gets to at.
function useStrip(canvas) {
  const sheet = useRef(null);
  const frame = useRef(0);
  const isAsked = useRef(false);
  const strip = useMemo(() => {
    const show = (time) => {
      if (!sheet.current) return;
      const i = Math.round((time * 60) / 1000);
      const pen = canvas.current.getContext('2d');
      pen.clearRect(0, 0, SIZE, SIZE);
      pen.drawImage(sheet.current, (i % PER_ROW) * SIZE, Math.floor(i / PER_ROW) * SIZE, SIZE, SIZE, 0, 0, SIZE, SIZE);
    };
    return {
      show,
      play(from, to, { at = 0, then } = {}) {
        cancelAnimationFrame(frame.current);
        if (wantsLessMotion()) { show(to); then?.(); return; }
        const start = performance.now();
        let isTold = false;
        const tick = (now) => {
          const time = Math.min(to, from + Math.max(0, now - start));
          show(time);
          if (!isTold && time >= at) { isTold = true; then?.(); }
          if (time < to) frame.current = requestAnimationFrame(tick);
        };
        frame.current = requestAnimationFrame(tick);
      },
    };
  }, [canvas]);
  useInView(canvas, (isVisible) => {
    if (!isVisible || isAsked.current) return;
    isAsked.current = true;
    const image = new Image();
    image.src = '/pro/paid-big.webp';
    image.decode().then(() => { sheet.current = image; strip.show(0); loadSound('glass', 'paid').catch(() => {}); }, () => {});
  }, { rootMargin: '300px' });
  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  return strip;
}

const LABELS = ['Pay $48', 'Paying', 'Start over'];
const STEP = { ready: 0, paying: 1, landing: 1, paid: 2 };

export default function ProPay() {
  // landing: the money is through, and the icon is on its way to its hit
  const [phase, setPhase] = useState('ready');
  const timer = useRef(0);

  const canvas = useRef(null);
  const strip = useStrip(canvas);

  useEffect(() => () => clearTimeout(timer.current), []);

  function pay() {
    playSound('press', { force: 0.4 });
    setPhase('paying');
    timer.current = setTimeout(() => {
      setPhase('landing');
      strip.play(0, SIGNED, { at: HIT, then: () => setPhase('paid') }); // the words change at the hit
      try { playSound('glass-paid', { force: 1 }); } catch { /* it is still on its way */ }
    }, PAY_TIME);
  }

  function startOver() {
    setPhase('ready');
    strip.play(UNSIGN, END);
  }

  function press() {
    if (phase === 'ready') pay();
    else if (phase === 'paid') startOver();
  }

  const step = STEP[phase];
  const isBusy = step === 1;
  const isOrder = phase === 'ready' || phase === 'paying';
  const isPaid = phase === 'paid';

  return (
    <section className="pro-pay" aria-label="Checkout">
      <div className="pro-pay-stage">
        <div className="pro-pay-order" data-off={!isOrder || undefined} aria-hidden={!isOrder}>
          <div className="pro-pay-picture"><Lamp /></div>
          <div className="pro-pay-item"><span>Desk lamp</span><span>$48</span></div>
          <div className="pro-pay-method">Card ending in 4242</div>
        </div>
        <div className="pro-pay-receipt" data-off={!isPaid || undefined} aria-hidden={!isPaid}>
          <p className="pro-pay-title">Paid</p>
          <p className="pro-pay-note">$48, card ending in 4242</p>
        </div>
        <span className="pro-pay-icon" data-big={!isOrder || undefined}><canvas ref={canvas} width={SIZE} height={SIZE} aria-hidden="true" /></span>
      </div>

      <button type="button" className="pro-pay-button" data-quiet={isPaid || undefined} aria-disabled={isBusy || undefined} onClick={press}>
        {LABELS.map((label, i) => (
          <span key={label} className="pro-pay-label" data-off={i === step ? undefined : i < step ? 'before' : 'after'} aria-hidden={i !== step}>
            {label}
            {i === 1 && <span className="pro-pay-dots" aria-hidden="true"><i /><i /><i /></span>}
          </span>
        ))}
      </button>

      <span className="pro-pay-status" role="status">{isBusy ? 'Paying' : isPaid ? 'Paid. $48, card ending in 4242' : ''}</span>
    </section>
  );
}

function Lamp() {
  return (
    <svg viewBox="0 0 120 120" width="120" height="120" aria-hidden="true">
      <path d="M46 102 34 62 66 32" fill="none" stroke="#8b8b8b" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="34" cy="62" r="5.5" fill="#c9c9c9" />
      <rect x="24" y="99" width="44" height="8" rx="4" fill="#c9c9c9" />
      <g transform="rotate(-42 68 30)">
        <path d="M60 46a8 8 0 0 0 16 0z" fill="#ffd98a" />
        <path d="M62 20h12a4 4 0 0 1 4 3.5l8 19a3 3 0 0 1-2.8 4H52.8a3 3 0 0 1-2.8-4l8-19a4 4 0 0 1 4-3.5z" fill="#f2f2f2" />
      </g>
    </svg>
  );
}
