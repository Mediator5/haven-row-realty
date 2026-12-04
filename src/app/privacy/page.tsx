import type { Metadata } from "next";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How Haven Row Realty collects, uses and protects the information you share with us.",
};

export default function PrivacyPage() {
  return (
    <section className="pb-24 pt-32 md:pt-40">
      <div className="container-x max-w-3xl">
        <h1 className="text-[clamp(2.6rem,6vw,4.4rem)] font-bold">Privacy policy</h1>
        <p className="mt-3 text-ink-muted">Last updated November 2026</p>
        <div className="prose-haven mt-10 space-y-8 text-lg text-ink-soft">
          <div>
            <h2 className="mb-3 text-2xl font-bold text-ink">What we collect</h2>
            <p>When you fill in a form on this site we collect the details you enter, such as your name, email address, phone number, the home or neighborhood you asked about and any message you write. We also record the page you sent the form from and basic technical information such as your IP address, to prevent spam.</p>
          </div>
          <div>
            <h2 className="mb-3 text-2xl font-bold text-ink">How we use it</h2>
            <p>We use your information to reply to you, arrange tours and consultations, send the resources you asked for and, if you subscribed, our monthly email. With your permission we may introduce you to a mortgage lender or other service provider you ask about.</p>
            <p>We do not sell your personal information.</p>
          </div>
          <div>
            <h2 className="mb-3 text-2xl font-bold text-ink">Email and unsubscribing</h2>
            <p>Every marketing email includes an unsubscribe link. You can also email {site.email} and we will remove you within two business days.</p>
          </div>
          <div>
            <h2 className="mb-3 text-2xl font-bold text-ink">Your choices</h2>
            <p>You can ask us to show you, correct or delete the information we hold about you at any time by emailing {site.email} or calling {site.phone}.</p>
          </div>
          <div>
            <h2 className="mb-3 text-2xl font-bold text-ink">Fair housing</h2>
            <p>Haven Row Realty is committed to the letter and spirit of the Fair Housing Act. We do not discriminate on the basis of race, color, religion, sex, disability, familial status or national origin, or any other class protected by state or local law.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
