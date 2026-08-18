import type { Image, PortableTextBlock } from "sanity";

export type Category = "quartz" | "granite" | "marble" | "quartzite";

export interface CollectionSummary {
  _id: string;
  name: string;
  slug: string;
  brand: string | null;
  description: string | null;
  heroImage: Image | null;
}

export interface MaterialSummary {
  _id: string;
  name: string;
  slug: string;
  category: Category;
  colorFamily: string | null;
  origin: string | null;
  lotNumber: string | null;
  availability: string | null;
  images: Image[] | null;
  collection: { name: string; slug: string } | null;
}

export interface MaterialDetail extends MaterialSummary {
  finishes: string[] | null;
  thickness: string[] | null;
  description: string | null;
}

export interface AppliedLook {
  _id: string;
  title: string;
  image: Image | null;
  applicationType: string;
  roomType: string | null;
  material: { _id: string; name: string; slug: string } | null;
}

export interface JobOpening {
  _id: string;
  title: string;
  slug: string;
  department: string | null;
  location: string | null;
  employmentType: string | null;
  summary: string | null;
  details: string | null;
}

export interface PostSummary {
  _id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  coverImage: Image | null;
  author: string | null;
  publishedAt: string;
}

export interface PostDetail extends PostSummary {
  body: PortableTextBlock[];
}
