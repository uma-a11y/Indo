import type { Metadata } from "next";

import { PostCard } from "../../../components/blog/PostCard";
import { Container } from "../../../components/ui/Container";
import { EmptyState } from "../../../components/ui/EmptyState";
import { sanityFetch } from "../../../sanity/lib/fetch";
import { allPostsQuery } from "../../../sanity/lib/queries";
import type { PostSummary } from "../../../sanity/lib/types";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Stone care, design trends, and news from Indo American Stone.",
};

export default async function BlogPage() {
  const posts = await sanityFetch<PostSummary[]>({
    query: allPostsQuery,
    tags: ["post"],
  });

  return (
    <div>
      <section className="bg-charcoal-950 py-20">
        <Container>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brass-400">
            Journal
          </p>
          <h1 className="mt-4 max-w-2xl font-serif text-4xl text-stone-50 sm:text-5xl">
            News &amp; Insights
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-stone-300">
            Notes on stone care, design trends, and what&apos;s new at Indo
            American Stone.
          </p>
        </Container>
      </section>

      <section className="bg-white py-16">
        <Container>
          {posts.length > 0 ? (
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <PostCard key={post._id} post={post} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="No posts yet"
              description="Publish your first post in Sanity Studio and it'll appear here."
            />
          )}
        </Container>
      </section>
    </div>
  );
}
