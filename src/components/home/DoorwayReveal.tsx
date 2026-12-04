"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Counter } from "@/components/motion/Reveal";
import { photos, u } from "@/lib/images";

/**
 * The signature scroll moment: a front-door arch that opens up to fill the screen.
 * The clip path is driven by a single CSS variable (--p, 0 → 1) so it stays smooth.
 */
export function DoorwayReveal() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const p = useTransform(scrollYProgress, [0.05, 0.55], [0, 1], { clamp: true });
  const scale = useTransform(scrollYProgress, [0, 0.6], [1.25, 1]);
  const introOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const introY = useTransform(scrollYProgress, [0, 0.2], [0, -60]);
  const outroOpacity = useTransform(scrollYProgress, [0.55, 0.7], [0, 1]);
  const outroY = useTransform(scrollYProgress, [0.55, 0.7], [40, 0]);
  const shade = useTransform(scrollYProgress, [0.45, 0.7], [0, 1]);

  return (
    <section ref={ref} className="relative h-[280vh] bg-paper" aria-label="Room for the life you're building">
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.div
          style={{ opacity: introOpacity, y: introY }}
          className="container-x absolute inset-x-0 top-[8vh] z-10 text-center md:top-[7vh]"
        >
          <h2 className="mx-auto max-w-3xl text-[clamp(2.2rem,5vw,4.2rem)] font-bold text-ink">Room for the life you&apos;re building</h2>
          <p className="mx-auto mt-3 max-w-md text-ink-soft">Keep scrolling. Every family deserves a door like this one.</p>
        </motion.div>

        <motion.div
          className="doorway absolute inset-0"
          style={{ ["--p" as string]: p }}
        >
          <motion.div style={{ scale }} className="absolute inset-0">
            <Image
              src={u(photos.familyKitchenCooking, 2000)}
              alt="A family cooking together in a bright kitchen"
              fill
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
          <motion.div style={{ opacity: shade }} className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent" />
        </motion.div>

        <motion.div
          style={{ opacity: outroOpacity, y: outroY }}
          className="container-x absolute inset-x-0 bottom-[8vh] z-10 text-paper"
        >
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <h3 className="text-[clamp(2rem,4.4vw,3.8rem)] font-bold lg:col-span-6">
              Three bedrooms, a yard, and a kitchen big enough for Sunday dinner.
            </h3>
            <dl className="grid grid-cols-3 gap-6 lg:col-span-6 lg:pl-10">
              <div>
                <dt className="text-sm text-paper/75">Families we&apos;ve helped home</dt>
                <dd className="mt-1 font-display text-[clamp(2rem,4vw,3.4rem)] font-bold text-marigold">
                  <Counter to={412} suffix="+" />
                </dd>
              </div>
              <div>
                <dt className="text-sm text-paper/75">Average assistance found</dt>
                <dd className="mt-1 font-display text-[clamp(2rem,4vw,3.4rem)] font-bold text-marigold">
                  <Counter to={11.2} prefix="$" suffix="k" decimals={1} />
                </dd>
              </div>
              <div>
                <dt className="text-sm text-paper/75">Average days, call to keys</dt>
                <dd className="mt-1 font-display text-[clamp(2rem,4vw,3.4rem)] font-bold text-marigold">
                  <Counter to={52} />
                </dd>
              </div>
            </dl>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
