import type { Metadata } from "next";
import Link from "next/link";
import { NeighborhoodCard } from "@/components/home/NeighborhoodCard";
import { PageHero, ConsultationCTA } from "@/components/ui/Sections";
import { Reveal } from "@/components/motion/Reveal";
import { currency, neighborhoods } from "@/lib/data";
import { photos } from "@/lib/images";

export const metadata: Metadata = {
  title: "Neighborhood guides",
  description: "Schools, commutes, parks and home prices for six family-friendly neighborhoods, written by agents who live there.",
};

export default function NeighborhoodsPage() {
  return (
    <>
      <PageHero
        title="Pick the neighborhood, then the house"
        intro="A great house on the wrong street is still the wrong house. These guides cover schools, commutes, parks and prices, written by the agents who live there."
        image={photos.sunlitPark}
        alt="A sunlit neighborhood park with a winding path"
      />

      <section className="pb-24">
        <div className="container-x">
          <Reveal>
            <div className="overflow-x-auto rounded-[1.75rem] ring-1 ring-line" data-lenis-prevent>
              <table className="w-full min-w-[44rem] text-left">
                <caption className="sr-only">Neighborhoods compared</caption>
                <thead className="bg-ink text-paper">
                  <tr>
                    <th scope="col" className="px-5 py-4 font-semibold">Neighborhood</th>
                    <th scope="col" className="px-5 py-4 font-semibold">Median price</th>
                    <th scope="col" className="px-5 py-4 font-semibold">Commute</th>
                    <th scope="col" className="px-5 py-4 font-semibold">Schools</th>
                    <th scope="col" className="px-5 py-4 font-semibold">Best for</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line bg-white">
                  {neighborhoods.map((n) => (
                    <tr key={n.slug} className="transition-colors hover:bg-mist/60">
                      <th scope="row" className="px-5 py-4 font-semibold">
                        <Link href={`/neighborhoods/${n.slug}`} className="underline-offset-4 hover:underline">{n.name}</Link>
                      </th>
                      <td className="px-5 py-4">{currency(n.medianPrice)}</td>
                      <td className="px-5 py-4 text-ink-soft">{n.commute}</td>
                      <td className="px-5 py-4 text-ink-soft">{n.schools}</td>
                      <td className="px-5 py-4 text-ink-soft">{n.bestFor[0]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          <div className="mt-20 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {neighborhoods.map((n, i) => (
              <Reveal key={n.slug} delay={(i % 3) * 0.1} className={i % 3 === 1 ? "lg:translate-y-16" : ""}>
                <NeighborhoodCard n={n} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ConsultationCTA
        image={photos.familyDining}
        alt="A family sharing a meal at the dining table"
        title="Not sure which area fits?"
        body="Tell us about your commute, your kids' ages and your budget. We'll suggest two or three neighborhoods and the streets within them worth a look."
      />
    </>
  );
}
