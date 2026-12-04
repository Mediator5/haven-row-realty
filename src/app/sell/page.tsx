import type { Metadata } from "next";
import Image from "next/image";
import { CalendarClock, Hammer, Megaphone, Handshake } from "lucide-react";
import { LeadForm } from "@/components/forms/LeadForm";
import { valuationFields } from "@/components/forms/fields";
import { Reveal, SplitHeading, Parallax, Counter } from "@/components/motion/Reveal";
import { Faq } from "@/components/ui/Faq";
import { photos, u } from "@/lib/images";

export const metadata: Metadata = {
  title: "Sell your home & move up",
  description: "Outgrown your starter home? Get a free home valuation and a plan to sell and buy on one timeline, so your family only moves once.",
};

const paths = [
  {
    icon: CalendarClock,
    title: "Sell and buy on the same day",
    body: "We line up both closings so the money from your sale funds your purchase the same afternoon. One moving truck, one weekend.",
  },
  {
    icon: Handshake,
    title: "Sell first, then rent back",
    body: "Lock in your sale price, then stay in your home for up to 60 days while you close on the next one. No temporary housing.",
  },
  {
    icon: Megaphone,
    title: "Buy first with bridge financing",
    body: "Some lenders let you borrow against your current equity, so you can make a strong, non-contingent offer on the next home.",
  },
];

const prep = [
  { icon: Hammer, title: "A short, prioritized fix list", body: "We walk through your home and tell you which $500 repairs add $5,000, and which projects to skip." },
  { icon: Megaphone, title: "Photos, video and a floor plan", body: "Professional photography, a video walkthrough and a measured floor plan are included with every listing." },
  { icon: CalendarClock, title: "Showings that work with kids", body: "We schedule showings in blocks around naps, school runs and dinner, and handle the lockbox." },
];

const sellFaqs = [
  { q: "How do you work out what my home is worth?", a: "We compare your home with recent sales nearby, adjust for size, condition and upgrades, and look at what's currently competing with it. You'll get a written analysis with a recommended range." },
  { q: "Is the valuation really free?", a: "Yes. There's no cost and no commitment to list with us. Most families use it to plan their budget for the next home." },
  { q: "What does it cost to sell?", a: "Your commission and fees are agreed in writing before you list. We'll show you an estimated net sheet so you know what you'll walk away with." },
  { q: "Do I need to stage my home?", a: "Not always. For most family homes we suggest decluttering and a few rented pieces in key rooms. We'll recommend what makes sense for your price point." },
];

export default function SellPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-20 pt-32 md:pt-40">
        <div aria-hidden className="pointer-events-none absolute -left-40 top-20 h-[36rem] w-[36rem] rounded-full bg-blush/70" />
        <div className="container-x relative grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SplitHeading as="h1" immediate text="Outgrown your first home? Let's move you up." className="text-[clamp(2.7rem,6vw,5rem)] font-bold" />
            <Reveal delay={0.3}>
              <p className="mt-6 max-w-xl text-lg text-ink-soft md:text-xl">
                Find out what your home is worth, then sell it and buy the next one on one timeline. Your family moves once, and nobody sleeps on an air mattress.
              </p>
            </Reveal>
            <Reveal delay={0.4} className="mt-10 hidden lg:block">
              <Parallax strength={40} className="arch-sm aspect-[5/4] w-full max-w-md">
                <Image src={u(photos.familyOfThreeCouch, 1000, 800)} alt="A family of three relaxing on their couch" fill preload sizes="40vw" className="object-cover" />
              </Parallax>
            </Reveal>
          </div>
          <Reveal delay={0.2} className="lg:col-span-6">
            <div id="valuation" className="scroll-mt-28 rounded-[2rem] bg-white p-6 shadow-[0_40px_90px_-40px_rgb(16_42_60/0.5)] ring-1 ring-line md:p-10">
              <h2 className="text-3xl font-bold">What&apos;s my home worth?</h2>
              <p className="mb-6 mt-2 text-ink-soft">Get a free, written valuation from a local agent within two business days. Not an automated estimate.</p>
              <LeadForm
                formType="valuation"
                fields={valuationFields}
                submitLabel="Get my free home valuation"
                successTitle="Valuation requested"
                successBody="Emily from our family relocation team will prepare your analysis and be in touch within two business days."
                note="No obligation to list. We never share your details."
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink py-20 text-paper md:py-28">
        <div className="container-x">
          <dl className="grid gap-10 sm:grid-cols-3">
            <div>
              <dt className="text-paper/70">Average sale-to-list price</dt>
              <dd className="mt-1 font-display text-6xl font-bold text-marigold"><Counter to={101.4} decimals={1} suffix="%" /></dd>
            </div>
            <div>
              <dt className="text-paper/70">Median days on market</dt>
              <dd className="mt-1 font-display text-6xl font-bold text-marigold"><Counter to={9} /></dd>
            </div>
            <div>
              <dt className="text-paper/70">Move-up families helped since 2014</dt>
              <dd className="mt-1 font-display text-6xl font-bold text-marigold"><Counter to={186} /></dd>
            </div>
          </dl>
          <p className="mt-6 text-sm text-paper/50">Haven Row listings, last 12 months.</p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-x">
          <SplitHeading text="Three ways to make the move" className="text-[clamp(2.2rem,5vw,4rem)] font-bold" />
          <p className="mt-4 max-w-2xl text-lg text-ink-soft">The right one depends on your equity, your lender and the market. We&apos;ll recommend one after the valuation.</p>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {paths.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.1} className="rounded-[1.75rem] bg-mist p-8">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-marigold">
                  <p.icon className="h-6 w-6" aria-hidden />
                </span>
                <h3 className="mt-6 text-2xl font-bold">{p.title}</h3>
                <p className="mt-3 text-ink-soft">{p.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SplitHeading text="Listing a home with kids in it" className="text-[clamp(2.2rem,5vw,3.6rem)] font-bold" />
            <div className="mt-10 space-y-8">
              {prep.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.08} className="flex gap-5">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-sage-soft">
                    <p.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-sans text-xl font-bold tracking-normal">{p.title}</h3>
                    <p className="mt-1 text-ink-soft">{p.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal>
            <Parallax strength={50} className="arch aspect-[4/5] w-full max-w-lg lg:ml-auto">
              <Image src={u(photos.familyKitchenBoys, 1000, 1250)} alt="Parents and two boys together in their kitchen" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </Parallax>
          </Reveal>
        </div>
      </section>

      <section className="bg-mist py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SplitHeading text="Selling questions" className="text-[clamp(2.2rem,4.4vw,3.4rem)] font-bold" />
            <a href="#valuation" className="btn btn-primary mt-8">Get my free valuation</a>
          </div>
          <div className="lg:col-span-8">
            <Faq items={sellFaqs} />
          </div>
        </div>
      </section>
    </>
  );
}
