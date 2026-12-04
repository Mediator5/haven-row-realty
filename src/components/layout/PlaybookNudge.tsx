"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { X } from "lucide-react";
import { LeadForm } from "@/components/forms/LeadForm";
import { playbookFields } from "@/components/forms/fields";
import { photos, u } from "@/lib/images";

const KEY = "hr-playbook-dismissed";

function wasDismissed() {
  try {
    return window.localStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
}

/** A one-time, dismissible offer for the free buyer playbook. Desktop only. */
export function PlaybookNudge() {
  const pathname = usePathname();
  const { scrollYProgress } = useScroll();
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);

  const excluded = pathname === "/buyers" || pathname === "/contact" || pathname === "/privacy";

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (!done && !excluded && p > 0.6 && !wasDismissed()) setOpen(true);
  });

  useEffect(() => {
    if (excluded) return;
    const t = window.setTimeout(() => {
      if (!wasDismissed()) setOpen(true);
    }, 40000);
    return () => window.clearTimeout(t);
  }, [excluded]);

  function dismiss() {
    setOpen(false);
    setDone(true);
    try {
      window.localStorage.setItem(KEY, "1");
    } catch {
      /* storage unavailable — fine */
    }
  }

  return (
    <AnimatePresence>
      {open && !done && !excluded && (
        <motion.aside
          aria-label="Free first-time buyer playbook"
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40, scale: 0.96 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-6 left-6 z-40 hidden w-[23rem] overflow-hidden rounded-[1.75rem] bg-paper shadow-[0_30px_80px_-20px_rgb(16_42_60/0.45)] ring-1 ring-line md:block"
        >
          <button
            type="button"
            onClick={dismiss}
            aria-label="Close"
            className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-paper/90 text-ink shadow"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="relative h-32">
            <Image src={u(photos.coupleTablet, 800, 400)} alt="A couple reviewing home options on a tablet among moving boxes" fill sizes="368px" className="object-cover" />
          </div>
          <div className="p-6">
            <h2 className="font-display text-xl font-semibold leading-tight">The first-time buyer playbook</h2>
            <p className="mt-1.5 text-sm text-ink-soft">
              Twelve pages on budgets, down payment help and making an offer that wins. Free, in your inbox.
            </p>
            <LeadForm
              className="mt-4"
              formType="playbook"
              compact
              fields={playbookFields}
              submitLabel="Email me the playbook"
              successTitle="Check your inbox"
              successBody="The playbook is on its way. It can take a couple of minutes to arrive."
            />
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
