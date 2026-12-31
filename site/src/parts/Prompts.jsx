// The same prompt for the same agent, without our skill and with it. Both answers are in demo/pay, as they came.
import PlainPay from '../demo/pay/PlainPay.jsx';
import ProPay from '../demo/pay/ProPay.jsx';

const PROMPT = 'Build a small checkout card in React with plain CSS. It shows a desk lamp for $48, the card that ends in 4242, and a Pay button. Paying takes about 1.2 seconds (fake it with a timeout), then it shows that it is paid, with a way to start over. Dark theme, about 320px wide, it has to look good and feel good to use.';

export const Prompts = () => (
  <section className="more">
    <h2>Same prompt, better feel</h2>
    <p className="lead">A coding agent made both. Press Pay on each.</p>
    <div className="prompts">
      <figure><figcaption>Without Flourishes</figcaption><PlainPay /></figure>
      <figure><figcaption>With the <b>Pro skill</b></figcaption><ProPay /></figure>
    </div>
    <details className="prompt note"><summary>See the prompt</summary><p>{PROMPT}</p></details>
  </section>
);
