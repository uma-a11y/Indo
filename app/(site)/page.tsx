import Link from "next/link";

import { Hero } from "../../components/home/Hero";
import { StatsBand } from "../../components/home/StatsBand";
import { AboutTeaser } from "../../components/home/AboutTeaser";
import { FabricatorsCta } from "../../components/home/FabricatorsCta";
import { CollectionCard } from "../../components/materials/CollectionCard";
import { AppliedLookCard } from "../../components/gallery/AppliedLookCard";
import { Container } from "../../components/ui/Container";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { EmptyState } from "../../components/ui/EmptyState";
import { sanityFetch } from "../../sanity/lib/fetch";
import { featuredAppliedLooksQuery, featuredCollectionsQuery } from "../../sanity/lib/queries";
import type { AppliedLook, CollectionSummary } from "../../sanity/lib/types";

export default async function HomePage() {
  const [collections, appliedLooks] = await Promise.all([
    sanityFetch<CollectionSummary[]>({
      query: featuredCollectionsQuery,
      tags: ["collection"],
    }),
    sanityFetch<AppliedLook[]>({
      query: featuredAppliedLooksQuery,
      tags: ["appliedLook"],
    }),
  ]);

  return (
    <>
      <Hero />
      <StatsBand />

      <section className="bg-white py-24">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="IQ Quartz"
              title="Featured Collections"
              description="Our signature engineered quartz lines consistent quality, timeless design, built to spec for the trade."
            />
            <Link
              href="/materials"
              className="text-sm font-semibold uppercase tracking-wide text-brass-600 hover:text-brass-500"
            >
              View All Materials →
            </Link>
          </div>

          <div className="mt-12">
            {collections.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2">
                {collections.map((collection) => (
                  <CollectionCard key={collection._id} collection={collection} />
                ))}
              </div>
            ) : (
              <EmptyState
                title="No collections yet"
                description="Add IQ Quartz collections in Sanity Studio and they'll appear here automatically."
              />
            )}
          </div>
        </Container>
      </section>

      <FabricatorsCta />

      <section className="bg-stone-50 py-24">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Inspiration"
              title="Applied Looks"
              description="See our stone in finished spaces kitchens, vanities, flooring and feature walls."
            />
            <Link
              href="/applied-looks"
              className="text-sm font-semibold uppercase tracking-wide text-brass-600 hover:text-brass-500"
            >
              View Full Gallery →
            </Link>
          </div>

          <div className="mt-12">
            {appliedLooks.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {appliedLooks.map((look) => (
                  <AppliedLookCard key={look._id} look={look} />
                ))}
              </div>
            ) : (
              <EmptyState
                title="No applied looks yet"
                description="Upload project photos in Sanity Studio to build out the inspiration gallery."
              />
            )}
          </div>
        </Container>
      </section>

      <AboutTeaser />
    </>
  );
}
