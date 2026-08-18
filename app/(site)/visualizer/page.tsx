import type { Metadata } from "next";

import { VisualizerTool } from "../../../components/visualizer/VisualizerTool";
import { Container } from "../../../components/ui/Container";
import { sanityFetch } from "../../../sanity/lib/fetch";
import { allAppliedLooksQuery, allMaterialsQuery } from "../../../sanity/lib/queries";
import type { AppliedLook, MaterialSummary } from "../../../sanity/lib/types";

export const metadata: Metadata = {
  title: "Visualizer",
  description:
    "Pick a material and see it applied as a countertop, floor, vanity or feature wall.",
};

export default async function VisualizerPage() {
  const [materials, looks] = await Promise.all([
    sanityFetch<MaterialSummary[]>({ query: allMaterialsQuery, tags: ["material"] }),
    sanityFetch<AppliedLook[]>({ query: allAppliedLooksQuery, tags: ["appliedLook"] }),
  ]);

  return (
    <div>
      <section className="bg-charcoal-950 py-20">
        <Container>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brass-400">
            Visualizer
          </p>
          <h1 className="mt-4 max-w-2xl font-serif text-4xl text-stone-50 sm:text-5xl">
            See It Applied
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-stone-300">
            Pick a material below to see it shown across countertops, islands,
            vanities, flooring and feature walls — side by side, drawn straight
            from real installations.
          </p>
          <p className="mt-3 max-w-xl text-xs text-stone-500">
            An interactive drag-and-drop room visualizer is on our roadmap —
            for now, browse real applied looks by material.
          </p>
        </Container>
      </section>

      <section className="bg-stone-50 py-16">
        <Container>
          <VisualizerTool materials={materials} looks={looks} />
        </Container>
      </section>
    </div>
  );
}
