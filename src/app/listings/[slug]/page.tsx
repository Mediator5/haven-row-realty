import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Bed, Bath, Ruler, Calendar, Trees, Home as HomeIcon, Check, MapPin, Phone } from "lucide-react";
import { Gallery } from "@/components/listings/Gallery";
import { PaymentEstimator } from "@/components/listings/PaymentEstimator";
import { ListingCard } from "@/components/listings/ListingCard";
import { LeadForm } from "@/components/forms/LeadForm";
import { tourFields } from "@/components/forms/fields";
import { Reveal } from "@/components/motion/Reveal";
import { currency, getListing, getNeighborhood, listings, team } from "@/lib/data";
import { u } from "@/lib/images";

const agentFor: Record<string, string> = {
  "maple-hollow": "Marcus Reed",
  "cedar-row": "Keisha Morgan",
  "brookside-commons": "Emily Carter",
  "linden-park": "Jake Sullivan",
  "ashford-heights": "Danielle Brooks",
  riverbend: "Marcus Reed",
};

export function generateStaticParams() {
  return listings.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: PageProps<"/listings/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const l = getListing(slug);
  if (!l) return {};
  return {
    title: `${l.address} — ${currency(l.price)}`,
    description: `${l.beds} bed, ${l.baths} bath ${l.type.toLowerCase()} in ${getNeighborhood(l.neighborhood)?.name}. ${l.summary}`,
    openGraph: { images: [{ url: u(l.images[0], 1200, 630), width: 1200, height: 630 }] },
  };
}

export default async function ListingPage({ params }: PageProps<"/listings/[slug]">) {
  const { slug } = await params;
  const l = getListing(slug);
  if (!l) notFound();
  const hood = getNeighborhood(l.neighborhood)!;
  const agent = team.find((t) => t.name === agentFor[l.neighborhood]) ?? team[0];
  const similar = listings.filter((x) => x.slug !== l.slug && (x.neighborhood === l.neighborhood || Math.abs(x.price - l.price) < 60000)).slice(0, 3);

  const facts = [
    { icon: Bed, label: "Bedrooms", value: l.beds },
    { icon: Bath, label: "Bathrooms", value: l.baths },
    { icon: Ruler, label: "Square feet", value: l.sqft.toLocaleString("en-US") },
    { icon: Calendar, label: "Year built", value: l.yearBuilt },
    { icon: Trees, label: "Lot", value: l.lot },
    { icon: HomeIcon, label: "HOA", value: l.hoa ? `${currency(l.hoa)}/mo` : "None" },
  ];

  return (
    <>
      <section className="pt-28 md:pt-32">
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="mb-5 text-sm text-ink-muted">
            <Link href="/listings" className="hover:text-ink">Homes for sale</Link>
            <span className="mx-2">/</span>
            <Link href={`/neighborhoods/${hood.slug}`} className="hover:text-ink">{hood.name}</Link>
            <span className="mx-2">/</span>
            <span className="text-ink">{l.address}</span>
          </nav>
          <Gallery images={l.images} address={l.address} />
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              {l.tag && <span className="inline-block rounded-full bg-marigold px-3 py-1 text-sm font-bold">{l.tag}</span>}
              <h1 className="mt-4 text-[clamp(2.4rem,5vw,4rem)] font-bold">{l.address}</h1>
              <p className="mt-2 flex items-center gap-2 text-lg text-ink-soft">
                <MapPin className="h-5 w-5" aria-hidden />
                <Link href={`/neighborhoods/${hood.slug}`} className="underline-offset-4 hover:underline">{hood.name}</Link>, {l.type}
              </p>
              <p className="mt-6 font-display text-5xl font-bold text-ink">{currency(l.price)}</p>
            </Reveal>

            <Reveal delay={0.1}>
              <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-[1.5rem] bg-line ring-1 ring-line sm:grid-cols-3">
                {facts.map((f) => (
                  <div key={f.label} className="bg-white p-5">
                    <dt className="flex items-center gap-2 text-sm text-ink-muted">
                      <f.icon className="h-4 w-4" aria-hidden /> {f.label}
                    </dt>
                    <dd className="mt-1 font-display text-2xl font-bold">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal className="mt-12">
              <h2 className="text-3xl font-bold">About this home</h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">{l.description}</p>
            </Reveal>

            <div className="mt-12 grid gap-8 md:grid-cols-2">
              <Reveal>
                <h3 className="text-xl font-bold">What&apos;s inside</h3>
                <ul className="mt-4 space-y-3">
                  {l.features.map((f) => (
                    <li key={f} className="flex gap-3">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-sage" strokeWidth={3} aria-hidden /> {f}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={0.1} className="rounded-[1.5rem] bg-sage-soft p-6">
                <h3 className="text-xl font-bold">For your family</h3>
                <ul className="mt-4 space-y-3">
                  {l.familyNotes.map((f) => (
                    <li key={f} className="flex gap-3">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-sage" strokeWidth={3} aria-hidden /> {f}
                    </li>
                  ))}
                </ul>
                <Link href={`/neighborhoods/${hood.slug}`} className="mt-5 inline-block font-semibold underline underline-offset-4">
                  Read the {hood.name} guide
                </Link>
              </Reveal>
            </div>

            <Reveal className="mt-12">
              <PaymentEstimator price={l.price} hoa={l.hoa} />
            </Reveal>
          </div>

          <aside className="lg:col-span-5">
            <div className="sticky top-24 space-y-5">
              <div id="tour" className="scroll-mt-28 rounded-[1.75rem] bg-white p-6 shadow-[0_30px_80px_-40px_rgb(16_42_60/0.5)] ring-1 ring-line md:p-8">
                <h2 className="text-2xl font-bold">Tour this home</h2>
                <p className="mb-5 mt-1 text-ink-soft">Pick a day and we&apos;ll confirm within a few hours. Tours are free.</p>
                <LeadForm
                  formType="tour"
                  fields={tourFields}
                  hidden={{ listing: `${l.address} (${currency(l.price)})` }}
                  submitLabel="Request a tour"
                  successTitle="Tour requested"
                  successBody={`${agent.name.split(" ")[0]} will confirm your time for ${l.address} shortly. Check your inbox for details.`}
                />
              </div>
              <div className="flex items-center gap-4 rounded-[1.5rem] bg-mist p-4">
                <Image src={u(agent.image, 200, 200)} alt={`Portrait of ${agent.name}`} width={64} height={64} className="h-16 w-16 rounded-full object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{agent.name}</p>
                  <p className="text-sm text-ink-muted">{agent.role}</p>
                </div>
                <a href={`tel:${agent.phone.replace(/\D/g, "")}`} aria-label={`Call ${agent.name}`} className="grid h-11 w-11 place-items-center rounded-full bg-ink text-paper">
                  <Phone className="h-4 w-4" />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {similar.length > 0 && (
        <section className="bg-mist py-20">
          <div className="container-x">
            <h2 className="text-[clamp(2rem,4vw,3rem)] font-bold">You might also like</h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {similar.map((s, i) => (
                <Reveal key={s.slug} delay={i * 0.08}>
                  <ListingCard listing={s} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
