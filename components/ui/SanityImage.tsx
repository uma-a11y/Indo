import Image from "next/image";
import type { Image as SanityImageType } from "sanity";

import { urlFor } from "../../sanity/lib/image";
import { StonePlaceholder } from "./StonePlaceholder";

export function SanityImage({
  image,
  alt,
  seed,
  className = "",
  sizes = "(min-width: 1024px) 33vw, 100vw",
  priority = false,
}: {
  image: SanityImageType | null | undefined;
  alt: string;
  seed?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  if (!image) {
    return (
      <StonePlaceholder
        seed={seed ?? alt}
        className={`absolute inset-0 h-full w-full ${className}`}
      />
    );
  }

  return (
    <Image
      src={urlFor(image).width(1200).height(1200).fit("crop").url()}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={`object-cover ${className}`}
    />
  );
}
