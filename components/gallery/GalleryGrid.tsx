"use client";

import { useMemo, useState } from "react";

import type { AppliedLook } from "../../sanity/lib/types";
import { AppliedLookCard } from "./AppliedLookCard";
import { Lightbox } from "./Lightbox";
import { EmptyState } from "../ui/EmptyState";

const APPLICATION_TYPES = [
  "Countertop",
  "Kitchen Island",
  "Vanity",
  "Flooring",
  "Feature Wall",
  "Backsplash",
];

export function GalleryGrid({ looks }: { looks: AppliedLook[] }) {
  const [filter, setFilter] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const availableTypes = useMemo(
    () => APPLICATION_TYPES.filter((t) => looks.some((l) => l.applicationType === t)),
    [looks]
  );

  const filtered = useMemo(
    () => (filter === "All" ? looks : looks.filter((l) => l.applicationType === filter)),
    [looks, filter]
  );

  if (looks.length === 0) {
    return (
      <EmptyState
        title="No applied looks yet"
        description="Upload installed-project photos in Sanity Studio to build out this gallery."
      />
    );
  }

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setFilter("All")}
          className={`rounded-full border px-5 py-2 text-sm font-medium transition-colors ${
            filter === "All"
              ? "border-brass-500 bg-brass-500 text-charcoal-950"
              : "border-charcoal-800/15 text-charcoal-700 hover:border-brass-400 hover:text-brass-600"
          }`}
        >
          All
        </button>
        {availableTypes.map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => setFilter(type)}
            className={`rounded-full border px-5 py-2 text-sm font-medium transition-colors ${
              filter === type
                ? "border-brass-500 bg-brass-500 text-charcoal-950"
                : "border-charcoal-800/15 text-charcoal-700 hover:border-brass-400 hover:text-brass-600"
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
        {filtered.map((look, i) => (
          <AppliedLookCard key={look._id} look={look} onClick={() => setLightboxIndex(i)} />
        ))}
      </div>

      {lightboxIndex !== null ? (
        <Lightbox
          looks={filtered}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      ) : null}
    </div>
  );
}
