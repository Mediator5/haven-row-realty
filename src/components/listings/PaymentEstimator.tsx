"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { currency, monthlyPayment } from "@/lib/data";

export function PaymentEstimator({ price, hoa }: { price: number; hoa: number }) {
  const [downPct, setDownPct] = useState(3.5);
  const [rate, setRate] = useState(6.375);

  const down = (price * downPct) / 100;
  const pi = monthlyPayment(price - down, rate);
  const taxes = (price * 0.0105) / 12;
  const insurance = (price * 0.002) / 12;
  const pmi = downPct < 20 ? ((price - down) * 0.006) / 12 : 0;
  const total = pi + taxes + insurance + pmi + hoa;

  const parts = [
    { label: "Principal & interest", value: pi, color: "bg-ink" },
    { label: "Property taxes", value: taxes, color: "bg-sage" },
    { label: "Home insurance", value: insurance, color: "bg-marigold" },
    ...(pmi > 0 ? [{ label: "Mortgage insurance", value: pmi, color: "bg-blush-deep" }] : []),
    ...(hoa > 0 ? [{ label: "HOA dues", value: hoa, color: "bg-mist-deep" }] : []),
  ];

  return (
    <div className="rounded-[1.75rem] bg-mist p-6 md:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="text-2xl font-bold md:text-3xl">Monthly payment</h2>
        <p className="font-display text-3xl font-bold md:text-4xl">
          {currency(Math.round(total))}
          <span className="text-base font-medium text-ink-muted">/mo</span>
        </p>
      </div>

      <div className="mt-6 flex h-3 overflow-hidden rounded-full bg-white">
        {parts.map((p) => (
          <motion.span key={p.label} layout className={p.color} style={{ width: `${(p.value / total) * 100}%` }} transition={{ duration: 0.5 }} />
        ))}
      </div>
      <ul className="mt-5 grid gap-2 sm:grid-cols-2">
        {parts.map((p) => (
          <li key={p.label} className="flex items-center justify-between gap-3 text-sm">
            <span className="flex items-center gap-2 text-ink-soft">
              <span className={`h-2.5 w-2.5 rounded-full ${p.color}`} /> {p.label}
            </span>
            <span className="font-semibold">{currency(Math.round(p.value))}</span>
          </li>
        ))}
      </ul>

      <div className="mt-7 grid gap-6 sm:grid-cols-2">
        <label className="block">
          <span className="flex justify-between text-sm font-semibold text-ink-soft">
            Down payment <span className="text-ink">{downPct}% · {currency(Math.round(down))}</span>
          </span>
          <input
            type="range"
            min={0}
            max={25}
            step={0.5}
            value={downPct}
            onChange={(e) => setDownPct(Number(e.target.value))}
            className="range mt-3 w-full"
            style={{ ["--pct" as string]: `${(downPct / 25) * 100}%` }}
          />
        </label>
        <label className="block">
          <span className="flex justify-between text-sm font-semibold text-ink-soft">
            Interest rate <span className="text-ink">{rate.toFixed(3)}%</span>
          </span>
          <input
            type="range"
            min={4}
            max={9}
            step={0.125}
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="range mt-3 w-full"
            style={{ ["--pct" as string]: `${((rate - 4) / 5) * 100}%` }}
          />
        </label>
      </div>
      <p className="mt-5 text-xs text-ink-muted">
        Estimate only, based on a 30-year fixed loan. Taxes, insurance and mortgage insurance vary. A lender will confirm your exact payment.
      </p>
    </div>
  );
}
