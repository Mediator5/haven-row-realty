import Link from "next/link";
import { LogoMark } from "@/components/ui/Logo";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center pt-24">
      <div className="container-x text-center">
        <LogoMark className="mx-auto h-20 w-auto text-ink" />
        <h1 className="mt-8 text-[clamp(2.6rem,6vw,4.6rem)] font-bold">This door doesn&apos;t open</h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-ink-soft">
          The page may have moved, or the home may have sold. Try the listings, or head back to the start.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/listings" className="btn btn-primary">Browse homes for sale</Link>
          <Link href="/" className="btn btn-ghost">Go to the homepage</Link>
        </div>
      </div>
    </section>
  );
}
