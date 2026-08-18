import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { PostBody } from "../../../../components/blog/PostBody";
import { PostCard } from "../../../../components/blog/PostCard";
import { Container } from "../../../../components/ui/Container";
import { SanityImage } from "../../../../components/ui/SanityImage";
import { SectionHeading } from "../../../../components/ui/SectionHeading";
import { sanityFetch } from "../../../../sanity/lib/fetch";
import { postBySlugQuery, relatedPostsQuery } from "../../../../sanity/lib/queries";
import type { PostDetail, PostSummary } from "../../../../sanity/lib/types";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await sanityFetch<PostDetail | null>({
    query: postBySlugQuery,
    params: { slug },
    tags: ["post"],
  });

  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt ?? undefined,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await sanityFetch<PostDetail | null>({
    query: postBySlugQuery,
    params: { slug },
    tags: ["post"],
  });

  if (!post) notFound();

  const related = await sanityFetch<PostSummary[]>({
    query: relatedPostsQuery,
    params: { slug: post.slug },
    tags: ["post"],
  });

  return (
    <article>
      <section className="bg-stone-50 py-6">
        <Container>
          <nav className="text-xs text-charcoal-600">
            <Link href="/blog" className="hover:text-brass-600">
              Blog
            </Link>
            <span className="mx-2">/</span>
            <span className="text-charcoal-900">{post.title}</span>
          </nav>
        </Container>
      </section>

      <section className="bg-stone-50 pb-16">
        <Container className="max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-wide text-charcoal-600">
            {formatDate(post.publishedAt)}
            {post.author ? ` · ${post.author}` : ""}
          </p>
          <h1 className="mt-3 font-serif text-4xl text-charcoal-950 sm:text-5xl">
            {post.title}
          </h1>

          <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-lg">
            <SanityImage image={post.coverImage} alt={post.title} seed={post._id} priority />
          </div>

          <div className="mt-10">
            <PostBody body={post.body} />
          </div>
        </Container>
      </section>

      {related.length > 0 ? (
        <section className="bg-white py-16">
          <Container>
            <SectionHeading eyebrow="Keep Reading" title="More From the Journal" />
            <div className="mt-10 grid gap-10 sm:grid-cols-3">
              {related.map((p) => (
                <PostCard key={p._id} post={p} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}
    </article>
  );
}
