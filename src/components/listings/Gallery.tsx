"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X, Expand } from "lucide-react";
import { u } from "@/lib/images";

export function Gallery({ images, address }: { images: string[]; address: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const labels = ["Front of the home", "Living room", "Kitchen", "Bedroom"];

  const step = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + images.length) % images.length)), [images.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open, step]);

  return (
    <>
      <div className="grid h-[60vh] min-h-[24rem] grid-cols-4 grid-rows-2 gap-2 md:h-[72vh]">
        {images.slice(0, 4).map((img, i) => (
          <motion.button
            key={img + i}
            type="button"
            onClick={() => setOpen(i)}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className={`group relative overflow-hidden bg-mist ${
              i === 0 ? "col-span-4 row-span-1 rounded-t-[1.75rem] md:col-span-2 md:row-span-2 md:rounded-l-[1.75rem] md:rounded-tr-none" : ""
            } ${i === 1 ? "col-span-2 md:col-span-1" : ""} ${i === 2 ? "col-span-2 md:col-span-1 md:rounded-tr-[1.75rem]" : ""} ${
              i === 3 ? "col-span-4 rounded-b-[1.75rem] md:col-span-2 md:rounded-bl-none md:rounded-br-[1.75rem]" : ""
            } ${i === 1 || i === 2 ? "hidden md:block" : ""}`}
            aria-label={`Open photo: ${labels[i] ?? "photo"} of ${address}`}
          >
            <Image
              src={u(img, i === 0 ? 1600 : 900)}
              alt={`${labels[i] ?? "Photo"} of ${address}`}
              fill
              preload={i === 0}
              sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 100vw"}
              className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
            />
            {i === 3 && (
              <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2 text-sm font-semibold text-ink shadow">
                <Expand className="h-4 w-4" aria-hidden /> View {images.length} photos
              </span>
            )}
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Photos of ${address}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/95 p-4"
            onClick={() => setOpen(null)}
            data-lenis-prevent
          >
            <button type="button" aria-label="Close photos" className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full bg-paper/10 text-paper" onClick={() => setOpen(null)}>
              <X className="h-6 w-6" />
            </button>
            <button
              type="button"
              aria-label="Previous photo"
              className="absolute left-4 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-paper/10 text-paper"
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              aria-label="Next photo"
              className="absolute right-4 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-paper/10 text-paper"
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
            >
              <ChevronRight className="h-6 w-6" />
            </button>
            <AnimatePresence mode="wait">
              <motion.div
                key={open}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35 }}
                className="relative h-[80vh] w-full max-w-6xl"
                onClick={(e) => e.stopPropagation()}
              >
                <Image src={u(images[open], 2000)} alt={`${labels[open] ?? "Photo"} of ${address}`} fill sizes="100vw" className="rounded-2xl object-contain" />
              </motion.div>
            </AnimatePresence>
            <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-sm font-medium text-paper/80">
              {open + 1} / {images.length} · {labels[open]}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
