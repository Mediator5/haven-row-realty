import Image from "next/image";
import Link from "next/link";
import { Bed, Bath, Ruler } from "lucide-react";
import clsx from "clsx";
import { currency, getNeighborhood, monthlyPayment, type Listing } from "@/lib/data";
import { u } from "@/lib/images";

export const DEFAULT_RATE = 6.375;

/** Estimated all-in monthly cost with 3.5% down: principal & interest + taxes/insurance (~1.25%/yr) + HOA. */
export function estMonthly(l: Listing) {
  const loan = l.price * 0.965;
  return monthlyPayment(loan, DEFAULT_RATE) + (l.price * 0.0125) / 12 + l.hoa;
}

export function ListingCard({ listing, className, sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" }: { listing: Listing; className?: string; sizes?: string }) {
  const hood = getNeighborhood(listing.neighborhood);
  return (
    <Link
      href={`/listings/${listing.slug}`}
      className={clsx("group block rounded-[1.75rem] bg-white p-2.5 ring-1 ring-line transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgb(16_42_60/0.45)]", className)}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-[1.35rem] bg-mist">
        <Image
          src={u(listing.images[0], 1000, 750)}
          alt={`Front of ${listing.address}`}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
        />
        {listing.tag && (
          <span className="absolute left-3 top-3 rounded-full bg-paper/95 px-3 py-1 text-xs font-bold text-ink shadow-sm">{listing.tag}</span>
        )}
        <span className="absolute bottom-3 right-3 rounded-full bg-ink/85 px-3 py-1 text-xs font-semibold text-paper backdrop-blur">
          est. {currency(Math.round(estMonthly(listing) / 10) * 10)}/mo
        </span>
      </div>
      <div className="px-3 pb-3 pt-4">
        <div className="flex items-baseline justify-between gap-3">
          <p className="font-display text-[1.65rem] font-bold tracking-tight text-ink">{currency(listing.price)}</p>
          <p className="text-sm font-medium text-ink-muted">{listing.type}</p>
        </div>
        <h3 className="mt-0.5 font-sans text-base font-semibold tracking-normal text-ink">{listing.address}</h3>
        <p className="text-sm text-ink-muted">{hood?.name}</p>
        <ul className="mt-4 flex gap-5 border-t border-line pt-3 text-sm font-medium text-ink-soft">
          <li className="flex items-center gap-1.5"><Bed className="h-4 w-4" aria-hidden /> {listing.beds} bd</li>
          <li className="flex items-center gap-1.5"><Bath className="h-4 w-4" aria-hidden /> {listing.baths} ba</li>
          <li className="flex items-center gap-1.5"><Ruler className="h-4 w-4" aria-hidden /> {listing.sqft.toLocaleString("en-US")} sq ft</li>
        </ul>
      </div>
    </Link>
  );
}
