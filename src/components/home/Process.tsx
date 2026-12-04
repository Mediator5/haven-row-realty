"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { SplitHeading } from "@/components/motion/Reveal";
import { photos, u } from "@/lib/images";

const steps = [
  {
    title: "A free 30-minute call",
    body: "Tell us what you need: bedrooms, schools, commute, budget. We'll explain how buying works here and what it will cost, with no pressure to start.",
    detail: "Most people leave the call with a clear number and a short to-do list.",
    image: photos.coupleNewRoom,
    alt: "A couple talking and laughing on the floor of an empty room",
  },
  {
    title: "Get loan-ready and find help",
    body: "We connect you with lenders who know FHA, VA, USDA and down payment assistance, and we check every program you might qualify for.",
    detail: "Our buyers have found an average of $11,200 in assistance.",
    image: photos.coupleTablet,
    alt: "A couple reviewing numbers on a tablet among moving boxes",
  },
  {
    title: "Tour homes that actually fit",
    body: "We shortlist homes that match your budget and your life, then tour them with you, pointing out what matters: roofs, schools, flood zones, resale.",
    detail: "Evening and weekend tours, in person or by live video.",
    image: photos.showingLivingRoom,
    alt: "An agent showing a living room to a couple",
  },
  {
    title: "Offer, inspect, close",
    body: "We write an offer that's strong without overpaying, negotiate repairs and seller credits, and keep every deadline on track until the keys are yours.",
    detail: "Our buyers average 52 days from first call to keys.",
    image: photos.keysHandover,
    alt: "New homeowners receiving keys in front of a house",
  },
];

function Step({ i, onActive }: { i: number; onActive: (i: number) => void }) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });
  useEffect(() => {
    if (inView) onActive(i);
  }, [inView, i, onActive]);
  const s = steps[i];
  return (
    <li ref={ref} className="relative flex min-h-[70vh] flex-col justify-center py-10 lg:min-h-[80vh]">
      <span className="font-display text-sm font-bold text-marigold-deep">Step {i + 1} of 4</span>
      <h3 className="mt-3 text-[clamp(1.9rem,3.5vw,3rem)] font-bold">{s.title}</h3>
      <p className="mt-4 max-w-lg text-lg text-ink-soft">{s.body}</p>
      <p className="mt-5 max-w-lg border-l-4 border-marigold pl-4 font-medium text-ink">{s.detail}</p>
      <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-3xl lg:hidden">
        <Image src={u(s.image, 900, 675)} alt={s.alt} fill sizes="100vw" className="object-cover" />
      </div>
    </li>
  );
}

export function Process() {
  const [active, setActive] = useState(0);
  return (
    <section className="relative bg-paper py-24" aria-labelledby="process-heading">
      <div className="container-x">
        <div className="max-w-2xl">
          <SplitHeading text="How buying with us works" className="text-[clamp(2.2rem,5vw,4rem)] font-bold" />
          <p className="mt-4 text-lg text-ink-soft">Four steps. One team the whole way. You&apos;ll always know what happens next and what it costs.</p>
        </div>

        <div className="mt-6 grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="sticky top-0 hidden h-screen items-center lg:flex">
            <div className="arch relative aspect-[4/5] w-full max-w-[32rem] overflow-hidden bg-mist">
              <AnimatePresence initial={false}>
                <motion.div
                  key={active}
                  initial={{ clipPath: "inset(100% 0% 0% 0%)", scale: 1.15 }}
                  animate={{ clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
                  exit={{ opacity: 0.999 }}
                  transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
                  className="absolute inset-0"
                >
                  <Image src={u(steps[active].image, 1000, 1250)} alt={steps[active].alt} fill sizes="40vw" className="object-cover" />
                </motion.div>
              </AnimatePresence>
              <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2 rounded-full bg-paper/90 px-3 py-2 backdrop-blur">
                {steps.map((_, i) => (
                  <span key={i} className={`h-2 rounded-full transition-all duration-500 ${i === active ? "w-8 bg-ink" : "w-2 bg-ink/25"}`} />
                ))}
              </div>
            </div>
          </div>

          <ol>
            {steps.map((_, i) => (
              <Step key={i} i={i} onActive={setActive} />
            ))}
            <li className="pb-4">
              <Link href="/contact" className="btn btn-primary">
                Start with step one
              </Link>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
