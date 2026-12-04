import Link from "next/link";
import { Logo, SocialIcon } from "@/components/ui/Logo";
import { LeadForm } from "@/components/forms/LeadForm";
import { neighborhoods, site } from "@/lib/data";
import { Year } from "./Year";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <div className="container-x grid gap-14 pb-10 pt-20 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Logo light />
          <p className="mt-6 max-w-sm text-paper/70">
            A neighborhood brokerage helping first-time buyers and growing families find homes they can afford and stay in.
          </p>
          <div className="mt-8 max-w-md rounded-3xl bg-paper/[0.06] p-6 ring-1 ring-paper/10">
            <h2 className="font-display text-xl font-semibold">New listings, once a month</h2>
            <p className="mt-1 text-sm text-paper/65">Homes under $500k, open houses and first-time buyer tips. No spam.</p>
            <LeadForm
              className="mt-4"
              formType="newsletter"
              tone="dark"
              compact
              fields={[{ name: "email", label: "Email", type: "email", required: true, autoComplete: "email", placeholder: "you@example.com" }]}
              submitLabel="Subscribe"
              successTitle="You're subscribed"
              successBody="Look for your first email at the start of next month."
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
          <div>
            <h3 className="font-display text-base font-semibold text-marigold">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-paper/75">
              <li><Link className="hover:text-paper" href="/listings">Homes for sale</Link></li>
              <li><Link className="hover:text-paper" href="/neighborhoods">Neighborhood guides</Link></li>
              <li><Link className="hover:text-paper" href="/affordability">Affordability calculator</Link></li>
              <li><Link className="hover:text-paper" href="/sell">What&apos;s my home worth?</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-display text-base font-semibold text-marigold">Neighborhoods</h3>
            <ul className="mt-4 space-y-2.5 text-paper/75">
              {neighborhoods.map((n) => (
                <li key={n.slug}>
                  <Link className="hover:text-paper" href={`/neighborhoods/${n.slug}`}>
                    {n.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <h3 className="font-display text-base font-semibold text-marigold">Visit or call</h3>
            <address className="mt-4 space-y-2.5 not-italic text-paper/75">
              <p>
                {site.address}
                <br />
                {site.cityLine}
              </p>
              <p>
                <a className="hover:text-paper" href={site.phoneHref}>{site.phone}</a>
                <br />
                <a className="hover:text-paper" href={`mailto:${site.email}`}>{site.email}</a>
              </p>
              <p className="text-sm text-paper/55">{site.hours}</p>
            </address>
            <div className="mt-5 flex gap-3">
              {(["instagram", "facebook", "youtube", "linkedin"] as const).map((s) => (
                <a
                  key={s}
                  href="#"
                  aria-label={`Haven Row Realty on ${s}`}
                  className="grid h-10 w-10 place-items-center rounded-full bg-paper/10 transition-colors hover:bg-marigold hover:text-ink"
                >
                  <SocialIcon name={s} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div aria-hidden className="pointer-events-none select-none overflow-hidden">
        <p className="container-x -mb-[0.22em] whitespace-nowrap font-display text-[clamp(4rem,15vw,14rem)] font-bold leading-none tracking-[-0.05em] text-paper/[0.06]">
          Haven Row
        </p>
      </div>

      <div className="border-t border-paper/10">
        <div className="container-x flex flex-col gap-3 py-6 text-sm text-paper/55 md:flex-row md:items-center md:justify-between">
          <p>
            © <Year /> Haven Row Realty, LLC. Licensed real estate brokerage. Equal Housing Opportunity.
          </p>
          <div className="flex gap-5">
            <Link className="hover:text-paper" href="/privacy">Privacy</Link>
            <Link className="hover:text-paper" href="/contact">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
