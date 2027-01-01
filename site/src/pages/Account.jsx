import { celebrated, failed, mailed, playSound, useFlourish } from 'flourishes';
import { useEffect, useRef, useState } from 'react';
import { CardStage, shake } from '../parts/CardStage.jsx';
import { Code } from '../parts/Code.jsx';
import { CodeField } from '../parts/CodeField.jsx';
import { BuyButton, PlanPicker, Price } from '../parts/Plan.jsx';
import { PLANS } from '../parts/plans.js';
import { PRO_SERVER } from '../project.js';
import { Swap } from '../parts/Swap.jsx';

const CONNECT = 'flourishes-connect';
const LIFE = 15 * 60_000; // ms, as long as the terminal waits
const wait = (ms) => new Promise((resolve) => { setTimeout(resolve, ms); });
const DATE = new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

// Gives back { error } when it did not work.
async function post(path, body = {}) {
  try {
    const response = await fetch(`${PRO_SERVER}/api/${path}`, { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    if (response.ok) return {};
    return { error: (await response.json().catch(() => ({}))).error ?? 'Something went wrong. Please try again.' };
  } catch {
    return { error: 'You seem to be offline. Please try again.' };
  }
}

// What the terminal put in the address. This tab remembers it, because paying loses the address.
function readConnect(params) {
  try {
    const challenge = params.get('connect');
    if (challenge) sessionStorage.setItem(CONNECT, JSON.stringify({ challenge, name: (params.get('name') ?? '').slice(0, 40), at: Date.now() }));
    const saved = JSON.parse(sessionStorage.getItem(CONNECT));
    return saved && Date.now() - saved.at < LIFE ? saved : null;
  } catch {
    return null;
  }
}
const forgetConnect = () => { try { sessionStorage.removeItem(CONNECT); } catch { /* nothing was kept */ } };

function Playing({ of }) {
  const [icon, player] = useFlourish(of, { size: 72 });
  useEffect(() => { player.current.play(); }, [player]);
  return icon;
}

const NEXT_CODE = 45; // seconds, the server asks for this pause

function useCountdown() {
  const [left, setLeft] = useState(0);
  useEffect(() => {
    if (left <= 0) return undefined;
    const timer = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(timer);
  }, [left]);
  return [left, setLeft];
}

// One card. The envelope stays while the email field makes room for the code.
function SignIn({ title = 'Sign in', reason, address = '', onRight, onDone }) {
  const [email, setEmail] = useState(address);
  const [isSent, setIsSent] = useState(false);
  const [code, setCode] = useState('');
  const [state, setState] = useState('open'); // open, busy, wrong or right
  const [problem, setProblem] = useState('');
  const [left, setLeft] = useCountdown();
  const [icon, player] = useFlourish(mailed, { size: 72 });
  const form = useRef(null);
  const field = useRef(null);
  useEffect(() => { field.current.focus({ preventScroll: true }); }, [isSent]);

  function refuse(text, element) {
    playSound('error', { force: 0.6 });
    setProblem(text);
    shake(element);
  }
  async function send(event) {
    event?.preventDefault();
    if (state !== 'open' || left > 0) return;
    setState('busy');
    const { error } = await post('code', { email });
    setState('open');
    if (error) { refuse(error, form.current); return; }
    setProblem('');
    setCode('');
    setLeft(NEXT_CODE);
    setIsSent(true);
    player.current.play();
    field.current?.focus({ preventScroll: true });
  }
  // The sixth digit sends it, so there is no button to press.
  async function type(text) {
    const digits = text.replace(/\D/g, '').slice(0, 6);
    if (state !== 'open' || digits === code) return;
    if (digits.length > code.length) playSound('tick');
    setCode(digits);
    setProblem('');
    if (digits.length < 6) return;
    setState('busy');
    const { error } = await post('verify', { email, code: digits });
    if (error) {
      setState('wrong');
      refuse(error, field.current.parentElement);
      await wait(520);
      setCode('');
      setState('open');
      return;
    }
    playSound('success');
    setState('right');
    // The account comes in while the check is drawn, so this costs no time.
    await Promise.all([onRight(), wait(950)]);
    onDone();
  }
  function goBack() {
    setProblem('');
    setCode('');
    setIsSent(false);
    setLeft(0);
  }

  return (
    <div className="step" data-state={state}>
      <div className="step-icon">{icon}</div>
      <h1><Swap way={isSent ? 1 : -1}>{state === 'right' ? 'You are in' : isSent ? 'Check your email' : title}</Swap></h1>
      {isSent ? (
        <div className="step-part" key="code">
          <p className="lead">We sent a code to <b>{email.trim()}</b></p>
          <CodeField ref={field} code={code} state={state} onType={type} />
          <p id="problem" className="hint" role="alert" key={problem} data-wrong={problem ? '' : undefined}>{problem || 'It works for 10 minutes.'}</p>
          <div className="pills" inert={state === 'right'}>
            <button type="button" className="pill" onClick={goBack}>Other email</button>
            <button type="button" className="pill" onClick={send} aria-disabled={left > 0 || undefined}>{left > 0 ? <>New code in <span className="seconds">{left}</span></> : 'Send a new code'}</button>
          </div>
        </div>
      ) : (
        <form className="step-part" key="email" ref={form} onSubmit={send} noValidate>
          <p className="lead">{reason}</p>
          <input ref={field} className="field" type="email" name="email" value={email} onChange={(event) => { setEmail(event.target.value); setProblem(''); }} autoComplete="email" placeholder="you@example.com" aria-label="Email" aria-invalid={Boolean(problem) || undefined} aria-describedby="problem" />
          <button className="button big-button" aria-disabled={state === 'busy' || undefined}><Swap>{state === 'busy' ? 'Sending' : 'Email me a code'}</Swap></button>
          <p id="problem" className="hint" role="alert" key={problem} data-wrong="">{problem}</p>
        </form>
      )}
    </div>
  );
}

function Connect({ request, onDone }) {
  const [state, setState] = useState('open'); // open, busy or done
  const [error, setError] = useState('');
  async function connect() {
    if (state === 'busy') return;
    setState('busy');
    const { error: problem } = await post('connect', request);
    setError(problem ?? '');
    setState(problem ? 'open' : 'done');
    if (!problem) forgetConnect();
  }
  if (state === 'done') return <div className="step"><Playing of={celebrated} /><h1>Connected</h1><p className="lead">Go back to your terminal. You can close this page.</p><button type="button" className="pill" onClick={onDone}>See your account</button></div>;
  return (
    <div className="step">
      <h1>Connect {request.name || 'this computer'}</h1>
      <p className="lead">Your terminal shows the same code. If it does not, do not connect.</p>
      <p className="same-code">{request.challenge.replace(/[^a-z0-9]/gi, '').slice(0, 4).toUpperCase()}</p>
      <button type="button" className="button big-button" aria-disabled={state === 'busy' || undefined} onClick={connect}>{state === 'busy' ? 'Connecting' : 'Connect'}</button>
      <button type="button" className="pill" onClick={() => { forgetConnect(); onDone(); }}>Not now</button>
      <p className="problem" role="alert">{error}</p>
    </div>
  );
}

function Buy({ first, canBuy }) {
  const [plan, setPlan] = useState(first ?? 'yearly');
  return (
    <div className="step">
      <h1>Get Pro</h1>
      <PlanPicker plan={plan} onChange={setPlan} />
      <Price plan={plan} />
      {canBuy ? <BuyButton plan={plan}>Continue to payment</BuyButton> : <p className="lead">Pro is coming soon.</p>}
      <p className="note"><a href="/pricing">See what is in it</a></p>
    </div>
  );
}

function getLine({ plan, renews, paidUntil, isLate }) {
  if (plan === 'lifetime') return 'Yours for good, with every pack we add.';
  if (isLate) return 'Your last payment did not go through. Please look at your card.';
  return `${PLANS.find(({ id }) => id === plan).name}, ${renews ? 'renews' : 'ends'} on ${DATE.format(new Date(paidUntil))}.`;
}

function Home({ account, isNew, onChange }) {
  async function remove(id) {
    playSound('trash', { force: 0.6 });
    await post('disconnect', { id });
    onChange();
  }
  async function signOut() {
    await post('sign-out');
    location.assign('/');
  }
  const isLifetime = account.plan === 'lifetime';
  return (
    <div className="step account">
      {isNew && <Playing of={celebrated} />}
      <h1>You have Pro</h1>
      <p className="lead">{getLine(account)}</p>
      <section><h2>Add it to your project</h2><Code>npx flourishes add glass</Code></section>
      {account.computers.length > 0 && (
        <section>
          <h2>Your computers</h2>
          <ul className="computers">{account.computers.map(({ id, name }) => <li key={id}><span>{name}</span><button type="button" className="pill" onClick={() => remove(id)} aria-label={`Remove ${name}`}>Remove</button></li>)}</ul>
        </section>
      )}
      {!isLifetime && account.canBuy && <section><h2>Pay once instead</h2><p className="note">$79 for good. Your plan now stops by itself.</p><BuyButton plan="lifetime">Get lifetime</BuyButton></section>}
      <div className="pills">
        {account.canManage && <form action={`${PRO_SERVER}/api/manage`} method="post"><button className="pill">{isLifetime ? 'Receipts' : 'Change or cancel'}</button></form>}
        <button type="button" className="pill" onClick={signOut}>Sign out</button>
      </div>
      <p className="note">{account.email}</p>
    </div>
  );
}

export default function Account() {
  const [account, setAccount] = useState(null);
  const [isOffline, setIsOffline] = useState(false);
  const [from, setFrom] = useState(null); // what the address said
  const buying = useRef(null);

  async function ask() {
    try {
      const response = await fetch(`${PRO_SERVER}/api/me`, { credentials: 'include' });
      return response.ok ? await response.json() : null;
    } catch {
      return null;
    }
  }
  async function load() {
    const news = await ask();
    setIsOffline(!news);
    if (news) setAccount(news);
  }
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const plan = PLANS.some(({ id }) => id === params.get('plan')) ? params.get('plan') : null;
    setFrom({ plan, pro: params.get('pro'), connect: readConnect(params) });
    history.replaceState(history.state, '', location.pathname); // so nothing of it is seen, shared or counted later
    load();
  }, []);

  // Someone who picked a plan and had to sign in first goes straight on to paying.
  const coming = useRef(null);
  async function getAccount() { coming.current = await ask(); }
  function signedIn() {
    const news = coming.current;
    if (news?.email && !news.plan && news.canBuy && from.plan) { buying.current.submit(); return; }
    setIsOffline(!news);
    if (news) setAccount(news);
  }

  if (isOffline) return <div className="account-page"><CardStage id="offline"><div className="step"><Playing of={failed} /><h1>That did not load</h1><button type="button" className="button big-button" onClick={load}>Try again</button></div></CardStage></div>;
  if (!account || !from) return <div className="account-page" aria-busy="true" />;
  const { plan, pro, connect } = from;
  const finishConnect = () => { setFrom({ ...from, connect: null }); load(); };
  // Whoever paid without an account got one with that email. A code shows that it is theirs.
  const mustProve = pro === 'prove' && account.mustProve;
  const signIn = {
    paid: { title: 'Pro is yours', reason: 'Sign in with the email you paid with.' },
    waiting: { title: 'Almost there', reason: 'Your payment is on its way. In a minute, sign in with the email you paid with.' },
    prove: { title: 'Is it you?', reason: 'A quick code first, then your receipts and plan.', address: account.email ?? '' },
  }[mustProve || pro !== 'prove' ? pro : null] ?? { reason: plan ? 'So Pro has an account to live on. Paying is next.' : connect ? 'Then you connect this computer.' : 'No password. We email you a code.' };
  const show = mustProve || (!account.email && pro !== 'error') ? 'sign-in' : !account.plan ? (pro === 'waiting' ? null : 'buy') : connect ? 'connect' : 'home';
  const steps = {
    'sign-in': () => <SignIn {...signIn} onRight={getAccount} onDone={signedIn} />,
    buy: () => <Buy first={plan} canBuy={account.canBuy} />,
    connect: () => <Connect request={connect} onDone={finishConnect} />,
    home: () => <Home account={account} isNew={pro === 'welcome'} onChange={load} />,
  };
  return (
    <div className="account-page">
      <form ref={buying} action={`${PRO_SERVER}/api/buy`} method="post" hidden><input name="plan" defaultValue={plan ?? ''} /></form>
      {pro === 'error' && !account.plan && <p className="problem" role="alert">The payment did not go through. Please try again.</p>}
      {pro === 'waiting' && account.email && !account.plan && <p className="lead" role="status">Your payment is still on its way. Look again in a minute.</p>}
      {show && <CardStage id={show}>{steps[show]()}</CardStage>}
    </div>
  );
}
