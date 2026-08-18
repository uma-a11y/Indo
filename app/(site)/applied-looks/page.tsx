import type { Metadata } from "next";

import { GalleryGrid } from "../../../components/gallery/GalleryGrid";
import { Container } from "../../../components/ui/Container";
import { sanityFetch } from "../../../sanity/lib/fetch";
import { allAppliedLooksQuery } from "../../../sanity/lib/queries";
import type { AppliedLook } from "../../../sanity/lib/types";

export const metadata: Metadata = {
  title: "Applied Looks",
  description:
    "See Indo American Stone materials in finished spaces — kitchens, vanities, flooring and feature walls.",
};

export default async function AppliedLooksPage() {
  const looks = await sanityFetch<AppliedLook[]>({
    query: allAppliedLooksQuery,
    tags: ["appliedLook"],
  });

  return (
    <div>
      <section className="bg-charcoal-950 py-20">
        <Container>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brass-400">
            Inspiration
          </p>
          <h1 className="mt-4 max-w-2xl font-serif text-4xl text-stone-50 sm:text-5xl">
            Applied Looks
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-stone-300">
            Real installations across kitchens, vanities, flooring and feature
            walls so fabricators and their clients can picture the finished
            result before it&apos;s cut.
          </p>
        </Container>
      </section>

      <section className="bg-stone-50 py-16">
        <Container>
          <GalleryGrid looks={looks} />
        </Container>
      </section>
    </div>
  );
}
