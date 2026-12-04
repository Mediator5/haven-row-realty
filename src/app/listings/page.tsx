import type { Metadata } from "next";
import { Suspense } from "react";
import { ListingsExplorer } from "@/components/listings/ListingsExplorer";
import { ListingCard } from "@/components/listings/ListingCard";
import { AlertsBand } from "@/components/forms/AlertsBand";
import { ConsultationCTA } from "@/components/ui/Sections";
import { SplitHeading, Reveal } from "@/components/motion/Reveal";
import { listings } from "@/lib/data";
import { photos } from "@/lib/images";

export const metadata: Metadata = {
  title: "Homes for sale",
  description: "Starter homes, townhomes and family homes for sale, each with an estimated monthly payment. Filter by neighborhood, price and bedrooms.",
};

function ListingsFallback() {
  return (
    <div className="mt-24 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {listings.map((l) => (
        <ListingCard key={l.slug} listing={l} />
      ))}
    </div>
  );
}

export default function ListingsPage() {
  return (
    <>
      <section className="pb-24 pt-32 md:pt-40">
        <div className="container-x">
          <div className="grid gap-6 md:grid-cols-12 md:items-end">
            <SplitHeading as="h1" immediate text="Homes for sale" className="text-[clamp(2.8rem,7vw,5.6rem)] font-bold md:col-span-7" />
            <Reveal delay={0.25} className="md:col-span-5">
              <p className="text-lg text-ink-soft">
                Every home here has been toured by our team. Monthly estimates assume 3.5% down and include taxes, insurance and HOA, so you can compare real costs.
              </p>
            </Reveal>
          </div>
          <div className="mt-12">
            <Suspense fallback={<ListingsFallback />}>
              <ListingsExplorer />
            </Suspense>
          </div>
          <div className="mt-24">
            <AlertsBand />
          </div>
        </div>
      </section>
      <ConsultationCTA
        image={photos.showingGroup}
        alt="A Haven Row agent showing a home to a family"
        title="Want a second set of eyes?"
        body="Tell us which homes caught your eye. We'll check the price history, the school zone and the inspection risks before you book a tour."
      />
    </>
  );
}
