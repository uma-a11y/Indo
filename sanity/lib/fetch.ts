import type { QueryParams } from "next-sanity";

import { client } from "./client";

/**
 * Central fetch helper. Content is revalidated every 60s by default and can
 * also be revalidated on demand via /api/revalidate (tag-based) once a
 * webhook is configured in the Sanity project, so editors see new stone
 * arrivals go live without waiting on the timer.
 */
export async function sanityFetch<QueryResponse>({
  query,
  params = {},
  tags,
}: {
  query: string;
  params?: QueryParams;
  tags?: string[];
}): Promise<QueryResponse> {
  return client.fetch<QueryResponse>(query, params, {
    next: { revalidate: 60, tags },
  });
}
