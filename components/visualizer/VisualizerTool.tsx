"use client";

import { useMemo, useState } from "react";

import type { AppliedLook, MaterialSummary } from "../../sanity/lib/types";
import { SanityImage } from "../ui/SanityImage";
import { EmptyState } from "../ui/EmptyState";

export function VisualizerTool({
  materials,
  looks,
}: {
  materials: MaterialSummary[];
  looks: AppliedLook[];
}) {
  const [selectedId, setSelectedId] = useState<string | null>(materials[0]?._id ?? null);

  const selected = materials.find((m) => m._id === selectedId) ?? null;

  const matchingLooks = useMemo(
    () => (selected ? looks.filter((l) => l.material?._id === selected._id) : []),
    [looks, selected]
  );

  if (materials.length === 0) {
    return (
      <EmptyState
        title="No materials to visualize yet"
        description="Add materials with photos in Sanity Studio, then tag Applied Looks with the material used — they'll appear here as room scenes."
      />
    );
  }

  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass-500">
        Step 1 — Pick a material
      </p>
      <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
        {materials.map((m) => (
          <button
            key={m._id}
            type="button"
            onClick={() => setSelectedId(m._id)}
            className={`relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-full border-2 transition-colors ${
              selectedId === m._id ? "border-brass-500" : "border-transparent"
            }`}
            title={m.name}
          >
            <SanityImage image={m.images?.[0]} alt={m.name} seed={m._id} sizes="80px" />
          </button>
        ))}
      </div>

      {selected ? (
        <div className="mt-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass-500">
            Step 2 — See it applied
          </p>
          <h3 className="mt-2 font-serif text-2xl text-charcoal-950">{selected.name}</h3>

          {matchingLooks.length > 0 ? (
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {matchingLooks.map((look) => (
                <div key={look._id} className="overflow-hidden rounded-lg">
                  <div className="relative aspect-[4/5] w-full">
                    <SanityImage image={look.image} alt={look.title} seed={look._id} />
                  </div>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-charcoal-600">
                    {look.applicationType}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-6">
              <EmptyState
                title="No room scenes for this material yet"
                description="Tag an Applied Look with this material in Sanity Studio to show it here as a countertop, floor, or wall."
              />
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}
