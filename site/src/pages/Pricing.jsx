import { useState } from 'react';
import { BuyButton, PlanPicker, Price } from '../parts/Plan.jsx';
import { Compare, TwoFeels } from '../parts/Compare.jsx';
import { LIBRARY } from '../library.js';
import { PIECES } from '../pieceList.js';

const FREE = [`${LIBRARY.length} icons with motion, sound and haptics`, `${PIECES.length} small React components`, 'Feel Agent, to find where nothing answers', 'The skill and the MCP server'];
const PRO = ['Everything in Free', 'Two packs, Glass and Arcade, each with 57 icons and 25 sounds that belong together', 'Checkout, onboarding, upload flow, streak counter, level up and reward reveal', 'Matching motion for menus, dialogs, toasts, tabs and lists', 'A Pro skill, so your agent gives a whole app one feel', 'Pro tools in the MCP server: plan the feel, check the motion and draw new icons'];
const QUESTIONS = [
  ['How do I get it into my app?', <>Run <code>npx flourishes add glass</code> or <code>add arcade</code>. The first time, your browser opens and you press Connect. The code goes into your project, and you can change all of it.</>],
  ['Can I change the pack later?', 'Yes. Both have the same names, so only the import changes.'],
  ['What if I stop paying?', 'What you added stays in your project and keeps working. You get no new packs and no updates.'],
  ['Can I change my plan later?', 'Yes, on your account page. If you go from monthly or yearly to lifetime, the old plan stops by itself.'],
  ['Does free stay free?', 'Yes. Everything that is free today stays free.'],
];
const List = ({ items }) => <ul className="gets">{items.map((item) => <li key={item}><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5.5 10.5l3 3 6-7" /></svg>{item}</li>)}</ul>;

export default function Pricing() {
  const [plan, setPlan] = useState('yearly');
  return (
    <div className="section pricing">
      <header>
        <h1>Give your whole app one feel</h1>
        <p className="lead">Start free. Go Pro for packs where every icon, sound and component belongs together.</p>
      </header>
      <PlanPicker plan={plan} onChange={setPlan} />
      <div className="offers">
        <section className="offer">
          <h2>Free</h2>
          <div className="price"><p className="price-line"><b>$0</b></p><p className="note">For good.</p></div>
          <a className="pill big-button" href="/docs">Start free</a>
          <List items={FREE} />
        </section>
        <section className="offer">
          <h2>Pro</h2>
          <Price plan={plan} />
          <BuyButton plan={plan}>Get Pro</BuyButton>
          <List items={[...PRO, plan === 'lifetime' ? 'Every new pack and update, forever' : 'Every new pack and update while you have it']} />
        </section>
      </div>
      <p className="note have-pro">Already have Pro? <a href="/account">Go to your account</a></p>
      <TwoFeels />
      <Compare />
      <BuyButton plan={plan}>Get Pro</BuyButton>
      <dl className="questions">{QUESTIONS.map(([question, answer]) => <div key={question}><dt>{question}</dt><dd>{answer}</dd></div>)}</dl>
    </div>
  );
}
