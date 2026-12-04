import type { Metadata } from "next";
import Link from "next/link";
import { Affordability } from "@/components/home/Affordability";
import { ConsultationCTA } from "@/components/ui/Sections";
import { Reveal, SplitHeading } from "@/components/motion/Reveal";
import { photos } from "@/lib/images";

export const metadata: Metadata = {
  title: "Home affordability calculator",
  description: "See how much house you can comfortably afford based on income, debts, savings and interest rate. No sign-up or credit check.",
};

const tips = [
  {
    title: "Pay down a small debt first",
    body: "Clearing a $250 monthly car or card payment can raise your buying power by roughly $35,000 at today's rates.",
  },
  {
    title: "Ask about assistance before you save more",
    body: "A grant or forgivable loan can stand in for years of saving. We check what you qualify for on the first call.",
  },
  {
    title: "Comfortable beats maximum",
    body: "Lenders may approve more than this calculator shows. We plan around what lets you still save, travel and fix the water heater.",
  },
];

export default function AffordabilityPage() {
  return (
    <>
      <section className="pb-20 pt-32 md:pt-40">
        <div className="container-x">
          <div className="grid gap-6 md:grid-cols-12 md:items-end">
            <SplitHeading as="h1" immediate text="How much home can you afford?" className="text-[clamp(2.7rem,6.4vw,5.2rem)] font-bold md:col-span-8" />
            <Reveal delay={0.25} className="md:col-span-4">
              <p className="text-lg text-ink-soft">Move the sliders to see a comfortable price range and monthly payment. Nothing is saved until you choose to send it.</p>
            </Reveal>
          </div>
          <Reveal delay={0.2} className="mt-12">
            <Affordability variant="page" />
          </Reveal>
          <p className="mt-5 max-w-3xl text-sm text-ink-muted">
            This calculator uses common lender guidelines (housing at or under 28% of gross income, total debts at or under 36%) and is for planning only. It is not a loan offer or a pre-approval. Your lender will confirm what you qualify for.
          </p>

          <div className="mt-20 grid gap-6 md:grid-cols-3">
            {tips.map((t, i) => (
              <Reveal key={t.title} delay={i * 0.08} className="rounded-[1.75rem] bg-mist p-7">
                <h2 className="text-2xl font-bold">{t.title}</h2>
                <p className="mt-3 text-ink-soft">{t.body}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10">
            <Link href="/listings" className="btn btn-dark">Browse homes for sale</Link>
          </Reveal>
        </div>
      </section>
      <ConsultationCTA
        image={photos.familyKitchenBoys}
        alt="A family of four in their kitchen"
        title="Turn the estimate into a plan"
        body="A buyer specialist will walk you through the number, the loans that fit and the assistance you may qualify for. Free, and no credit check."
      />
    </>
  );
}
