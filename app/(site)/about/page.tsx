import type { Metadata } from "next";

import { StatsBand } from "../../../components/home/StatsBand";
import { Button } from "../../../components/ui/Button";
import { Container } from "../../../components/ui/Container";
import { SectionHeading } from "../../../components/ui/SectionHeading";
import { StonePlaceholder } from "../../../components/ui/StonePlaceholder";

export const metadata: Metadata = {
  title: "About",
  description:
    "Indo American Stone — building excellence since 2005. A premium engineered quartz distributor operating from an 88,000 sq. ft. warehouse in Kearny, NJ.",
};

const WHY_CHOOSE_US = [
  "Premium engineered quartz collections",
  "Trusted quality and consistency",
  "Carefully selected global manufacturing partners",
  "Reliable inventory and fast delivery",
  "Dedicated customer support",
  "Serving the industry since 2005",
  "88,000 sq. ft. warehouse in Kearny, New Jersey",
];

export default function AboutPage() {
  return (
    <div>
      <section className="bg-charcoal-950 py-20">
        <Container>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brass-400">
            About Us
          </p>
          <h1 className="mt-4 max-w-2xl font-serif text-4xl text-stone-50 sm:text-5xl">
            Building Excellence Since 2005
          </h1>
        </Container>
      </section>

      <section className="bg-white py-20">
        <Container className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg lg:sticky lg:top-28">
            <StonePlaceholder seed="about-warehouse" className="absolute inset-0 h-full w-full" />
          </div>
          <div className="space-y-5 text-sm leading-relaxed text-charcoal-700">
            <p>
              Founded in 2005, Indo American Stone has grown from a single row
              of locally sourced granite into one of the Northeast&apos;s
              leading stone distributors. Today, our state-of-the-art
              88,000-square-foot warehouse in Kearny, New Jersey, features an
              extensive collection of premium surfaces designed to meet the
              needs of residential and commercial projects.
            </p>
            <p>
              As our company has evolved, so has our vision. Today, we
              proudly focus on premium engineered quartz surfaces, offering
              carefully selected collections that combine exceptional
              durability, timeless design, and consistent quality. Our
              signature quartz brand, IQ Quartz, reflects our commitment to
              innovation and excellence.
            </p>
            <p>
              Our success is built on strong relationships, exceptional
              customer service, and a dedicated team that believes in our
              philosophy: &ldquo;Work is Play.&rdquo; This culture drives us
              to deliver outstanding service while creating an enjoyable and
              collaborative workplace.
            </p>
            <p>
              With reliable delivery services reaching customers across the
              Northeast and beyond, we continue to earn the trust of
              fabricators, builders, designers, contractors, and other
              industry professionals through quality products, dependable
              inventory, and responsive support.
            </p>
            <p className="font-medium text-charcoal-900">
              At Indo American Stone, we&apos;re not just supplying quartz
              surfaces — we&apos;re building a trusted brand recognized for
              quality, reliability, and long-term partnerships.
            </p>
          </div>
        </Container>
      </section>

      <StatsBand />

      <section className="bg-stone-50 py-20">
        <Container className="grid gap-8 sm:grid-cols-2">
          <div className="rounded-lg border border-charcoal-800/10 bg-white p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass-600">
              Our Mission
            </p>
            <p className="mt-4 font-serif text-xl leading-relaxed text-charcoal-950">
              To provide premium engineered quartz surfaces that inspire
              exceptional spaces while delivering unmatched quality,
              dependable service, and lasting value to our customers.
            </p>
          </div>
          <div className="rounded-lg border border-charcoal-800/10 bg-white p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass-600">
              Our Vision
            </p>
            <p className="mt-4 font-serif text-xl leading-relaxed text-charcoal-950">
              To become one of the most trusted engineered quartz brands in
              North America by combining innovative products, superior
              service, and strong industry partnerships.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-white py-20">
        <Container>
          <SectionHeading eyebrow="Why Choose Us" title="Why Choose Indo American Stone" />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_US.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-lg border border-charcoal-800/10 bg-stone-50 p-5 text-sm text-charcoal-800"
              >
                <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brass-500" />
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-charcoal-950 py-20">
        <Container className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-serif text-2xl text-stone-50 sm:text-3xl">
              Ready to work with us?
            </h2>
            <p className="mt-2 max-w-lg text-sm text-stone-300">
              Open a trade account or reach out with questions about our IQ
              Quartz collections and inventory.
            </p>
          </div>
          <Button href="/contact" variant="brass">
            Contact Us
          </Button>
        </Container>
      </section>
    </div>
  );
}
