"use client";
import { useState } from "react";

// Stripe-এর প্রকাশিত test card। এগুলো দিয়ে আসল টাকা কাটে না।
const CARDS = {
  success: { label: "Successful payment", number: "4242 4242 4242 4242", tone: "from-emerald-600 to-rose-500", note: "Payment succeeds" },
  declined: { label: "Declined card", number: "4000 0000 0000 0002", tone: "from-slate-600 to-slate-800", note: "Card is declined" },
  auth: { label: "Needs authentication", number: "4000 0025 0000 3155", tone: "from-sky-600 to-indigo-700", note: "Asks for 3D Secure" },
};

function Copy({ text, label }) {
  const [done, setDone] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setDone(true);
      setTimeout(() => setDone(false), 1500);
    } catch {
      /* clipboard না থাকলে চুপ থাকি; লেখাটা তো দেখাই যাচ্ছে */
    }
  }
  return (
    <button type="button" onClick={copy} aria-label={`Copy ${label}`}
      className="rounded-md bg-white/20 px-2 py-0.5 text-xs transition hover:bg-white/30">
      {done ? "Copied ✓" : "Copy"}
    </button>
  );
}

// demo বন্ধ করতে NEXT_PUBLIC_DEMO_PAYMENTS=false দিন (live key-র সময়)
export default function TestCardDemo() {
  const [kind, setKind] = useState("success");
  if (process.env.NEXT_PUBLIC_DEMO_PAYMENTS === "false") return null;
  const card = CARDS[kind];

  return (
    <details className="group rounded-xl border border-dashed border-emerald-300 bg-emerald-50/60 p-3 text-sm">
      <summary className="flex cursor-pointer list-none items-center justify-between font-medium text-emerald-800">
        <span>💳 Demo payment: try a test card</span>
        <span className="text-xs transition group-open:rotate-180">▼</span>
      </summary>

      <div className="mt-3 space-y-3">
        <div className="flex flex-wrap gap-1.5">
          {Object.entries(CARDS).map(([key, c]) => (
            <button key={key} type="button" onClick={() => setKind(key)}
              className={`chip !px-3 !py-1 text-xs ${kind === key ? "chip-active" : ""}`}>{c.label}</button>
          ))}
        </div>

        <div className={`rise relative overflow-hidden rounded-2xl bg-gradient-to-br p-4 text-white shadow-lg ${card.tone}`} key={kind}>
          <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/15" />
          <div className="flex items-center justify-between">
            <span className="h-7 w-10 rounded bg-gradient-to-br from-amber-200 to-amber-400" />
            <span className="text-xs opacity-80">TEST MODE</span>
          </div>
          <p className="mt-4 flex items-center justify-between font-mono text-lg tracking-widest">
            <span>{card.number}</span>
            <Copy text={card.number.replaceAll(" ", "")} label="card number" />
          </p>
          <div className="mt-3 flex justify-between text-xs">
            <span><span className="block opacity-70">EXPIRY</span>12 / 34</span>
            <span><span className="block opacity-70">CVC</span>123</span>
            <span><span className="block opacity-70">NAME / ZIP</span>Any</span>
          </div>
        </div>

        <p className="text-gray-600">{card.note}. Use any future expiry, any 3-digit CVC and any name. No real money is charged.</p>
      </div>
    </details>
  );
}
