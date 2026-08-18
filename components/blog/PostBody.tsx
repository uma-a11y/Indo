import { PortableText, type PortableTextComponents } from "@portabletext/react";
import type { PortableTextBlock } from "sanity";

import { SanityImage } from "../ui/SanityImage";

const components: PortableTextComponents = {
  block: {
    h2: ({ children }) => (
      <h2 className="mt-10 mb-4 font-serif text-2xl text-charcoal-950">{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="mt-8 mb-3 font-serif text-xl text-charcoal-950">{children}</h3>
    ),
    normal: ({ children }) => (
      <p className="mb-5 text-base leading-relaxed text-charcoal-700">{children}</p>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-6 border-l-2 border-brass-500 pl-5 text-base italic text-charcoal-700">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="mb-5 list-disc space-y-2 pl-5 text-base text-charcoal-700">{children}</ul>
    ),
    number: ({ children }) => (
      <ol className="mb-5 list-decimal space-y-2 pl-5 text-base text-charcoal-700">{children}</ol>
    ),
  },
  marks: {
    link: ({ children, value }) => (
      <a
        href={value?.href}
        className="text-brass-600 underline underline-offset-2 hover:text-brass-500"
        target={value?.href?.startsWith("http") ? "_blank" : undefined}
        rel={value?.href?.startsWith("http") ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    ),
  },
  types: {
    image: ({ value }) => (
      <span className="my-8 block">
        <span className="relative block aspect-[16/10] w-full overflow-hidden rounded-lg">
          <SanityImage image={value} alt={value?.alt ?? ""} sizes="800px" />
        </span>
      </span>
    ),
  },
};

export function PostBody({ body }: { body: PortableTextBlock[] }) {
  return (
    <div>
      <PortableText value={body} components={components} />
    </div>
  );
}
