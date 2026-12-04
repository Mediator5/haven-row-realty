import type { Metadata } from "next";
import Image from "next/image";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { LeadForm } from "@/components/forms/LeadForm";
import { consultationFields, contactFields } from "@/components/forms/fields";
import { Reveal, SplitHeading } from "@/components/motion/Reveal";
import { site } from "@/lib/data";
import { photos, u } from "@/lib/images";

export const metadata: Metadata = {
  title: "Book a free buyer call",
  description: "Book a free 30-minute call with a Haven Row buyer specialist, or send us a question. We reply within one business day.",
};

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-20 pt-32 md:pt-40">
        <div aria-hidden className="pointer-events-none absolute -right-40 top-0 h-[40rem] w-[40rem] rounded-full bg-mist" />
        <div className="container-x relative grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SplitHeading as="h1" immediate text="Let's talk about your next home" className="text-[clamp(2.7rem,6vw,4.8rem)] font-bold" />
            <Reveal delay={0.3}>
              <p className="mt-6 text-lg text-ink-soft">
                A free 30-minute call with a buyer specialist. We&apos;ll cover budget, loans, assistance programs and neighborhoods, and you&apos;ll leave with a plan.
              </p>
              <ul className="mt-10 space-y-5">
                <li className="flex gap-4">
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-marigold-deep" aria-hidden />
                  <div>
                    <a href={site.phoneHref} className="font-display text-2xl font-bold hover:underline">{site.phone}</a>
                    <p className="text-sm text-ink-muted">Call or text</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Mail className="mt-1 h-5 w-5 shrink-0 text-marigold-deep" aria-hidden />
                  <a href={`mailto:${site.email}`} className="font-semibold hover:underline">{site.email}</a>
                </li>
                <li className="flex gap-4">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-marigold-deep" aria-hidden />
                  <span>{site.address}<br />{site.cityLine}</span>
                </li>
                <li className="flex gap-4">
                  <Clock className="mt-1 h-5 w-5 shrink-0 text-marigold-deep" aria-hidden />
                  <span>{site.hours}</span>
                </li>
              </ul>
              <div className="mt-10 flex items-center gap-4 rounded-[1.5rem] bg-sage-soft p-4">
                <div className="flex -space-x-3">
                  {[photos.agentMarcus, photos.agentEmily, photos.agentKeisha].map((p) => (
                    <Image key={p} src={u(p, 120, 120)} alt="" width={48} height={48} className="h-12 w-12 rounded-full object-cover ring-2 ring-sage-soft" />
                  ))}
                </div>
                <p className="text-sm font-medium">Marcus, Emily or Keisha will reply within one business day.</p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.2} className="lg:col-span-7">
            <div id="book" className="scroll-mt-28 rounded-[2rem] bg-white p-6 shadow-[0_40px_90px_-40px_rgb(16_42_60/0.5)] ring-1 ring-line md:p-10">
              <h2 className="text-3xl font-bold">Book your free buyer call</h2>
              <p className="mb-6 mt-2 text-ink-soft">No cost, no obligation, no credit check.</p>
              <LeadForm
                formType="consultation"
                fields={consultationFields}
                submitLabel="Book my free call"
                successTitle="Your call request is in"
                successBody="A buyer specialist will reach out within one business day to set a time. Check your inbox for a confirmation."
                note="By sending this form you agree to be contacted about your home search. We never sell your information."
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-mist py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-[clamp(2rem,4vw,3rem)] font-bold">Just have a question?</h2>
            <p className="mt-4 text-lg text-ink-soft">Selling, renting out your current place, or something we haven&apos;t thought of. Send it here and the right person will answer.</p>
            <div className="relative mt-10 hidden aspect-[4/3] overflow-hidden rounded-[1.75rem] lg:block">
              <Image src={u(photos.woodenFamily, 1000, 750)} alt="Wooden family figures and a model house with keys" fill sizes="40vw" className="object-cover" />
            </div>
          </div>
          <div className="rounded-[2rem] bg-white p-6 md:p-10 lg:col-span-7">
            <LeadForm
              formType="contact"
              fields={contactFields}
              submitLabel="Send message"
              successTitle="Message sent"
              successBody="Thanks for writing. We'll reply within one business day."
            />
          </div>
        </div>
      </section>
    </>
  );
}
