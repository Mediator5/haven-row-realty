"use client";

import { AnimatePresence, animate, motion, useMotionValue } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { LeadForm } from "@/components/forms/LeadForm";
import { currency } from "@/lib/data";

const TAX_INS_RATE = 0.0125; // property tax + insurance, yearly share of price

function compute(income: number, debts: number, down: number, rate: number) {
  const monthlyIncome = income / 12;
  // Common lender guideline: housing ≤ 28% of gross income, all debts ≤ 36%.
  const budget = Math.max(0, Math.min(monthlyIncome * 0.28, monthlyIncome * 0.36 - debts));
  const r = rate / 100 / 12;
  const n = 360;
  const f = (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  const k = TAX_INS_RATE / 12;
  const loan = Math.max(0, (budget - down * k) / (f + k));
  const price = loan + down;
  return { price, monthly: budget, loan, downPct: price > 0 ? (down / price) * 100 : 0 };
}

function AnimatedMoney({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const mv = useMotionValue(value);
  useEffect(() => {
    const c = animate(mv, value, { duration: 0.6, ease: [0.22, 1, 0.36, 1] });
    const unsub = mv.on("change", (v) => {
      if (ref.current) ref.current.textContent = currency(Math.round(v / 1000) * 1000);
    });
    return () => {
      c.stop();
      unsub();
    };
  }, [value, mv]);
  return (
    <span ref={ref} className={className}>
      {currency(Math.round(value / 1000) * 1000)}
    </span>
  );
}

function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  format,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  format: (v: number) => string;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <label className="block">
      <span className="flex items-baseline justify-between gap-4">
        <span className="font-semibold text-ink-soft">{label}</span>
        <span className="font-display text-xl font-bold text-ink">{format(value)}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="range mt-3 w-full"
        style={{ ["--pct" as string]: `${pct}%` }}
      />
    </label>
  );
}

export function Affordability({ variant = "section" }: { variant?: "section" | "page" }) {
  const [income, setIncome] = useState(95000);
  const [debts, setDebts] = useState(450);
  const [down, setDown] = useState(15000);
  const [rate, setRate] = useState(6.375);
  const [showForm, setShowForm] = useState(false);

  const res = useMemo(() => compute(income, debts, down, rate), [income, debts, down, rate]);
  const estimate = `${currency(Math.round(res.price / 1000) * 1000)} home, about ${currency(Math.round(res.monthly))}/mo`;

  return (
    <div className="grid overflow-hidden rounded-[2rem] bg-white ring-1 ring-line lg:grid-cols-2">
      <div className="space-y-7 p-7 md:p-10">
        <Slider label="Household income (yearly)" value={income} min={30000} max={250000} step={1000} onChange={setIncome} format={(v) => currency(v)} />
        <Slider label="Monthly debt payments" value={debts} min={0} max={3000} step={25} onChange={setDebts} format={(v) => currency(v)} />
        <Slider label="Down payment saved" value={down} min={0} max={120000} step={1000} onChange={setDown} format={(v) => currency(v)} />
        <Slider label="Interest rate" value={rate} min={4} max={9} step={0.125} onChange={setRate} format={(v) => `${v.toFixed(3)}%`} />
        <p className="text-sm text-ink-muted">
          Car loans, student loans and minimum card payments count as debts. Estimates use a 30-year fixed loan and include about 1.25% a year for taxes and insurance.
        </p>
      </div>

      <div className="relative flex flex-col justify-between gap-8 bg-ink p-7 text-paper md:p-10">
        <div>
          <p className="text-paper/70">You could comfortably afford a home around</p>
          <AnimatedMoney value={res.price} className="mt-2 block font-display text-[clamp(3rem,7vw,5rem)] font-bold leading-none text-marigold" />
          <dl className="mt-8 grid grid-cols-2 gap-6">
            <div>
              <dt className="text-sm text-paper/65">Monthly housing payment</dt>
              <dd className="mt-1 font-display text-2xl font-bold">{currency(Math.round(res.monthly))}</dd>
            </div>
            <div>
              <dt className="text-sm text-paper/65">Your down payment</dt>
              <dd className="mt-1 font-display text-2xl font-bold">{res.downPct.toFixed(1)}%</dd>
            </div>
          </dl>
          {res.downPct < 3.5 && res.price > 0 && (
            <p className="mt-6 rounded-2xl bg-paper/10 p-4 text-sm text-paper/85">
              Under 3.5% down? Down payment assistance, VA or USDA loans may close the gap. We check every program for you.
            </p>
          )}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {showForm ? (
            <motion.div key="form" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <h3 className="font-display text-xl font-semibold">Send this to our mortgage partner</h3>
              <p className="mb-4 mt-1 text-sm text-paper/70">We&apos;ll confirm the number with a lender and list the assistance programs you may qualify for.</p>
              <LeadForm
                formType="preapproval"
                tone="dark"
                compact
                hidden={{ income: String(income), debts: String(debts), downPayment: String(down), estimate }}
                fields={[
                  { name: "name", label: "Your name", required: true, autoComplete: "name", half: true },
                  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel", half: true },
                  { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
                ]}
                submitLabel="Get my pre-approval plan"
                successTitle="We're on it"
                successBody="Andre will email you within one business day with lender options and any assistance you may qualify for."
              />
            </motion.div>
          ) : (
            <motion.div key="cta" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -10 }} className="flex flex-wrap gap-3">
              <button type="button" onClick={() => setShowForm(true)} className="btn btn-primary">
                Get pre-approved with this number
              </button>
              {variant === "section" && (
                <Link href={`/listings?max=${Math.ceil(res.price / 50000) * 50000}`} className="btn btn-ghost text-paper">
                  See homes in this range
                </Link>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
