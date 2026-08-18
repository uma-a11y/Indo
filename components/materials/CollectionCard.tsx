import Link from "next/link";

import type { CollectionSummary } from "../../sanity/lib/types";
import { SanityImage } from "../ui/SanityImage";

export function CollectionCard({ collection }: { collection: CollectionSummary }) {
  return (
    <Link
      href={`/materials?collection=${collection.slug}`}
      className="group relative block aspect-[16/10] w-full overflow-hidden rounded-lg"
    >
      <SanityImage
        image={collection.heroImage}
        alt={collection.name}
        seed={collection._id}
        className="transition-transform duration-500 group-hover:scale-105"
        sizes="(min-width: 1024px) 50vw, 100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/90 via-charcoal-950/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6">
        {collection.brand ? (
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brass-300">
            {collection.brand}
          </p>
        ) : null}
        <h3 className="mt-1 font-serif text-2xl text-stone-50">{collection.name}</h3>
      </div>
    </Link>
  );
}
