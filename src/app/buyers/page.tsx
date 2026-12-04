import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero, ConsultationCTA } from "@/components/ui/Sections";
import { Faq } from "@/components/ui/Faq";
import { LeadForm } from "@/components/forms/LeadForm";
import { playbookFields } from "@/components/forms/fields";
import { Reveal, SplitHeading, Parallax, Counter } from "@/components/motion/Reveal";
import { faqs } from "@/lib/data";
import { photos, u } from "@/lib/images";

export const metadata: Metadata = {
  title: "First-time home buyer guide",
  description: "How much you need to save, which loans to ask about, how down payment assistance works and what happens from offer to keys.",
};

const loans = [
  { name: "FHA", down: "3.5%", credit: "580+", bestFor: "Buyers rebuilding credit or with modest savings" },
  { name: "Conventional 97", down: "3%", credit: "620+", bestFor: "First-time buyers with steady income and good credit" },
  { name: "VA", down: "0%", credit: "Lender-set, often 580–620", bestFor: "Veterans, active-duty service members and eligible spouses" },
  { name: "USDA", down: "0%", credit: "Lender-set, often 640", bestFor: "Homes in eligible areas, within income limits" },
];

const timeline = [
  { when: "Week 1", title: "Free consultation", body: "We talk budget, neighborhoods and must-haves, and map out your next steps." },
  { when: "Weeks 1–2", title: "Pre-approval and assistance", body: "A lender reviews your income and credit. We apply for any down payment programs you qualify for." },
  { when: "Weeks 2–6", title: "Touring and offers", body: "We tour homes that fit, then write an offer with the right price, terms and contingencies." },
  { when: "Weeks 6–7", title: "Inspection and appraisal", body: "An inspector checks the home. We negotiate repairs or credits, and the lender orders an appraisal." },
  { when: "Weeks 7–10", title: "Closing day", body: "Final walkthrough, sign the papers, get the keys. We'll bring the champagne (or the sparkling cider)." },
];

export default function BuyersPage() {
  return (
    <>
      <PageHero
        title="Your first home, explained in plain English"
        intro="How much to save, which loans to ask about, and how to get help with the down payment. Everything we tell first-time buyers on the first call, written down."
        image={photos.familyTableBaby}
        alt="A young family sitting together at their kitchen table"
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="#playbook" className="btn btn-primary">Get the free playbook</Link>
          <Link href="/affordability" className="btn btn-ghost">Check what you can afford</Link>
        </div>
      </PageHero>

      {/* What you need */}
      <section className="py-20 md:py-28">
        <div className="container-x">
          <div className="grid gap-6 md:grid-cols-12">
            <SplitHeading text="What you really need to save" className="text-[clamp(2.2rem,5vw,4rem)] font-bold md:col-span-7" />
            <Reveal delay={0.2} className="self-end md:col-span-5">
              <p className="text-lg text-ink-soft">An example on a $350,000 home with an FHA loan. Assistance programs and seller credits often cut the cash you need to close by half or more.</p>
            </Reveal>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              { label: "Down payment (3.5%)", value: 12250, note: "Can be partly or fully covered by down payment assistance." },
              { label: "Closing costs (about 3%)", value: 10500, note: "Often reduced with seller credits we negotiate in your offer." },
              { label: "Savings cushion", value: 3000, note: "Two months of payments set aside. Some lenders require it." },
            ].map((c, i) => (
              <Reveal key={c.label} delay={i * 0.1} className="rounded-[1.75rem] bg-mist p-7">
                <p className="font-semibold text-ink-soft">{c.label}</p>
                <p className="mt-2 font-display text-5xl font-bold">
                  <Counter to={c.value} prefix="$" />
                </p>
                <p className="mt-3 text-ink-soft">{c.note}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Loans */}
      <section className="bg-ink py-20 text-paper md:py-28">
        <div className="container-x">
          <SplitHeading text="Four loans worth asking about" className="text-[clamp(2.2rem,5vw,4rem)] font-bold" />
          <p className="mt-4 max-w-2xl text-lg text-paper/75">Requirements vary by lender and change over time. These are typical minimums we see; your lender will confirm what applies to you.</p>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {loans.map((l, i) => (
              <Reveal key={l.name} delay={i * 0.08} className="flex flex-col rounded-[1.75rem] bg-paper/[0.06] p-7 ring-1 ring-paper/10">
                <h3 className="text-3xl font-bold text-marigold">{l.name}</h3>
                <dl className="mt-6 space-y-4">
                  <div>
                    <dt className="text-sm text-paper/60">Minimum down</dt>
                    <dd className="font-display text-2xl font-bold">{l.down}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-paper/60">Typical credit score</dt>
                    <dd className="font-semibold">{l.credit}</dd>
                  </div>
                </dl>
                <p className="mt-auto pt-6 text-paper/80">{l.bestFor}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Down payment assistance */}
      <section className="py-20 md:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <Parallax strength={50} className="arch aspect-[4/5] w-full max-w-lg">
              <Image src={u(photos.keysClose, 1000, 1250)} alt="Two people holding a set of house keys" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </Parallax>
          </Reveal>
          <div>
            <SplitHeading text="Down payment help is real, and underused" className="text-[clamp(2.2rem,5vw,3.6rem)] font-bold" />
            <Reveal>
              <p className="mt-5 text-lg text-ink-soft">
                State and local housing agencies, some employers and some lenders offer grants and forgivable loans to first-time buyers. Many people never apply because they assume they won&apos;t qualify.
              </p>
              <ul className="mt-8 space-y-5">
                {[
                  ["Grants", "Money you never repay, usually a percentage of the price or a fixed amount."],
                  ["Forgivable second loans", "Forgiven after you live in the home for a set number of years."],
                  ["Deferred loans", "No monthly payment; repaid when you sell or refinance."],
                ].map(([t, b]) => (
                  <li key={t} className="border-l-4 border-sage pl-5">
                    <h3 className="font-sans text-lg font-bold tracking-normal">{t}</h3>
                    <p className="text-ink-soft">{b}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-8 font-medium">Haven Row buyers have found an average of $11,200 in assistance. We check every program on your first call.</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-mist py-20 md:py-28">
        <div className="container-x">
          <SplitHeading text="From first call to keys in about 10 weeks" className="text-[clamp(2.2rem,5vw,4rem)] font-bold" />
          <ol className="relative mt-14 space-y-6 before:absolute before:bottom-4 before:left-[1.2rem] before:top-4 before:w-0.5 before:bg-mist-deep md:before:left-[1.45rem]">
            {timeline.map((t, i) => (
              <Reveal as="li" key={t.title} delay={i * 0.06} className="relative grid grid-cols-[2.5rem_1fr] gap-5 md:grid-cols-[3rem_10rem_1fr] md:items-baseline">
                <span className="relative z-10 grid h-10 w-10 place-items-center rounded-full bg-ink font-display font-bold text-marigold md:h-12 md:w-12">{i + 1}</span>
                <span className="col-start-2 text-sm font-semibold text-ink-muted md:col-start-auto">{t.when}</span>
                <div className="col-start-2 rounded-[1.5rem] bg-white p-6 md:col-start-auto">
                  <h3 className="text-2xl font-bold">{t.title}</h3>
                  <p className="mt-1 text-ink-soft">{t.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Playbook */}
      <section id="playbook" className="scroll-mt-24 py-20 md:py-28">
        <div className="container-x">
          <div className="grid overflow-hidden rounded-[2.25rem] bg-blush lg:grid-cols-2">
            <div className="relative min-h-[20rem]">
              <Parallax strength={40} className="absolute inset-0">
                <Image src={u(photos.coupleFloorBoxes, 1200, 1100)} alt="A couple sitting on the floor of their new home among moving boxes" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              </Parallax>
            </div>
            <div className="p-8 md:p-14">
              <h2 className="text-[clamp(2rem,4vw,3.2rem)] font-bold">Take the whole guide with you</h2>
              <p className="mt-4 max-w-md text-lg text-ink-soft">
                The 12-page playbook adds checklists, a savings tracker, questions to ask lenders and a sample offer. Free, straight to your inbox.
              </p>
              <LeadForm
                className="mt-8 max-w-md"
                formType="playbook"
                fields={[
                  ...playbookFields,
                  {
                    name: "stage",
                    label: "Where are you right now?",
                    type: "select",
                    options: ["Just starting to think about it", "Saving and fixing credit", "Ready to get pre-approved", "Already touring homes"],
                  },
                ]}
                submitLabel="Send me the playbook"
                successTitle="It's in your inbox"
                successBody="Give it a couple of minutes. If it's not there, check your promotions folder."
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="pb-24">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SplitHeading text="Questions we hear every week" className="text-[clamp(2.2rem,4.4vw,3.4rem)] font-bold" />
            <p className="mt-4 text-ink-soft">
              Don&apos;t see yours? <Link href="/contact" className="font-semibold text-ink underline underline-offset-4">Ask us directly</Link>.
            </p>
          </div>
          <div className="lg:col-span-8">
            <Faq items={faqs} />
          </div>
        </div>
      </section>

      <ConsultationCTA image={photos.coupleModelHouse} alt="A couple holding a small wooden model house" />
    </>
  );
}
