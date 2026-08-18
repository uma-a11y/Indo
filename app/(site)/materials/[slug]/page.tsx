import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ImageGallery } from "../../../../components/materials/ImageGallery";
import { MaterialCard } from "../../../../components/materials/MaterialCard";
import { AppliedLookCard } from "../../../../components/gallery/AppliedLookCard";
import { Button } from "../../../../components/ui/Button";
import { Container } from "../../../../components/ui/Container";
import { SectionHeading } from "../../../../components/ui/SectionHeading";
import { sanityFetch } from "../../../../sanity/lib/fetch";
import {
  appliedLooksByMaterialQuery,
  materialBySlugQuery,
  relatedMaterialsQuery,
} from "../../../../sanity/lib/queries";
import type { AppliedLook, MaterialDetail, MaterialSummary } from "../../../../sanity/lib/types";

const CATEGORY_LABELS: Record<string, string> = {
  quartz: "IQ Quartz",
  granite: "Granite",
  marble: "Marble",
  quartzite: "Quartzite",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const material = await sanityFetch<MaterialDetail | null>({
    query: materialBySlugQuery,
    params: { slug },
    tags: ["material"],
  });

  if (!material) return {};

  return {
    title: material.name,
    description:
      material.description ??
      `${material.name} — ${CATEGORY_LABELS[material.category]} available wholesale from Indo American Stone.`,
  };
}

export default async function MaterialDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const material = await sanityFetch<MaterialDetail | null>({
    query: materialBySlugQuery,
    params: { slug },
    tags: ["material"],
  });

  if (!material) notFound();

  const [related, appliedLooks] = await Promise.all([
    sanityFetch<MaterialSummary[]>({
      query: relatedMaterialsQuery,
      params: { category: material.category, slug: material.slug },
      tags: ["material"],
    }),
    sanityFetch<AppliedLook[]>({
      query: appliedLooksByMaterialQuery,
      params: { slug: material.slug },
      tags: ["appliedLook"],
    }),
  ]);

  return (
    <div>
      <section className="bg-stone-50 py-6">
        <Container>
          <nav className="text-xs text-charcoal-600">
            <Link href="/materials" className="hover:text-brass-600">
              Materials
            </Link>
            <span className="mx-2">/</span>
            <span className="text-charcoal-900">{material.name}</span>
          </nav>
        </Container>
      </section>

      <section className="bg-stone-50 pb-20">
        <Container className="grid gap-12 lg:grid-cols-2">
          <ImageGallery images={material.images} alt={material.name} seed={material._id} />

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass-600">
              {CATEGORY_LABELS[material.category] ?? material.category}
              {material.collection ? ` · ${material.collection.name}` : ""}
            </p>
            <div className="mt-3 flex flex-wrap items-baseline gap-3">
              <h1 className="font-serif text-4xl text-charcoal-950">{material.name}</h1>
              {material.lotNumber ? (
                <span className="text-sm font-medium text-charcoal-500">
                  Lot {material.lotNumber}
                </span>
              ) : null}
            </div>

            {material.description ? (
              <p className="mt-5 max-w-lg text-sm leading-relaxed text-charcoal-700">
                {material.description}
              </p>
            ) : null}

            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-charcoal-800/10 pt-8 text-sm">
              {material.colorFamily ? (
                <div>
                  <dt className="text-xs uppercase tracking-wide text-charcoal-500">Color Family</dt>
                  <dd className="mt-1 text-charcoal-900">{material.colorFamily}</dd>
                </div>
              ) : null}
              {material.origin ? (
                <div>
                  <dt className="text-xs uppercase tracking-wide text-charcoal-500">Origin</dt>
                  <dd className="mt-1 text-charcoal-900">{material.origin}</dd>
                </div>
              ) : null}
              {material.lotNumber ? (
                <div>
                  <dt className="text-xs uppercase tracking-wide text-charcoal-500">Lot Number</dt>
                  <dd className="mt-1 text-charcoal-900">{material.lotNumber}</dd>
                </div>
              ) : null}
              {material.finishes && material.finishes.length > 0 ? (
                <div>
                  <dt className="text-xs uppercase tracking-wide text-charcoal-500">Finishes</dt>
                  <dd className="mt-1 text-charcoal-900">{material.finishes.join(", ")}</dd>
                </div>
              ) : null}
              {material.thickness && material.thickness.length > 0 ? (
                <div>
                  <dt className="text-xs uppercase tracking-wide text-charcoal-500">Thickness</dt>
                  <dd className="mt-1 text-charcoal-900">{material.thickness.join(", ")}</dd>
                </div>
              ) : null}
              {material.availability ? (
                <div>
                  <dt className="text-xs uppercase tracking-wide text-charcoal-500">Availability</dt>
                  <dd className="mt-1 text-charcoal-900">{material.availability}</dd>
                </div>
              ) : null}
            </dl>

            <div className="mt-10 flex flex-wrap gap-4">
              <Button
                href={`mailto:sales@indoamericanstone.com?subject=${encodeURIComponent(
                  `Availability Request — ${material.name}`
                )}`}
                variant="brass"
              >
                Request Availability
              </Button>
              <Button href="/contact" variant="outline-dark">
                Open Trade Account
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {appliedLooks.length > 0 ? (
        <section className="bg-charcoal-950 py-20">
          <Container>
            <SectionHeading
              tone="light"
              eyebrow="In the Field"
              title={`${material.name} — Applied Looks`}
            />
            <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3">
              {appliedLooks.map((look) => (
                <AppliedLookCard key={look._id} look={look} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      {related.length > 0 ? (
        <section className="bg-white py-20">
          <Container>
            <SectionHeading eyebrow="Explore More" title="Related Materials" />
            <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
              {related.map((m) => (
                <MaterialCard key={m._id} material={m} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}
    </div>
  );
}
