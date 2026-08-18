"use client";

import { useEffect, useCallback } from "react";

import type { AppliedLook } from "../../sanity/lib/types";
import { SanityImage } from "../ui/SanityImage";

export function Lightbox({
  looks,
  activeIndex,
  onClose,
  onNavigate,
}: {
  looks: AppliedLook[];
  activeIndex: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}) {
  const look = looks[activeIndex];

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate((activeIndex + 1) % looks.length);
      if (e.key === "ArrowLeft") onNavigate((activeIndex - 1 + looks.length) % looks.length);
    },
    [activeIndex, looks.length, onClose, onNavigate]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [handleKeyDown]);

  if (!look) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-charcoal-950/95 p-4 sm:p-10"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-stone-100/30 text-stone-100 hover:border-brass-400 hover:text-brass-300"
        aria-label="Close"
      >
        ✕
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onNavigate((activeIndex - 1 + looks.length) % looks.length);
        }}
        className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-stone-100/30 text-stone-100 hover:border-brass-400 hover:text-brass-300 sm:left-6"
        aria-label="Previous"
      >
        ‹
      </button>

      <div
        className="relative h-full max-h-[80vh] w-full max-w-4xl"
        onClick={(e) => e.stopPropagation()}
      >
        <SanityImage image={look.image} alt={look.title} seed={look._id} sizes="90vw" />
        <div className="absolute inset-x-0 bottom-0 bg-charcoal-950/70 p-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brass-300">
            {look.applicationType}
            {look.material ? ` · ${look.material.name}` : ""}
          </p>
          <p className="mt-1 font-serif text-lg text-stone-50">{look.title}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onNavigate((activeIndex + 1) % looks.length);
        }}
        className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-stone-100/30 text-stone-100 hover:border-brass-400 hover:text-brass-300 sm:right-6"
        aria-label="Next"
      >
        ›
      </button>
    </div>
  );
}
