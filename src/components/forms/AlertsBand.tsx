import { BellRing } from "lucide-react";
import { LeadForm } from "./LeadForm";
import { neighborhoods } from "@/lib/data";

export function AlertsBand({ neighborhood }: { neighborhood?: string }) {
  return (
    <div className="grid gap-8 rounded-[2rem] bg-blush p-7 md:p-12 lg:grid-cols-12 lg:items-center">
      <div className="lg:col-span-5">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-ink text-marigold">
          <BellRing className="h-6 w-6" aria-hidden />
        </span>
        <h2 className="mt-5 text-[clamp(1.9rem,3.6vw,2.8rem)] font-bold">Hear about new homes first</h2>
        <p className="mt-3 max-w-md text-ink-soft">
          Good starter homes can go in a weekend. Get an email the day a match comes on the market, often before the big listing sites.
        </p>
      </div>
      <LeadForm
        className="lg:col-span-7"
        formType="alerts"
        fields={[
          {
            name: "neighborhood",
            label: "Neighborhood",
            type: "select",
            options: ["Any neighborhood", ...neighborhoods.map((n) => n.name)],
            defaultValue: neighborhood ?? "Any neighborhood",
            half: true,
          },
          {
            name: "maxPrice",
            label: "Up to",
            type: "select",
            options: ["$300k", "$350k", "$400k", "$450k", "$500k", "$600k", "No limit"],
            half: true,
          },
          { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
        ]}
        submitLabel="Turn on listing alerts"
        successTitle="Alerts are on"
        successBody="We'll email you as soon as a matching home is listed."
      />
    </div>
  );
}
