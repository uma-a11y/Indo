import Link from "next/link";

import type { PostSummary } from "../../sanity/lib/types";
import { SanityImage } from "../ui/SanityImage";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function PostCard({ post }: { post: PostSummary }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group block">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg">
        <SanityImage
          image={post.coverImage}
          alt={post.title}
          seed={post._id}
          className="transition-transform duration-500 group-hover:scale-105"
          sizes="(min-width: 1024px) 33vw, 100vw"
        />
      </div>
      <p className="mt-4 text-xs font-medium uppercase tracking-wide text-charcoal-600">
        {formatDate(post.publishedAt)}
        {post.author ? ` · ${post.author}` : ""}
      </p>
      <h3 className="mt-2 font-serif text-xl text-charcoal-950 group-hover:text-brass-600">
        {post.title}
      </h3>
      {post.excerpt ? (
        <p className="mt-2 text-sm leading-relaxed text-charcoal-700">{post.excerpt}</p>
      ) : null}
    </Link>
  );
}
