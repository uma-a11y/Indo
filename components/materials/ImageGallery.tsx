"use client";

import { useState } from "react";
import type { Image as SanityImageType } from "sanity";

import { SanityImage } from "../ui/SanityImage";

export function ImageGallery({
  images,
  alt,
  seed,
}: {
  images: SanityImageType[] | null | undefined;
  alt: string;
  seed: string;
}) {
  const [active, setActive] = useState(0);
  const gallery = images && images.length > 0 ? images : [undefined];

  return (
    <div>
      <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-charcoal-900">
        <SanityImage
          image={gallery[active]}
          alt={alt}
          seed={seed}
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
        />
      </div>
      {gallery.length > 1 ? (
        <div className="mt-4 grid grid-cols-5 gap-3">
          {gallery.map((img, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              className={`relative aspect-square overflow-hidden rounded-md border-2 transition-colors ${
                active === i ? "border-brass-500" : "border-transparent"
              }`}
            >
              <SanityImage image={img} alt={`${alt} ${i + 1}`} seed={`${seed}-${i}`} sizes="10vw" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
