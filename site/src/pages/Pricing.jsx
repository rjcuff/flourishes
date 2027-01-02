import { useState } from 'react';
import { BuyButton, PlanPicker, Price } from '../parts/Plan.jsx';
import { Compare, TwoFeels } from '../parts/Compare.jsx';
import { Prompts } from '../parts/Prompts.jsx';
import { LIBRARY } from '../library.js';
import { PIECES } from '../pieceList.js';

const FREE = [`${LIBRARY.length} icons with sound and haptics`, `${PIECES.length} small components`, 'Skill and MCP for your agent'];
const PRO = ['Everything in Free', 'Glass, Arcade and Soft packs', '255 more icons, 75 more sounds', '9 big components, like a checkout', 'Motion for menus, dialogs and more', 'Better skills and MCP for your agent'];
const QUESTIONS = [
  ['How do I get it into my app?', <>Run <code>npx flourishes add glass</code>, <code>add arcade</code> or <code>add soft</code>. The first time, your browser opens and you press Connect. The code goes into your project, and you can change all of it.</>],
  ['Can I change the pack later?', 'Yes. They all have the same names, so only the import changes. Your agent can do it for you.'],
  ['What if I stop paying?', 'What you added stays in your project and keeps working. You get no new packs and no updates.'],
  ['Do I need an account first?', 'No. Just pay. Your account is made from the email you pay with.'],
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
          <List items={[...PRO, plan === 'lifetime' ? 'All new packs, forever' : 'All new packs while you have Pro']} />
        </section>
      </div>
      <p className="note have-pro">Already have Pro? <a href="/account">Go to your account</a></p>
      <TwoFeels />
      <Prompts />
      <Compare />
      <BuyButton plan={plan}>Get Pro</BuyButton>
      <dl className="questions">{QUESTIONS.map(([question, answer]) => <div key={question}><dt>{question}</dt><dd>{answer}</dd></div>)}</dl>
    </div>
  );
}
