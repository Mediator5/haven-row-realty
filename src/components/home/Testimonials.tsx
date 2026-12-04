"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "@/lib/data";
import { u } from "@/lib/images";

export function Testimonials() {
  const [[index, dir], setState] = useState<[number, number]>([0, 1]);
  const t = testimonials[index];
  const go = (d: number) => setState(([i]) => [(i + d + testimonials.length) % testimonials.length, d]);

  return (
    <section className="bg-blush py-24 md:py-32" aria-labelledby="stories-heading">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12">
        <div className="relative mx-auto w-full max-w-md lg:col-span-5">
          <div className="arch relative aspect-[4/5] overflow-hidden bg-blush-deep">
            <AnimatePresence initial={false} custom={dir}>
              <motion.div
                key={index}
                custom={dir}
                initial={{ clipPath: dir > 0 ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)" }}
                animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                exit={{ opacity: 0.999 }}
                transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
                className="absolute inset-0"
              >
                <Image src={u(t.image, 900, 1125)} alt={`${t.name}, Haven Row clients`} fill sizes="(min-width: 1024px) 35vw, 90vw" className="object-cover" />
              </motion.div>
            </AnimatePresence>
          </div>
          <span className="absolute -right-3 -top-3 grid h-20 w-20 place-items-center rounded-full bg-marigold text-ink shadow-lg">
            <Quote className="h-8 w-8 fill-current" aria-hidden />
          </span>
        </div>

        <div className="lg:col-span-7 lg:pl-8">
          <h2 id="stories-heading" className="text-[clamp(1.1rem,1.6vw,1.25rem)] font-semibold tracking-normal text-ink-soft">
            Stories from the people who live here now
          </h2>
          <div className="relative mt-6 min-h-[16rem] md:min-h-[14rem]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.figure
                key={index}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <blockquote className="font-display text-[clamp(1.6rem,3vw,2.5rem)] font-medium leading-[1.2] tracking-tight text-ink">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6">
                  <span className="block font-semibold text-ink">{t.name}</span>
                  <span className="text-ink-soft">{t.detail}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>
          <div className="mt-8 flex items-center gap-4">
            <button type="button" onClick={() => go(-1)} aria-label="Previous story" className="grid h-12 w-12 place-items-center rounded-full bg-ink text-paper transition-transform hover:-translate-x-0.5">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next story" className="grid h-12 w-12 place-items-center rounded-full bg-ink text-paper transition-transform hover:translate-x-0.5">
              <ChevronRight className="h-5 w-5" />
            </button>
            <div className="ml-2 flex gap-2" role="tablist" aria-label="Choose a story">
              {testimonials.map((s, i) => (
                <button
                  key={s.name}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={s.name}
                  onClick={() => setState([i, i > index ? 1 : -1])}
                  className={`h-2.5 rounded-full transition-all duration-500 ${i === index ? "w-10 bg-ink" : "w-2.5 bg-ink/25"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
