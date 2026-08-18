import type { Metadata } from "next";

import { JobCard } from "../../../components/careers/JobCard";
import { Container } from "../../../components/ui/Container";
import { EmptyState } from "../../../components/ui/EmptyState";
import { SectionHeading } from "../../../components/ui/SectionHeading";
import { sanityFetch } from "../../../sanity/lib/fetch";
import { activeJobOpeningsQuery } from "../../../sanity/lib/queries";
import type { JobOpening } from "../../../sanity/lib/types";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Open roles at Indo American Stone — join our team in Kearny, NJ.",
};

const CULTURE_POINTS = [
  {
    title: "Work is Play",
    description:
      "Our philosophy isn't a slogan on the wall — it shapes how we run the warehouse and treat each other day to day.",
  },
  {
    title: "Hands-On, Not Corporate",
    description:
      "A tight-knit team where what you do is visible — from the warehouse floor to trade accounts.",
  },
  {
    title: "Growing Steadily",
    description:
      "Since 2005 we've grown from one row of granite to an 88,000 sq. ft. warehouse — and we're still growing.",
  },
];

export default async function CareersPage() {
  const jobs = await sanityFetch<JobOpening[]>({
    query: activeJobOpeningsQuery,
    tags: ["jobOpening"],
  });

  return (
    <div>
      <section className="bg-charcoal-950 py-20">
        <Container>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brass-400">
            Careers
          </p>
          <h1 className="mt-4 max-w-2xl font-serif text-4xl text-stone-50 sm:text-5xl">
            Build Your Career With Us
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-stone-300">
            We&apos;re a team that believes work should feel like play. Join
            us in Kearny, NJ, and help move premium stone from quarry to
            countertop.
          </p>
        </Container>
      </section>

      <section className="bg-white py-16">
        <Container>
          <div className="grid gap-8 sm:grid-cols-3">
            {CULTURE_POINTS.map((point) => (
              <div key={point.title}>
                <h3 className="font-serif text-lg text-charcoal-950">{point.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-700">
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-stone-50 py-20">
        <Container>
          <SectionHeading eyebrow="Open Roles" title="Current Openings" />
          <div className="mt-10 space-y-4">
            {jobs.length > 0 ? (
              jobs.map((job) => <JobCard key={job._id} job={job} />)
            ) : (
              <EmptyState
                title="No open roles right now"
                description="We're not actively hiring at the moment, but check back soon — or add openings anytime in Sanity Studio."
              />
            )}
          </div>
        </Container>
      </section>
    </div>
  );
}
