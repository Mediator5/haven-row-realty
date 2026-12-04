import type { Metadata } from "next";
import Image from "next/image";
import { Phone } from "lucide-react";
import { PageHero, ConsultationCTA } from "@/components/ui/Sections";
import { Reveal, SplitHeading, Parallax, ClipReveal } from "@/components/motion/Reveal";
import { team } from "@/lib/data";
import { photos, u } from "@/lib/images";

export const metadata: Metadata = {
  title: "About us & our team",
  description: "Haven Row Realty is a neighborhood brokerage founded in 2014 to help first-time buyers and growing families buy homes they can afford.",
};

const values = [
  { title: "Explain everything", body: "No jargon, no rushing. If a term comes up, we explain it. If you need to sleep on a decision, we wait." },
  { title: "Affordable means affordable", body: "We plan around a payment you can live with, not the biggest loan a lender will approve." },
  { title: "Neighbors, not strangers", body: "We live in these neighborhoods, send our kids to these schools and shop at these markets." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="We started with one first home"
        intro="In 2014, Danielle Brooks used a down payment grant to buy a two-bedroom townhome on Cedar Row. Nobody had told her the grant existed. She founded Haven Row so the next buyer would hear about it on day one."
        image={photos.agentDanielle}
        alt="Portrait of Danielle Brooks, founder of Haven Row Realty"
      />

      <section className="pb-20 md:pb-28">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <ClipReveal className="lg:col-span-7">
            <Parallax strength={60} className="aspect-[16/10] rounded-[2rem]">
              <Image src={u(photos.showingGroup, 1600, 1000)} alt="Haven Row agents showing a home to a family" fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
            </Parallax>
          </ClipReveal>
          <div className="self-center lg:col-span-5">
            <SplitHeading text="What we believe" className="text-[clamp(2.2rem,4.4vw,3.4rem)] font-bold" />
            <div className="mt-8 space-y-7">
              {values.map((v, i) => (
                <Reveal key={v.title} delay={i * 0.08} className="border-l-4 border-marigold pl-5">
                  <h3 className="font-sans text-xl font-bold tracking-normal">{v.title}</h3>
                  <p className="mt-1 text-ink-soft">{v.body}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-mist py-20 md:py-28" id="team">
        <div className="container-x">
          <SplitHeading text="The team" className="text-[clamp(2.4rem,6vw,4.6rem)] font-bold" />
          <div className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((m, i) => (
              <Reveal key={m.name} delay={(i % 3) * 0.1} as="article">
                <div className="group arch-sm relative aspect-[4/5] overflow-hidden bg-mist-deep">
                  <Image src={u(m.image, 800, 1000)} alt={`Portrait of ${m.name}`} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
                </div>
                <h3 className="mt-5 text-2xl font-bold">{m.name}</h3>
                <p className="font-semibold text-marigold-deep">{m.role}</p>
                <p className="mt-3 text-ink-soft">{m.bio}</p>
                <a href={`tel:${m.phone.replace(/\D/g, "")}`} className="mt-4 inline-flex items-center gap-2 font-semibold underline-offset-4 hover:underline">
                  <Phone className="h-4 w-4" aria-hidden /> {m.phone}
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ConsultationCTA image={photos.coupleUnpacking} alt="A couple unpacking boxes in their new home" title="Come say hello" body="Book a free call with whichever of us fits your search, or tell us what you need and we'll match you." />
    </>
  );
}
