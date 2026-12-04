"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useLayoutEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { ListingCard } from "@/components/listings/ListingCard";
import { SplitHeading } from "@/components/motion/Reveal";
import type { Listing } from "@/lib/data";

/** Vertical scroll drives the row of listings sideways on larger screens; phones get a swipeable row. */
export function ListingsRail({ listings }: { listings: Listing[] }) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  useLayoutEffect(() => {
    const measure = () => {
      if (!track.current) return;
      const isWide = window.matchMedia("(min-width: 768px)").matches;
      setDistance(isWide ? Math.max(0, track.current.scrollWidth - window.innerWidth) : 0);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const pinned = distance > 0;

  return (
    <section
      ref={section}
      className="relative bg-mist"
      style={pinned ? { height: `calc(100vh + ${distance}px)` } : undefined}
      aria-labelledby="fresh-listings"
    >
      <div className={pinned ? "sticky top-0 flex h-screen flex-col justify-center overflow-hidden" : "py-20"}>
        <div className="container-x flex flex-wrap items-end justify-between gap-6">
          <div>
            <SplitHeading text="Fresh on the market" className="text-[clamp(2.2rem,5vw,4rem)] font-bold" />
            <p className="mt-3 max-w-lg text-ink-soft">
              Hand-picked homes for first-time buyers and growing families. Every card shows an estimated monthly payment, so you can see what fits.
            </p>
          </div>
          <Link href="/listings" className="btn btn-dark">
            See all homes
          </Link>
        </div>

        <motion.div
          ref={track}
          style={pinned ? { x } : undefined}
          className={
            pinned
              ? "mt-10 flex w-max gap-6 pl-[max(1.25rem,calc((100vw-82rem)/2+3rem))] pr-[8vw]"
              : "mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none]"
          }
          data-lenis-prevent={pinned ? undefined : true}
        >
          {listings.map((l) => (
            <ListingCard key={l.slug} listing={l} sizes="380px" className="w-[82vw] max-w-[24rem] shrink-0 snap-start md:w-[24rem]" />
          ))}
          <Link
            href="/listings"
            className="arch-sm flex w-[70vw] max-w-[20rem] shrink-0 snap-start flex-col items-start justify-end bg-ink p-8 text-paper md:w-[20rem]"
          >
            <span className="font-display text-3xl font-bold leading-tight">Browse every home we&apos;re showing</span>
            <span className="mt-4 inline-flex items-center gap-2 font-semibold text-marigold">
              View listings <ArrowRight className="h-4 w-4" aria-hidden />
            </span>
          </Link>
        </motion.div>

        {pinned && (
          <div className="container-x mt-10">
            <div className="h-1 w-full overflow-hidden rounded-full bg-mist-deep">
              <motion.div style={{ width: bar }} className="h-full rounded-full bg-ink" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
