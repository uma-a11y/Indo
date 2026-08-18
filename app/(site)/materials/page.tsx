import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { CategoryTabs } from "../../../components/materials/CategoryTabs";
import { MaterialCard } from "../../../components/materials/MaterialCard";
import { MaterialSearch } from "../../../components/materials/MaterialSearch";
import { Container } from "../../../components/ui/Container";
import { SectionHeading } from "../../../components/ui/SectionHeading";
import { EmptyState } from "../../../components/ui/EmptyState";
import { sanityFetch } from "../../../sanity/lib/fetch";
import {
  allCollectionsQuery,
  allMaterialsQuery,
  materialsByCategoryQuery,
  searchMaterialsQuery,
} from "../../../sanity/lib/queries";
import type { CollectionSummary, MaterialSummary } from "../../../sanity/lib/types";

export const metadata: Metadata = {
  title: "Materials",
  description:
    "Browse IQ Quartz engineered quartz collections plus granite, marble and quartzite wholesale to fabricators.",
};

const CATEGORY_TITLES: Record<string, string> = {
  quartz: "IQ Quartz",
  granite: "Granite",
  marble: "Marble",
  quartzite: "Quartzite",
  all: "All Materials",
};

export default async function MaterialsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const { category: rawCategory, q: rawQ } = await searchParams;
  const category = rawCategory && CATEGORY_TITLES[rawCategory] ? rawCategory : "quartz";
  const q = rawQ?.trim() ?? "";

  const materials = q
    ? await sanityFetch<MaterialSummary[]>({
      query: searchMaterialsQuery,
      params: { category, q },
      tags: ["material"],
    })
    : category === "all"
      ? await sanityFetch<MaterialSummary[]>({ query: allMaterialsQuery, tags: ["material"] })
      : await sanityFetch<MaterialSummary[]>({
        query: materialsByCategoryQuery,
        params: { category },
        tags: ["material"],
      });

  const collections =
    !q && category === "quartz"
      ? await sanityFetch<CollectionSummary[]>({ query: allCollectionsQuery, tags: ["collection"] })
      : [];

  const clearSearchHref = category === "quartz" ? "/materials" : `/materials?category=${category}`;

  return (
    <div>
      <section className="bg-charcoal-950 py-20">
        <Container>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brass-400">
            Materials
          </p>
          <h1 className="mt-4 max-w-2xl font-serif text-4xl text-stone-50 sm:text-5xl">
            {q ? `Search Results for “${q}”` : CATEGORY_TITLES[category]}
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-stone-300">
            {q
              ? `Showing matches in ${CATEGORY_TITLES[category]}.`
              : "IQ Quartz is our flagship engineered quartz brand carefully selected colors and finishes built for consistency and durability. Additional natural stone categories remain available on request."}
          </p>
        </Container>
      </section>

      <section className="bg-stone-50 py-16">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <CategoryTabs active={category} query={q} />
            <Suspense fallback={<div className="h-10 w-full max-w-xs" />}>
              <MaterialSearch defaultValue={q} />
            </Suspense>
          </div>

          <div className="mt-12 space-y-16">
            {q ? (
              <div>
                {materials.length > 0 ? (
                  <>
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-charcoal-600">
                        {materials.length} result{materials.length === 1 ? "" : "s"}
                      </p>
                      <Link
                        href={clearSearchHref}
                        className="text-sm font-semibold uppercase tracking-wide text-brass-600 hover:text-brass-500"
                      >
                        Clear Search
                      </Link>
                    </div>
                    <div className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
                      {materials.map((material) => (
                        <MaterialCard key={material._id} material={material} />
                      ))}
                    </div>
                  </>
                ) : (
                  <EmptyState
                    title={`No matches for “${q}”`}
                    description="Try a different name, color, or origin or clear the search to browse all materials."
                  />
                )}
              </div>
            ) : (
              <>
                {category === "quartz" && collections.length > 0
                  ? collections.map((collection) => {
                    const collectionMaterials = materials.filter(
                      (m) => m.collection?.slug === collection.slug
                    );
                    if (collectionMaterials.length === 0) return null;
                    return (
                      <div key={collection._id}>
                        <SectionHeading
                          eyebrow={collection.brand ?? "IQ Quartz"}
                          title={collection.name}
                          description={collection.description ?? undefined}
                        />
                        <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
                          {collectionMaterials.map((material) => (
                            <MaterialCard key={material._id} material={material} />
                          ))}
                        </div>
                      </div>
                    );
                  })
                  : null}

                {(() => {
                  const uncategorized =
                    category === "quartz"
                      ? materials.filter((m) => !m.collection)
                      : materials;

                  if (uncategorized.length === 0 && materials.length > 0) return null;

                  if (materials.length === 0) {
                    return (
                      <EmptyState
                        title={`No ${CATEGORY_TITLES[category].toLowerCase()} materials yet`}
                        description="Add materials in Sanity Studio — they'll show up here as soon as they're published."
                      />
                    );
                  }

                  return (
                    <div>
                      {category === "quartz" && collections.length > 0 ? (
                        <SectionHeading
                          eyebrow="IQ Quartz"
                          title="Additional Colors"
                          description="More IQ Quartz colors not yet assigned to a collection line."
                        />
                      ) : null}
                      <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
                        {uncategorized.map((material) => (
                          <MaterialCard key={material._id} material={material} />
                        ))}
                      </div>
                    </div>
                  );
                })()}
              </>
            )}
          </div>
        </Container>
      </section>
    </div>
  );
}
