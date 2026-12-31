// Made by a coding agent without our skill, from the prompt in Prompts.jsx. Only the font and one tag are changed, to fit in this page.
import { useEffect, useRef, useState } from "react";
import "./PlainPay.css";

const PAY_DELAY_MS = 1200;

const STATUS_MESSAGE = {
  idle: "",
  paying: "Processing payment",
  paid: "Payment complete. $48.00 paid.",
};

export default function PlainPay() {
  const [status, setStatus] = useState("idle"); // idle | paying | paid
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  // One button handles every step, so keyboard focus is never lost.
  function handleClick() {
    if (status === "paying") return;
    if (status === "paid") {
      setStatus("idle");
      return;
    }
    setStatus("paying");
    timer.current = setTimeout(() => setStatus("paid"), PAY_DELAY_MS);
  }

  const paid = status === "paid";

  return (
    <section className={`plain-pay plain-pay--${status}`} aria-label="Checkout">
      <div className="plain-pay__media">
        <LampIcon />
      </div>

      <div className="plain-pay__row">
        <p className="plain-pay__name">Desk lamp</p>
        <span className="plain-pay__price">$48.00</span>
      </div>

      <div className="plain-pay__method">
        <span className="plain-pay__method-icon">
          {paid ? <CheckIcon key="check" /> : <CardIcon key="card" />}
        </span>
        <span className="plain-pay__method-text">
          <span className="plain-pay__method-label">
            {paid ? "Paid" : "Pay with"}
          </span>
          <span>
            Card ending in <span className="plain-pay__digits">4242</span>
          </span>
        </span>
      </div>

      <button
        type="button"
        className="plain-pay__button"
        onClick={handleClick}
        aria-disabled={status === "paying"}
      >
        <span key={status} className="plain-pay__button-label">
          {status === "idle" && "Pay $48.00"}
          {status === "paying" && (
            <>
              <span className="plain-pay__spinner" aria-hidden="true" />
              Processing…
            </>
          )}
          {paid && "Start over"}
        </span>
      </button>

      <p className="plain-pay__sr-only" role="status">
        {STATUS_MESSAGE[status]}
      </p>
    </section>
  );
}

function LampIcon() {
  return (
    <svg
      className="plain-pay__lamp"
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
    >
      <path className="plain-pay__lamp-beam" d="M64 50 L92 32 L114 104 H48 Z" />
      <g stroke="#a3a3ad" strokeWidth="4" strokeLinecap="round">
        <path d="M38 102 L26 66 L60 30" strokeLinejoin="round" />
        <path d="M22 104 H54" strokeWidth="6" />
      </g>
      <circle cx="26" cy="66" r="4.5" fill="#d6d6dc" />
      <circle className="plain-pay__lamp-bulb" cx="79" cy="42" r="7" />
      <path d="M56 26 Q70 14 80 20 L94 31 L63 51 Q53 38 56 26 Z" fill="#f0b45b" />
    </svg>
  );
}

function CardIcon() {
  return (
    <svg viewBox="0 0 20 20" width="20" height="20" fill="none" aria-hidden="true">
      <rect x="2" y="4" width="16" height="12" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M2 8.25h16M5 12.75h3" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" width="20" height="20" fill="none" aria-hidden="true">
      <path
        className="plain-pay__check"
        d="M4.5 10.5l3.75 3.75L15.5 6.5"
        pathLength="1"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
