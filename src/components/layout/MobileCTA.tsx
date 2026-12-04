"use client";

import Link from "next/link";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { Phone } from "lucide-react";
import { site } from "@/lib/data";

/** Sticky call-to-action bar for phones, shown after the visitor starts scrolling. */
export function MobileCTA() {
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setShow(y > 600));
  return (
    <motion.div
      initial={false}
      animate={{ y: show ? 0 : 120 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-3 bottom-3 z-40 flex gap-2 rounded-full bg-ink p-1.5 shadow-2xl shadow-ink/30 sm:hidden"
    >
      <a href={site.phoneHref} aria-label={`Call ${site.phone}`} className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-paper/10 text-paper">
        <Phone className="h-5 w-5" />
      </a>
      <Link href="/contact" className="btn btn-primary flex-1 !py-3.5">
        Book a free buyer call
      </Link>
    </motion.div>
  );
}
