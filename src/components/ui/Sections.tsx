import Image from "next/image";
import { Phone, Clock, ShieldCheck } from "lucide-react";
import { LeadForm } from "@/components/forms/LeadForm";
import { consultationFields } from "@/components/forms/fields";
import { SplitHeading, Reveal, Parallax } from "@/components/motion/Reveal";
import { site } from "@/lib/data";
import { u } from "@/lib/images";

export function Marquee({ items, className = "" }: { items: string[]; className?: string }) {
  const row = [...items, ...items];
  return (
    <div className={`overflow-hidden ${className}`} aria-hidden>
      <div className="animate-marquee flex w-max gap-10 whitespace-nowrap py-5">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-2xl font-semibold tracking-tight md:text-3xl">
            {t}
            <svg viewBox="0 0 48 40" className="h-6 w-auto opacity-60" aria-hidden>
              <path d="M13 38V15L24 4l11 11v23z" fill="currentColor" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}

export function PageHero({
  title,
  intro,
  image,
  alt,
  children,
}: {
  title: string;
  intro: string;
  image: string;
  alt: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pb-16 pt-32 md:pb-24 md:pt-40">
      <div aria-hidden className="pointer-events-none absolute -right-48 -top-24 h-[40rem] w-[40rem] rounded-full bg-mist" />
      <div className="container-x relative grid items-end gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <SplitHeading as="h1" immediate text={title} className="text-[clamp(2.7rem,6.4vw,5.2rem)] font-bold" />
          <Reveal delay={0.3}>
            <p className="mt-6 max-w-xl text-lg text-ink-soft md:text-xl">{intro}</p>
          </Reveal>
          {children && <Reveal delay={0.45}>{children}</Reveal>}
        </div>
        <Reveal delay={0.2} className="lg:col-span-5">
          <Parallax strength={40} className="arch aspect-[4/5] w-full max-w-md bg-mist lg:ml-auto">
            <Image src={u(image, 1000, 1250)} alt={alt} fill preload sizes="(min-width: 1024px) 35vw, 100vw" className="object-cover" />
          </Parallax>
        </Reveal>
      </div>
    </section>
  );
}

export function ConsultationCTA({
  image,
  alt,
  title = "Let's find your front door",
  body = "Book a free 30-minute call with a buyer specialist. We'll talk through budget, neighborhoods and assistance programs, and you'll leave with a plan.",
  source,
}: {
  image: string;
  alt: string;
  title?: string;
  body?: string;
  source?: string;
}) {
  return (
    <section id="book" className="relative scroll-mt-24 bg-ink py-20 text-paper md:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SplitHeading text={title} className="text-[clamp(2.3rem,5vw,4rem)] font-bold" />
          <p className="mt-5 max-w-md text-lg text-paper/75">{body}</p>
          <ul className="mt-8 space-y-3 text-paper/85">
            <li className="flex items-center gap-3"><Clock className="h-5 w-5 text-marigold" aria-hidden /> We reply within one business day</li>
            <li className="flex items-center gap-3"><ShieldCheck className="h-5 w-5 text-marigold" aria-hidden /> No cost, no obligation, no credit check</li>
            <li className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-marigold" aria-hidden /> Prefer to talk now?{" "}
              <a href={site.phoneHref} className="font-semibold text-paper underline underline-offset-4">{site.phone}</a>
            </li>
          </ul>
          <Reveal className="mt-10 hidden lg:block">
            <Parallax strength={30} className="arch-sm aspect-[5/4] w-full max-w-sm">
              <Image src={u(image, 900, 720)} alt={alt} fill sizes="30vw" className="object-cover" />
            </Parallax>
          </Reveal>
        </div>
        <Reveal className="lg:col-span-7">
          <div className="rounded-[2rem] bg-paper p-6 text-ink md:p-10">
            <h3 className="font-display text-2xl font-semibold">Book your free buyer call</h3>
            <p className="mb-6 mt-1 text-ink-soft">Takes about a minute. We&apos;ll call or email to pick a time that works.</p>
            <LeadForm
              formType="consultation"
              fields={consultationFields}
              hidden={source ? { source } : undefined}
              submitLabel="Book my free call"
              successTitle="Your call request is in"
              successBody="A buyer specialist will reach out within one business day to set a time. Check your inbox for a confirmation."
              note={<>By sending this form you agree to be contacted about your home search. We never sell your information.</>}
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
