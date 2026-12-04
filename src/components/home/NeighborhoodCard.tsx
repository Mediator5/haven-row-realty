import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { currency, type Neighborhood } from "@/lib/data";
import { u } from "@/lib/images";

export function NeighborhoodCard({ n, className }: { n: Neighborhood; className?: string }) {
  return (
    <Link href={`/neighborhoods/${n.slug}`} className={clsx("group block", className)}>
      <div className="arch-sm relative aspect-[3/4] overflow-hidden bg-mist">
        <Image
          src={u(n.image, 800, 1070)}
          alt={`A street in ${n.name}`}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6 text-paper">
          <p className="text-sm font-medium text-paper/80">Median {currency(n.medianPrice)}</p>
          <h3 className="mt-1 text-3xl font-bold">{n.name}</h3>
          <p className="mt-2 max-w-xs text-paper/85">{n.vibe}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {n.bestFor.slice(0, 2).map((b) => (
              <span key={b} className="rounded-full bg-paper/15 px-3 py-1 text-xs font-semibold backdrop-blur">
                {b}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
