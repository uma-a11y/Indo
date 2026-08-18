import Link from "next/link";

import type { MaterialSummary } from "../../sanity/lib/types";
import { SanityImage } from "../ui/SanityImage";

const CATEGORY_LABELS: Record<string, string> = {
  quartz: "IQ Quartz",
  granite: "Granite",
  marble: "Marble",
  quartzite: "Quartzite",
};

export function MaterialCard({ material }: { material: MaterialSummary }) {
  return (
    <Link
      href={`/materials/${material.slug}`}
      className="group block overflow-hidden rounded-lg border border-charcoal-800/10 bg-white shadow-sm transition-shadow hover:shadow-lg"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden">
        <SanityImage
          image={material.images?.[0]}
          alt={material.name}
          seed={material._id}
          className="transition-transform duration-500 group-hover:scale-105"
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
        />
        <span className="absolute left-3 top-3 rounded-full bg-charcoal-950/80 px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-brass-300 backdrop-blur">
          {CATEGORY_LABELS[material.category] ?? material.category}
        </span>
      </div>
      <div className="p-4">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-serif text-lg text-charcoal-950">{material.name}</h3>
          {material.lotNumber ? (
            <span className="flex-shrink-0 text-[11px] font-medium text-charcoal-500">
              Lot {material.lotNumber}
            </span>
          ) : null}
        </div>
        <p className="mt-1 text-xs uppercase tracking-wide text-charcoal-600">
          {[material.colorFamily, material.origin].filter(Boolean).join(" · ") || " "}
        </p>
      </div>
    </Link>
  );
}
