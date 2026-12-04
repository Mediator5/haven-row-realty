import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GraduationCap, TrainFront, Footprints, Tag } from "lucide-react";
import { ListingCard } from "@/components/listings/ListingCard";
import { AlertsBand } from "@/components/forms/AlertsBand";
import { ConsultationCTA } from "@/components/ui/Sections";
import { Reveal, SplitHeading, Parallax, ClipReveal } from "@/components/motion/Reveal";
import { currency, getNeighborhood, listings, neighborhoods } from "@/lib/data";
import { photos, u } from "@/lib/images";

export function generateStaticParams() {
  return neighborhoods.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: PageProps<"/neighborhoods/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const n = getNeighborhood(slug);
  if (!n) return {};
  return {
    title: `${n.name} neighborhood guide`,
    description: `${n.vibe}. Median home price ${currency(n.medianPrice)}, ${n.commute}. Schools, parks and homes for sale in ${n.name}.`,
  };
}

export default async function NeighborhoodPage({ params }: PageProps<"/neighborhoods/[slug]">) {
  const { slug } = await params;
  const n = getNeighborhood(slug);
  if (!n) notFound();
  const homes = listings.filter((l) => l.neighborhood === n.slug);
  const others = neighborhoods.filter((x) => x.slug !== n.slug).slice(0, 3);

  const stats = [
    { icon: Tag, label: "Median home price", value: currency(n.medianPrice) },
    { icon: TrainFront, label: "Commute", value: n.commute },
    { icon: GraduationCap, label: "Schools", value: n.schools },
    { icon: Footprints, label: "Getting around", value: n.walk },
  ];

  return (
    <>
      {/* Full-bleed hero */}
      <section className="relative h-[88vh] min-h-[34rem] overflow-hidden">
        <Parallax strength={90} className="absolute inset-0">
          <Image src={u(n.image, 2200)} alt={`A street in ${n.name}`} fill preload sizes="100vw" className="object-cover" />
        </Parallax>
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-ink/10" />
        <div className="container-x relative flex h-full flex-col justify-end pb-14 text-paper md:pb-20">
          <Link href="/neighborhoods" className="mb-6 text-sm font-semibold text-paper/80 hover:text-paper">
            All neighborhood guides
          </Link>
          <SplitHeading as="h1" immediate text={n.name} className="text-[clamp(3.2rem,10vw,8rem)] font-bold" />
          <Reveal delay={0.3}>
            <p className="mt-3 max-w-xl text-xl text-paper/85">{n.vibe}</p>
          </Reveal>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-x">
          <dl className="grid gap-px overflow-hidden rounded-[1.75rem] bg-line ring-1 ring-line sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.06} className="bg-white p-6">
                <dt className="flex items-center gap-2 text-sm text-ink-muted">
                  <s.icon className="h-4 w-4" aria-hidden /> {s.label}
                </dt>
                <dd className="mt-2 font-display text-xl font-bold">{s.value}</dd>
              </Reveal>
            ))}
          </dl>

          <div className="mt-20 grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SplitHeading text={`Living in ${n.name}`} className="text-[clamp(2rem,4.4vw,3.4rem)] font-bold" />
              <Reveal>
                <p className="mt-5 text-lg leading-relaxed text-ink-soft">{n.intro}</p>
              </Reveal>
              <div className="mt-8 flex flex-wrap gap-2">
                {n.bestFor.map((b) => (
                  <span key={b} className="rounded-full bg-sage-soft px-4 py-1.5 text-sm font-semibold">
                    Great for: {b.toLowerCase()}
                  </span>
                ))}
              </div>
              <div className="mt-12 space-y-8">
                {n.highlights.map((h, i) => (
                  <Reveal key={h.title} delay={i * 0.08} className="border-l-4 border-marigold pl-5">
                    <h3 className="text-2xl font-bold">{h.title}</h3>
                    <p className="mt-2 text-ink-soft">{h.body}</p>
                  </Reveal>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 self-start lg:col-span-6">
              <ClipReveal className="col-span-2">
                <Parallax strength={40} className="arch-sm aspect-[4/3]">
                  <Image src={u(n.gallery[1], 1200, 900)} alt={`Everyday life in ${n.name}`} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
                </Parallax>
              </ClipReveal>
              <ClipReveal delay={0.1}>
                <div className="relative aspect-square overflow-hidden rounded-[1.5rem]">
                  <Image src={u(n.gallery[2], 700, 700)} alt={`A home in ${n.name}`} fill sizes="25vw" className="object-cover" />
                </div>
              </ClipReveal>
              <Reveal delay={0.2} className="rounded-[1.5rem] bg-ink p-6 text-paper">
                <h3 className="font-display text-lg font-semibold text-marigold">Local favorites</h3>
                <ul className="mt-3 space-y-2.5">
                  {n.spots.map((s) => (
                    <li key={s.name} className="leading-tight">
                      <span className="block font-semibold">{s.name}</span>
                      <span className="text-sm text-paper/60">{s.kind}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-mist py-20 md:py-28">
        <div className="container-x">
          <h2 className="text-[clamp(2rem,4.4vw,3.4rem)] font-bold">Homes for sale in {n.name}</h2>
          {homes.length > 0 ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {homes.map((l, i) => (
                <Reveal key={l.slug} delay={i * 0.08}>
                  <ListingCard listing={l} />
                </Reveal>
              ))}
            </div>
          ) : (
            <p className="mt-4 text-ink-soft">Nothing listed right now. Turn on alerts below and you&apos;ll hear first.</p>
          )}
          <div className="mt-16">
            <AlertsBand neighborhood={n.name} />
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-x">
          <h2 className="text-3xl font-bold">Compare with nearby neighborhoods</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {others.map((o) => (
              <Link key={o.slug} href={`/neighborhoods/${o.slug}`} className="group flex items-center gap-4 rounded-[1.5rem] bg-white p-3 ring-1 ring-line transition-shadow hover:shadow-lg">
                <span className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl">
                  <Image src={u(o.image, 200, 200)} alt="" fill sizes="80px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                </span>
                <span>
                  <span className="block font-display text-xl font-bold">{o.name}</span>
                  <span className="text-sm text-ink-muted">Median {currency(o.medianPrice)}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ConsultationCTA
        image={photos.coupleBoxes}
        alt="A couple carrying moving boxes into their new home"
        title={`Thinking about ${n.name}?`}
        body={`Our ${n.name} specialist can walk you through the streets, schools and prices, and show you homes before they hit the big sites.`}
      />
    </>
  );
}
