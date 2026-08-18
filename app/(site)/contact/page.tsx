import type { Metadata } from "next";

import { ContactForm } from "../../../components/contact/ContactForm";
import { Container } from "../../../components/ui/Container";
import { SectionHeading } from "../../../components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Request a trade account or get in touch with Indo American Stone — 4-24 Sellers Street, Kearny, NJ 07032.",
};

const MAP_QUERY = encodeURIComponent("4-24 Sellers Street, Kearny, NJ 07032");

export default function ContactPage() {
  return (
    <div>
      <section className="bg-charcoal-950 py-20">
        <Container>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brass-400">
            Contact
          </p>
          <h1 className="mt-4 max-w-2xl font-serif text-4xl text-stone-50 sm:text-5xl">
            Let&apos;s Work Together
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-stone-300">
            Wholesale to the trade only. Request a trade account, ask about
            availability, or say hello — we typically reply within one
            business day.
          </p>
        </Container>
      </section>

      <section className="bg-stone-50 py-20">
        <Container className="grid gap-16 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <SectionHeading eyebrow="Reach Us" title="Contact Information" />

            <dl className="mt-8 space-y-6 text-sm text-charcoal-800">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-charcoal-500">
                  Address
                </dt>
                <dd className="mt-1">
                  4-24 Sellers Street
                  <br />
                  Kearny, NJ 07032
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-charcoal-500">
                  Phone
                </dt>
                <dd className="mt-1">
                  <a href="tel:+12019559181" className="hover:text-brass-600">
                    +1 (201) 955-9181
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-charcoal-500">
                  Fax
                </dt>
                <dd className="mt-1">+1 (201) 955-9185</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-charcoal-500">
                  Email
                </dt>
                <dd className="mt-1">
                  <a href="mailto:sales@indoamericanstone.com" className="hover:text-brass-600">
                    sales@indoamericanstone.com
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-charcoal-500">
                  Business Hours
                </dt>
                <dd className="mt-1 space-y-1">
                  <p>Monday – Friday: 10:00 AM – 2:00 PM (by appointment only)</p>
                  <p>Saturday &amp; Sunday: Closed</p>
                </dd>
              </div>
            </dl>

            <p className="mt-8 rounded-lg border border-brass-500/30 bg-brass-400/10 p-4 text-xs leading-relaxed text-charcoal-700">
              We supply the trade only and do not sell directly to homeowners
              or the general public. If you&apos;re a homeowner, please work
              with a local fabricator or dealer.
            </p>

            <div className="mt-8 aspect-video w-full overflow-hidden rounded-lg border border-charcoal-800/10">
              <iframe
                title="Indo American Stone location"
                src={`https://www.google.com/maps?q=${MAP_QUERY}&output=embed`}
                className="h-full w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="rounded-lg border border-charcoal-800/10 bg-white p-8">
            <SectionHeading eyebrow="Trade Account" title="Request Access" />
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
