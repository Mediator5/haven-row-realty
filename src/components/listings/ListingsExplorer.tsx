"use client";

import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import Link from "next/link";
import { ListingCard } from "./ListingCard";
import { listings, neighborhoods, type HomeType } from "@/lib/data";

const priceOptions = [300000, 350000, 400000, 450000, 500000, 600000];
const types: (HomeType | "")[] = ["", "Single-family", "Townhome"];

export function ListingsExplorer() {
  const params = useSearchParams();
  const [hood, setHood] = useState(params.get("hood") ?? "");
  const [max, setMax] = useState(params.get("max") ?? "");
  const [beds, setBeds] = useState(params.get("beds") ?? "");
  const [type, setType] = useState(params.get("type") ?? "");
  const [sort, setSort] = useState("newest");

  const results = useMemo(() => {
    const r = listings.filter(
      (l) =>
        (!hood || l.neighborhood === hood) &&
        (!max || l.price <= Number(max)) &&
        (!beds || l.beds >= Number(beds)) &&
        (!type || l.type === type),
    );
    if (sort === "price-asc") r.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") r.sort((a, b) => b.price - a.price);
    if (sort === "size") r.sort((a, b) => b.sqft - a.sqft);
    return r;
  }, [hood, max, beds, type, sort]);

  function update(key: string, value: string, set: (v: string) => void) {
    set(value);
    const sp = new URLSearchParams(window.location.search);
    if (value) sp.set(key, value);
    else sp.delete(key);
    const qs = sp.toString();
    window.history.replaceState(null, "", qs ? `?${qs}` : window.location.pathname);
  }

  const reset = () => {
    setHood("");
    setMax("");
    setBeds("");
    setType("");
    window.history.replaceState(null, "", window.location.pathname);
  };

  return (
    <div>
      <div className="sticky top-20 z-30 -mx-2 rounded-[1.5rem] bg-paper/90 p-2 shadow-[0_12px_40px_-24px_rgb(16_42_60/0.45)] ring-1 ring-line backdrop-blur-xl">
        <div className="grid grid-cols-2 gap-2 md:grid-cols-[auto_1fr_1fr_1fr_1fr_1fr]">
          <span className="hidden items-center gap-2 px-3 text-sm font-semibold text-ink-soft md:flex">
            <SlidersHorizontal className="h-4 w-4" aria-hidden /> Filter
          </span>
          <label className="flex flex-col rounded-xl bg-white px-3 py-2 ring-1 ring-line">
            <span className="text-xs font-semibold text-ink-muted">Neighborhood</span>
            <select value={hood} onChange={(e) => update("hood", e.target.value, setHood)} className="bg-transparent font-semibold focus:outline-none">
              <option value="">Anywhere</option>
              {neighborhoods.map((n) => (
                <option key={n.slug} value={n.slug}>{n.name}</option>
              ))}
            </select>
          </label>
          <label className="flex flex-col rounded-xl bg-white px-3 py-2 ring-1 ring-line">
            <span className="text-xs font-semibold text-ink-muted">Max price</span>
            <select value={max} onChange={(e) => update("max", e.target.value, setMax)} className="bg-transparent font-semibold focus:outline-none">
              <option value="">Any price</option>
              {priceOptions.map((p) => (
                <option key={p} value={p}>${p / 1000}k</option>
              ))}
            </select>
          </label>
          <label className="flex flex-col rounded-xl bg-white px-3 py-2 ring-1 ring-line">
            <span className="text-xs font-semibold text-ink-muted">Bedrooms</span>
            <select value={beds} onChange={(e) => update("beds", e.target.value, setBeds)} className="bg-transparent font-semibold focus:outline-none">
              <option value="">Any</option>
              <option value="2">2+</option>
              <option value="3">3+</option>
              <option value="4">4+</option>
            </select>
          </label>
          <label className="flex flex-col rounded-xl bg-white px-3 py-2 ring-1 ring-line">
            <span className="text-xs font-semibold text-ink-muted">Home type</span>
            <select value={type} onChange={(e) => update("type", e.target.value, setType)} className="bg-transparent font-semibold focus:outline-none">
              {types.map((t) => (
                <option key={t} value={t}>{t || "Any type"}</option>
              ))}
            </select>
          </label>
          <label className="flex flex-col rounded-xl bg-white px-3 py-2 ring-1 ring-line">
            <span className="text-xs font-semibold text-ink-muted">Sort by</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="bg-transparent font-semibold focus:outline-none">
              <option value="newest">Newest</option>
              <option value="price-asc">Price, low to high</option>
              <option value="price-desc">Price, high to low</option>
              <option value="size">Largest</option>
            </select>
          </label>
        </div>
      </div>

      <p className="mt-8 text-ink-soft" aria-live="polite">
        {results.length === 1 ? "1 home matches" : `${results.length} homes match`}
        {(hood || max || beds || type) && (
          <button type="button" onClick={reset} className="ml-3 font-semibold text-ink underline underline-offset-4">
            Clear filters
          </button>
        )}
      </p>

      <motion.div layout className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {results.map((l) => (
            <motion.div
              key={l.slug}
              layout
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <ListingCard listing={l} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {results.length === 0 && (
        <div className="mt-4 rounded-[2rem] bg-mist p-10 text-center">
          <h2 className="text-3xl font-bold">Nothing matches yet</h2>
          <p className="mx-auto mt-3 max-w-md text-ink-soft">
            Widen the price or bedroom filter, or tell us what you&apos;re looking for. Many of our homes sell before they reach the big listing sites.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={reset} className="btn btn-dark">Clear filters</button>
            <Link href="/contact" className="btn btn-primary">Tell us what you need</Link>
          </div>
        </div>
      )}
    </div>
  );
}
