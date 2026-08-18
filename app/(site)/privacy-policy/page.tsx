import type { Metadata } from "next";

import { Container } from "../../../components/ui/Container";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Indo American Stone handles information collected through this website.",
};

const EFFECTIVE_DATE = "August 5, 2026";

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-stone-50 py-20">
      <Container className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brass-600">
          Legal
        </p>
        <h1 className="mt-4 font-serif text-4xl text-charcoal-950">Privacy Policy</h1>
        <p className="mt-2 text-sm text-charcoal-600">Effective {EFFECTIVE_DATE}</p>

        <div className="mt-8 rounded-lg border border-brass-500/30 bg-brass-400/10 p-5 text-sm leading-relaxed text-charcoal-700">
          <strong className="text-charcoal-900">Draft template notice:</strong>{" "}
          This page describes, in plain terms, how this website is actually
          built and what it does and doesn&apos;t collect. It is a starting
          point, not legal advice — have an attorney review it before relying
          on it, especially if you add analytics, advertising, e-commerce, or
          start serving visitors outside the US.
        </div>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-charcoal-700">
          <section>
            <h2 className="font-serif text-xl text-charcoal-950">1. Who We Are</h2>
            <p className="mt-3">
              Indo American Stone (&quot;we,&quot; &quot;us&quot;) operates
              this website at indoamericanstone.com to showcase our wholesale
              engineered quartz and natural stone materials to trade
              professionals. We are located at 4-24 Sellers Street, Kearny, NJ
              07032.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl text-charcoal-950">2. Information You Provide</h2>
            <p className="mt-3">
              The trade account and job application forms on this site open a
              pre-filled message in your own email application addressed to
              sales@indoamericanstone.com the information you choose to
              include (name, company, contact details, message) is sent
              directly from your device to our inbox as a normal email. We do
              not store form submissions in a database on this website, and
              this website does not process payments or collect financial
              information.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl text-charcoal-950">3. Information Collected Automatically</h2>
            <p className="mt-3">
              Like most websites, our hosting provider automatically logs
              basic technical information (such as IP address, browser type,
              and pages visited) for security and performance purposes. We do
              not currently use advertising cookies or third-party tracking
              scripts. If that changes, we will update this policy and, where
              required, ask for your consent.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl text-charcoal-950">4. How We Use Information</h2>
            <p className="mt-3">
              We use the information you send us solely to respond to your
              inquiry for example, to set up a trade account, check
              material availability, or follow up on a job application. We do
              not sell or rent your information to third parties.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl text-charcoal-950">5. Content Management</h2>
            <p className="mt-3">
              The product, collection, and gallery content on this site is
              managed through Sanity, a third-party content management
              platform. Sanity does not receive information from the contact
              or application forms those go directly to our email via your
              own mail client.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl text-charcoal-950">6. Your Choices</h2>
            <p className="mt-3">
              You&apos;re always free to reach us by phone, mail, or your own
              email client instead of using the forms on this site. To ask
              what information we hold about you or to request it be deleted,
              contact us using the details below.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl text-charcoal-950">7. Contact Us</h2>
            <p className="mt-3">
              Questions about this policy can be sent to{" "}
              <a href="mailto:sales@indoamericanstone.com" className="text-brass-600 hover:text-brass-500">
                sales@indoamericanstone.com
              </a>{" "}
              or by mail to 4-24 Sellers Street, Kearny, NJ 07032.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl text-charcoal-950">8. Changes to This Policy</h2>
            <p className="mt-3">
              We may update this policy as the site changes. The effective
              date at the top of this page will always reflect the latest
              version.
            </p>
          </section>
        </div>
      </Container>
    </div>
  );
}
