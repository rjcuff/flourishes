import { celebrated, failed, playSound, useFlourish } from 'flourishes';
import { useEffect, useRef, useState } from 'react';
import { Code } from '../parts/Code.jsx';
import { BuyButton, PlanPicker, Price } from '../parts/Plan.jsx';
import { PLANS } from '../parts/plans.js';

const CONNECT = 'flourishes-connect';
const LIFE = 15 * 60_000; // ms, as long as the terminal waits
const DATE = new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

// Gives back { error } when it did not work.
async function post(path, body = {}) {
  try {
    const response = await fetch(`/api/${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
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

function SignIn({ reason, onDone }) {
  const [email, setEmail] = useState('');
  const [isSent, setIsSent] = useState(false);
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [isBusy, setIsBusy] = useState(false);
  const field = useRef(null);
  useEffect(() => { field.current.focus({ preventScroll: true }); }, [isSent]);

  async function send(event) {
    event?.preventDefault();
    if (isBusy) return;
    setIsBusy(true);
    const { error: problem } = await post('code', { email });
    setIsBusy(false);
    setError(problem ?? '');
    if (problem) { playSound('error', { force: 0.6 }); return; }
    playSound('pick');
    setCode('');
    setIsSent(true);
  }
  // The sixth digit sends it, so there is no button to press.
  async function type(text) {
    const digits = text.replace(/\D/g, '').slice(0, 6);
    setCode(digits);
    setError('');
    if (digits.length < 6 || isBusy) return;
    setIsBusy(true);
    const { error: problem } = await post('verify', { email, code: digits });
    if (!problem) { onDone(); return; }
    setIsBusy(false);
    setError(problem);
    setCode('');
    playSound('error', { force: 0.6 });
  }

  return isSent ? (
    <div className="panel" key="code">
      <h1>Check your email</h1>
      <p className="lead">We sent a code to <b>{email.trim()}</b></p>
      <input ref={field} className="field code-field" value={code} onChange={(event) => type(event.target.value)} readOnly={isBusy} inputMode="numeric" autoComplete="one-time-code" aria-label="Code with 6 digits" aria-invalid={Boolean(error) || undefined} aria-describedby="problem" placeholder="000000" />
      <p id="problem" className="problem" role="alert">{error}</p>
      <div className="pills"><button type="button" className="pill" onClick={() => { setError(''); setIsSent(false); }}>Use another email</button><button type="button" className="pill" onClick={send}>Send a new code</button></div>
    </div>
  ) : (
    <form className="panel" key="email" onSubmit={send} noValidate>
      <h1>Sign in</h1>
      <p className="lead">{reason}</p>
      <input ref={field} className="field" type="email" name="email" value={email} onChange={(event) => { setEmail(event.target.value); setError(''); }} autoComplete="email" placeholder="you@example.com" aria-label="Email" aria-invalid={Boolean(error) || undefined} aria-describedby="problem" />
      <button className="button big-button" aria-disabled={isBusy || undefined}>{isBusy ? 'Sending' : 'Email me a code'}</button>
      <p id="problem" className="problem" role="alert">{error}</p>
    </form>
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
  if (state === 'done') return <div className="panel"><Playing of={celebrated} /><h1>Connected</h1><p className="lead">Go back to your terminal. You can close this page.</p><button type="button" className="pill" onClick={onDone}>See your account</button></div>;
  return (
    <div className="panel">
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
    <div className="panel">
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
    <div className="panel account">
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
        {account.canManage && <form action="/api/manage" method="post"><button className="pill">{isLifetime ? 'Receipts' : 'Change or cancel'}</button></form>}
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

  async function load() {
    try {
      const response = await fetch('/api/me');
      if (!response.ok) throw new Error('no');
      const news = await response.json();
      setIsOffline(false);
      setAccount(news);
      return news;
    } catch {
      setIsOffline(true);
      return null;
    }
  }
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const plan = PLANS.some(({ id }) => id === params.get('plan')) ? params.get('plan') : null;
    setFrom({ plan, pro: params.get('pro'), connect: readConnect(params) });
    history.replaceState(history.state, '', location.pathname); // so nothing of it is seen, shared or counted later
    load();
  }, []);

  // Someone who picked a plan before signing in goes straight on to paying.
  async function signedIn() {
    const news = await load();
    if (news?.email && !news.plan && news.canBuy && from.plan) buying.current.submit();
  }

  if (isOffline) return <div className="account-page"><div className="panel"><Playing of={failed} /><h1>That did not load</h1><button type="button" className="button big-button" onClick={load}>Try again</button></div></div>;
  if (!account || !from) return <div className="account-page" aria-busy="true" />;
  const { plan, pro, connect } = from;
  const finishConnect = () => { setFrom({ ...from, connect: null }); load(); };
  return (
    <div className="account-page">
      <form ref={buying} action="/api/buy" method="post" hidden><input name="plan" defaultValue={plan ?? ''} /></form>
      {pro === 'error' && !account.plan && <p className="problem" role="alert">The payment did not go through. Please try again.</p>}
      {pro === 'waiting' && !account.plan && <p className="lead" role="status">Your payment is still on its way. Look again in a minute.</p>}
      {!account.email && <SignIn reason={plan ? 'So Pro has an account to live on. Paying is next.' : connect ? 'Then you connect this computer.' : 'No password. We email you a code.'} onDone={signedIn} />}
      {account.email && !account.plan && pro !== 'waiting' && <Buy first={plan} canBuy={account.canBuy} />}
      {account.plan && (connect ? <Connect request={connect} onDone={finishConnect} /> : <Home account={account} isNew={pro === 'welcome'} onChange={load} />)}
    </div>
  );
}
