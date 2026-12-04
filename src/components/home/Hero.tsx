"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Search, Star } from "lucide-react";
import { SplitHeading, Magnetic } from "@/components/motion/Reveal";
import { neighborhoods } from "@/lib/data";
import { photos, u } from "@/lib/images";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const chipY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const circleY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section ref={ref} className="relative overflow-hidden pb-20 pt-28 md:pb-28 md:pt-36">
      {/* soft backdrop shapes */}
      <div aria-hidden className="pointer-events-none absolute -right-40 top-10 h-[46rem] w-[46rem] rounded-full bg-mist" />
      <div aria-hidden className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-blush/60 blur-2xl" />

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="inline-flex items-center gap-2 rounded-full bg-sage-soft px-3.5 py-1.5 text-sm font-semibold text-ink"
          >
            <span className="h-2 w-2 rounded-full bg-sage" /> 12 homes under $600k listed this week
          </motion.p>

          <SplitHeading
            as="h1"
            immediate
            delay={0.1}
            text="Your first front door is closer than you think."
            className="mt-6 text-[clamp(2.9rem,7vw,5.6rem)] font-bold text-ink"
          />

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.55 }}
            className="mt-6 max-w-xl text-lg text-ink-soft md:text-xl"
          >
            We help first-time buyers and growing families find a home they can afford, in a neighborhood they&apos;ll love, and explain every step on the way to the keys.
          </motion.p>

          {/* Quick search */}
          <motion.form
            action="/listings"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.7 }}
            className="mt-9 grid gap-2 rounded-[1.75rem] bg-white p-2 shadow-[0_20px_60px_-25px_rgb(16_42_60/0.35)] ring-1 ring-line sm:grid-cols-[1.2fr_1fr_auto]"
          >
            <label className="flex flex-col rounded-2xl px-4 py-2.5 hover:bg-mist/60">
              <span className="text-xs font-semibold text-ink-muted">Neighborhood</span>
              <select name="hood" defaultValue="" className="bg-transparent font-semibold text-ink focus:outline-none">
                <option value="">Anywhere</option>
                {neighborhoods.map((n) => (
                  <option key={n.slug} value={n.slug}>
                    {n.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col rounded-2xl px-4 py-2.5 hover:bg-mist/60">
              <span className="text-xs font-semibold text-ink-muted">Max price</span>
              <select name="max" defaultValue="" className="bg-transparent font-semibold text-ink focus:outline-none">
                <option value="">Any price</option>
                <option value="300000">$300k</option>
                <option value="350000">$350k</option>
                <option value="400000">$400k</option>
                <option value="450000">$450k</option>
                <option value="500000">$500k</option>
                <option value="600000">$600k</option>
              </select>
            </label>
            <button type="submit" className="btn btn-dark !rounded-[1.25rem] !px-6">
              <Search className="h-5 w-5" aria-hidden />
              Find homes
            </button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4"
          >
            <Magnetic>
              <Link href="/contact" className="btn btn-primary">
                Book a free buyer call
              </Link>
            </Magnetic>
            <div className="flex items-center gap-3">
              <div className="flex -space-x-3">
                {[photos.portraitAfro, photos.portraitRed, photos.portraitManPolo, photos.portraitManStreet].map((p) => (
                  <Image
                    key={p}
                    src={u(p, 120, 120)}
                    alt=""
                    width={40}
                    height={40}
                    className="h-10 w-10 rounded-full object-cover ring-2 ring-paper"
                  />
                ))}
              </div>
              <div className="text-sm leading-tight">
                <span className="flex text-marigold-deep" aria-label="4.9 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" aria-hidden />
                  ))}
                </span>
                <span className="font-semibold text-ink">4.9 from 310 families</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Image composition */}
        <div className="relative lg:col-span-6">
          <motion.div
            initial={{ clipPath: "inset(100% 0% 0% 0% round 999px 999px 24px 24px)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0% round 999px 999px 24px 24px)" }}
            transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1], delay: 0.15 }}
            className="arch relative ml-auto aspect-[4/5] w-full max-w-[34rem] overflow-hidden bg-mist-deep"
          >
            <motion.div style={{ y: imgY }} className="absolute -inset-y-[10%] inset-x-0">
              <motion.div
                initial={{ scale: 1.25 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.8, ease, delay: 0.15 }}
                className="relative h-full w-full"
              >
                <Image
                  src={u(photos.couplePorch, 1200, 1500)}
                  alt="A smiling couple sitting together on the front steps of their home"
                  fill
                  preload
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div
            style={{ y: circleY }}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease, delay: 1 }}
            className="absolute -left-2 bottom-10 h-36 w-36 overflow-hidden rounded-full ring-8 ring-paper sm:h-44 sm:w-44 lg:-left-10"
          >
            <Image src={u(photos.familyOfThree, 500, 500)} alt="A young family of three smiling together" fill sizes="176px" className="object-cover" />
          </motion.div>

          <motion.div
            style={{ y: chipY }}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease, delay: 1.2 }}
            className="absolute right-2 top-[18%] max-w-[15rem] rounded-2xl bg-white p-4 shadow-[0_24px_60px_-20px_rgb(16_42_60/0.45)] sm:-right-4"
          >
            <p className="text-sm font-medium text-ink-muted">The Walkers closed in</p>
            <p className="font-display text-3xl font-bold text-ink">47 days</p>
            <p className="mt-1 text-sm text-ink-soft">with $12,500 in down payment help</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
