import Link from "next/link";

import type { JobOpening } from "../../sanity/lib/types";

export function JobCard({ job }: { job: JobOpening }) {
  return (
    <Link
      href={`/careers/${job.slug}`}
      className="group flex flex-col justify-between gap-4 rounded-lg border border-charcoal-800/10 bg-white p-6 transition-colors hover:border-brass-400 sm:flex-row sm:items-center"
    >
      <div>
        <h3 className="font-serif text-xl text-charcoal-950 group-hover:text-brass-600">
          {job.title}
        </h3>
        <p className="mt-1 text-xs font-medium uppercase tracking-wide text-charcoal-600">
          {[job.department, job.location, job.employmentType].filter(Boolean).join(" · ")}
        </p>
        {job.summary ? (
          <p className="mt-3 max-w-xl text-sm text-charcoal-700">{job.summary}</p>
        ) : null}
      </div>
      <span className="flex-shrink-0 text-sm font-semibold uppercase tracking-wide text-brass-600 group-hover:text-brass-500">
        View Role →
      </span>
    </Link>
  );
}
