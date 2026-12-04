import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { Hero } from "@/components/home/Hero";
import { DoorwayReveal } from "@/components/home/DoorwayReveal";
import { ListingsRail } from "@/components/home/ListingsRail";
import { Process } from "@/components/home/Process";
import { NeighborhoodCard } from "@/components/home/NeighborhoodCard";
import { Affordability } from "@/components/home/Affordability";
import { Testimonials } from "@/components/home/Testimonials";
import { Marquee, ConsultationCTA } from "@/components/ui/Sections";
import { LeadForm } from "@/components/forms/LeadForm";
import { playbookFields } from "@/components/forms/fields";
import { Reveal, SplitHeading, Parallax, ClipReveal } from "@/components/motion/Reveal";
import { listings, neighborhoods, team } from "@/lib/data";
import { photos, u } from "@/lib/images";

const audiences = [
  {
    title: "Buying your first home",
    body: "Renting feels like treading water and the process looks complicated. We make it simple and show you exactly what you can afford.",
    points: ["Down payment assistance search", "FHA, VA & USDA-friendly lenders", "Credit and savings game plan"],
    href: "/buyers",
    cta: "The first-time buyer guide",
    image: photos.coupleEmbrace,
    alt: "A couple embracing and smiling in their new living room",
  },
  {
    title: "Making room for a growing family",
    body: "The nursery is now the office and the backyard is a parking space. We help you sell the starter home and buy the next one in one smooth move.",
    points: ["Sell and buy on the same timeline", "School and commute research", "Bigger yards, more bedrooms, better value"],
    href: "/sell",
    cta: "Sell & move up",
    image: photos.dadAndGirls,
    alt: "A father playing with his two daughters on the living room floor",
  },
];

export default function Home() {
  return (
    <>
      <Hero />

      <div className="bg-ink text-paper">
        <Marquee items={["Maple Hollow", "FHA & VA friendly", "Cedar Row", "Down payment assistance", "Brookside Commons", "Linden Park", "Ashford Heights", "Riverbend"]} />
      </div>

      {/* Two audiences */}
      <section className="py-24 md:py-32" aria-labelledby="audiences">
        <div className="container-x">
          <div className="grid gap-6 md:grid-cols-12">
            <SplitHeading text="Two kinds of buyers. One team that knows both." className="text-[clamp(2.2rem,5vw,4rem)] font-bold md:col-span-8" />
            <Reveal delay={0.2} className="self-end md:col-span-4">
              <p className="text-lg text-ink-soft">Whether this is your first home or your next one, you get a specialist who has done it hundreds of times.</p>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            {audiences.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.12}>
                <article className="group h-full overflow-hidden rounded-[2rem] bg-mist">
                  <ClipReveal>
                    <Parallax strength={40} className="aspect-[16/10]">
                      <Image src={u(a.image, 1200, 750)} alt={a.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                    </Parallax>
                  </ClipReveal>
                  <div className="p-7 md:p-10">
                    <h3 className="text-3xl font-bold md:text-4xl">{a.title}</h3>
                    <p className="mt-3 max-w-lg text-ink-soft">{a.body}</p>
                    <ul className="mt-6 space-y-2.5">
                      {a.points.map((p) => (
                        <li key={p} className="flex items-center gap-3 font-medium">
                          <span className="grid h-6 w-6 place-items-center rounded-full bg-sage text-white">
                            <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
                          </span>
                          {p}
                        </li>
                      ))}
                    </ul>
                    <Link href={a.href} className="btn btn-dark mt-8">
                      {a.cta}
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <DoorwayReveal />

      <ListingsRail listings={listings.slice(0, 7)} />

      <Process />

      {/* Neighborhoods */}
      <section className="bg-mist py-24 md:py-32" aria-labelledby="hoods">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <SplitHeading text="Find the neighborhood before the house" className="text-[clamp(2.2rem,5vw,4rem)] font-bold" />
              <p className="mt-4 text-lg text-ink-soft">Schools, commutes, parks and prices for the six areas our families ask about most, written by agents who live in them.</p>
            </div>
            <Link href="/neighborhoods" className="btn btn-ghost">
              All neighborhood guides
            </Link>
          </div>
          <div className="mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {neighborhoods.map((n, i) => (
              <Reveal key={n.slug} delay={(i % 3) * 0.1} className={i % 3 === 1 ? "lg:translate-y-16" : ""}>
                <NeighborhoodCard n={n} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Affordability */}
      <section className="py-24 md:py-32" aria-labelledby="afford">
        <div className="container-x">
          <div className="grid gap-6 md:grid-cols-12">
            <SplitHeading text="What can you afford? Find out in 30 seconds." className="text-[clamp(2.2rem,5vw,4rem)] font-bold md:col-span-8" />
            <Reveal delay={0.2} className="self-end md:col-span-4">
              <p className="text-lg text-ink-soft">Move the sliders. No sign-up, no credit check. When you&apos;re ready, we&apos;ll confirm the number with a lender.</p>
            </Reveal>
          </div>
          <Reveal className="mt-12">
            <Affordability />
          </Reveal>
        </div>
      </section>

      <Testimonials />

      {/* Team teaser */}
      <section className="py-24 md:py-32" aria-labelledby="team">
        <div className="container-x grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SplitHeading text="Neighbors first, agents second" className="text-[clamp(2.2rem,5vw,4rem)] font-bold" />
            <p className="mt-5 text-lg text-ink-soft">
              Our six-person team lives in the neighborhoods we sell. Between us: a former credit counselor, a youth soccer coach, two moms, and a founder who bought her first home with a down payment grant.
            </p>
            <Link href="/about" className="btn btn-dark mt-8">
              Meet the team
            </Link>
          </div>
          <div className="grid grid-cols-3 gap-4 lg:col-span-7">
            {team.slice(0, 6).map((m, i) => (
              <Reveal key={m.name} delay={i * 0.07} className={i % 3 === 1 ? "translate-y-10" : ""}>
                <figure>
                  <div className="arch-sm relative aspect-[3/4] overflow-hidden bg-mist">
                    <Image src={u(m.image, 500, 670)} alt={`Portrait of ${m.name}`} fill sizes="(min-width: 1024px) 18vw, 30vw" className="object-cover transition-transform duration-700 hover:scale-105" />
                  </div>
                  <figcaption className="mt-3">
                    <span className="block text-sm font-semibold md:text-base">{m.name}</span>
                    <span className="block text-xs text-ink-muted md:text-sm">{m.role}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Lead magnet */}
      <section className="pb-24 md:pb-32" aria-labelledby="playbook">
        <div className="container-x">
          <div className="grid overflow-hidden rounded-[2.25rem] bg-sage-soft lg:grid-cols-2">
            <div className="p-8 md:p-14">
              <h2 id="playbook" className="text-[clamp(2rem,4vw,3.2rem)] font-bold">The first-time buyer playbook</h2>
              <p className="mt-4 max-w-md text-lg text-ink-soft">
                Twelve plain-English pages: how much to save, which loans to ask about, how down payment assistance works, and how to make an offer that wins without overpaying.
              </p>
              <LeadForm
                className="mt-8 max-w-md"
                formType="playbook"
                fields={playbookFields}
                submitLabel="Email me the free playbook"
                successTitle="It's on its way"
                successBody="Check your inbox in a couple of minutes. While you wait, try the affordability calculator."
                note="One email with the playbook, then our monthly listings letter. Unsubscribe anytime."
              />
            </div>
            <div className="relative min-h-[22rem]">
              <Parallax strength={50} className="absolute inset-0">
                <Image src={u(photos.familyBoardGames, 1200, 1100)} alt="A family playing a board game together at home" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              </Parallax>
            </div>
          </div>
        </div>
      </section>

      <ConsultationCTA image={photos.welcomeHome} alt="A parent and two children walking toward their new home with welcome balloons" />
    </>
  );
}
