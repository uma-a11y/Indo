import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Button } from "../../../../components/ui/Button";
import { Container } from "../../../../components/ui/Container";
import { sanityFetch } from "../../../../sanity/lib/fetch";
import { jobOpeningBySlugQuery } from "../../../../sanity/lib/queries";
import type { JobOpening } from "../../../../sanity/lib/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const job = await sanityFetch<JobOpening | null>({
    query: jobOpeningBySlugQuery,
    params: { slug },
    tags: ["jobOpening"],
  });

  if (!job) return {};

  return {
    title: job.title,
    description: job.summary ?? `${job.title} — join Indo American Stone in ${job.location ?? "Kearny, NJ"}.`,
  };
}

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const job = await sanityFetch<JobOpening | null>({
    query: jobOpeningBySlugQuery,
    params: { slug },
    tags: ["jobOpening"],
  });

  if (!job) notFound();

  const applyHref = `mailto:sales@indoamericanstone.com?subject=${encodeURIComponent(
    `Job Application — ${job.title}`
  )}&body=${encodeURIComponent(
    "Please attach your resume and a short note about your experience.\n\n"
  )}`;

  return (
    <div>
      <section className="bg-stone-50 py-6">
        <Container>
          <nav className="text-xs text-charcoal-600">
            <Link href="/careers" className="hover:text-brass-600">
              Careers
            </Link>
            <span className="mx-2">/</span>
            <span className="text-charcoal-900">{job.title}</span>
          </nav>
        </Container>
      </section>

      <section className="bg-stone-50 pb-20">
        <Container className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass-600">
            {[job.department, job.location, job.employmentType].filter(Boolean).join(" · ")}
          </p>
          <h1 className="mt-3 font-serif text-4xl text-charcoal-950">{job.title}</h1>

          {job.summary ? (
            <p className="mt-6 text-base leading-relaxed text-charcoal-700">{job.summary}</p>
          ) : null}

          {job.details ? (
            <div className="mt-8 whitespace-pre-line text-sm leading-relaxed text-charcoal-700">
              {job.details}
            </div>
          ) : null}

          <div className="mt-10 rounded-lg border border-charcoal-800/10 bg-white p-6">
            <h2 className="font-serif text-xl text-charcoal-950">Apply for this role</h2>
            <p className="mt-2 text-sm text-charcoal-700">
              Email your resume and a short note to sales@indoamericanstone.com —
              submitting opens your email client, pre-addressed and with the
              subject line filled in.
            </p>
            <div className="mt-5">
              <Button href={applyHref} variant="brass">
                Apply via Email
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
