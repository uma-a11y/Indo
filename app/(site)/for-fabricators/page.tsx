import type { Metadata } from "next";

import { Button } from "../../../components/ui/Button";
import { Container } from "../../../components/ui/Container";
import { SectionHeading } from "../../../components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "For Fabricators",
  description:
    "Wholesale distribution for fabricators, contractors, builders, architects and designers. Trade only — Indo American Stone does not sell direct to the public.",
};

const AUDIENCE = ["Fabricators", "Contractors", "Builders", "Architects", "Designers", "Commercial Partners"];

const STEPS = [
  {
    title: "Request a Trade Account",
    description:
      "Reach out with your business details through our contact page or by phone. Tell us about your business and what you're looking for.",
  },
  {
    title: "Get Verified",
    description:
      "We confirm your trade credentials so we can give you accurate wholesale pricing and inventory information.",
  },
  {
    title: "Order & Coordinate Delivery",
    description:
      "Once approved, work directly with our team on availability, slab selection and delivery across the Northeast.",
  },
];

export default function ForFabricatorsPage() {
  return (
    <div>
      <section className="bg-charcoal-950 py-20">
        <Container>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brass-400">
            For the Trade
          </p>
          <h1 className="mt-4 max-w-2xl font-serif text-4xl text-stone-50 sm:text-5xl">
            Wholesale Distribution, Built Around Fabricators
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-stone-300">
            Indo American Stone supplies premium engineered quartz and natural
            stone to qualified trade professionals not to homeowners or the
            general public. If you&apos;re a fabricator, contractor, builder,
            architect or designer, we&apos;re here to be a dependable partner.
          </p>
          <div className="mt-8">
            <Button href="/contact" variant="brass">
              Request a Trade Account
            </Button>
          </div>
        </Container>
      </section>

      <section className="bg-white py-20">
        <Container>
          <SectionHeading eyebrow="Who We Serve" title="Built for Trade Professionals" />
          <div className="mt-8 flex flex-wrap gap-3">
            {AUDIENCE.map((item) => (
              <span
                key={item}
                className="rounded-full border border-charcoal-800/15 px-5 py-2 text-sm font-medium text-charcoal-800"
              >
                {item}
              </span>
            ))}
          </div>
          <p className="mt-8 max-w-2xl text-sm leading-relaxed text-charcoal-700">
            We do not sell directly to homeowners or the general public. If
            you&apos;re a homeowner interested in our materials, we recommend
            working with a local fabricator or dealer who can assist with
            product selection and installation.
          </p>
        </Container>
      </section>

      <section className="bg-stone-50 py-20">
        <Container>
          <SectionHeading eyebrow="How It Works" title="Opening a Trade Account" />
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {STEPS.map((step, i) => (
              <div key={step.title}>
                <span className="font-serif text-3xl text-brass-500">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-serif text-xl text-charcoal-950">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-700">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-charcoal-950 py-20">
        <Container className="grid gap-8 sm:grid-cols-2">
          <div>
            <SectionHeading tone="light" eyebrow="Reach Us" title="Business Hours" />
            <dl className="mt-6 space-y-3 text-sm text-stone-300">
              <div className="flex justify-between border-b border-stone-100/10 pb-2">
                <dt>Monday – Friday</dt>
                <dd>10:00 AM – 2:00 PM (by appointment)</dd>
              </div>
              <div className="flex justify-between border-b border-stone-100/10 pb-2">
                <dt>Saturday</dt>
                <dd>Closed</dd>
              </div>
              <div className="flex justify-between pb-2">
                <dt>Sunday</dt>
                <dd>Closed</dd>
              </div>
            </dl>
          </div>
          <div className="flex flex-col justify-center gap-4">
            <p className="text-sm text-stone-300">
              Ready to get started, or have a question about inventory?
            </p>
            <div className="flex flex-wrap gap-4">
              <Button href="/contact" variant="brass">
                Request Trade Account
              </Button>
              <Button href="tel:+12019559181" variant="outline-light">
                Call +1 (201) 955-9181
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
