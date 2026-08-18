import { defineQuery } from "next-sanity";

const materialSummaryProjection = /* groq */ `{
  _id,
  name,
  "slug": slug.current,
  category,
  colorFamily,
  origin,
  lotNumber,
  availability,
  images,
  "collection": collection->{ name, "slug": slug.current }
}`;

export const allMaterialsQuery = defineQuery(
  `*[_type == "material"] | order(order asc, name asc) ${materialSummaryProjection}`
);

export const materialsByCategoryQuery = defineQuery(
  `*[_type == "material" && category == $category] | order(order asc, name asc) ${materialSummaryProjection}`
);

export const searchMaterialsQuery = defineQuery(`
  *[_type == "material"
    && ($category == "all" || category == $category)
    && (
      name match $q + "*"
      || colorFamily match $q + "*"
      || origin match $q + "*"
    )
  ] | order(order asc, name asc) ${materialSummaryProjection}
`);

export const featuredMaterialsQuery = defineQuery(
  `*[_type == "material" && featured == true] | order(order asc, name asc) [0...8] ${materialSummaryProjection}`
);

export const materialBySlugQuery = defineQuery(`
  *[_type == "material" && slug.current == $slug][0]{
    _id,
    name,
    "slug": slug.current,
    category,
    colorFamily,
    origin,
    lotNumber,
    availability,
    finishes,
    thickness,
    description,
    images,
    "collection": collection->{ name, "slug": slug.current }
  }
`);

export const relatedMaterialsQuery = defineQuery(`
  *[_type == "material" && category == $category && slug.current != $slug] | order(order asc) [0...4] ${materialSummaryProjection}
`);

export const allCollectionsQuery = defineQuery(`
  *[_type == "collection"] | order(order asc, name asc) {
    _id,
    name,
    "slug": slug.current,
    brand,
    description,
    heroImage
  }
`);

export const featuredCollectionsQuery = defineQuery(`
  *[_type == "collection" && featured == true] | order(order asc) [0...4] {
    _id,
    name,
    "slug": slug.current,
    brand,
    description,
    heroImage
  }
`);

export const collectionBySlugQuery = defineQuery(`
  *[_type == "collection" && slug.current == $slug][0]{
    _id,
    name,
    "slug": slug.current,
    brand,
    description,
    heroImage
  }
`);

export const materialsByCollectionQuery = defineQuery(
  `*[_type == "material" && collection->slug.current == $slug] | order(order asc, name asc) ${materialSummaryProjection}`
);

const appliedLookProjection = /* groq */ `{
  _id,
  title,
  image,
  applicationType,
  roomType,
  "material": material->{ _id, name, "slug": slug.current }
}`;

export const allAppliedLooksQuery = defineQuery(
  `*[_type == "appliedLook"] | order(order asc, _createdAt desc) ${appliedLookProjection}`
);

export const featuredAppliedLooksQuery = defineQuery(
  `*[_type == "appliedLook" && featured == true] | order(order asc) [0...6] ${appliedLookProjection}`
);

export const appliedLooksByMaterialQuery = defineQuery(
  `*[_type == "appliedLook" && material->slug.current == $slug] | order(order asc) ${appliedLookProjection}`
);

export const activeJobOpeningsQuery = defineQuery(`
  *[_type == "jobOpening" && active == true] | order(order asc, title asc) {
    _id,
    title,
    "slug": slug.current,
    department,
    location,
    employmentType,
    summary,
    details
  }
`);

export const jobOpeningBySlugQuery = defineQuery(`
  *[_type == "jobOpening" && slug.current == $slug][0]{
    _id,
    title,
    "slug": slug.current,
    department,
    location,
    employmentType,
    summary,
    details
  }
`);

const postSummaryProjection = /* groq */ `{
  _id,
  title,
  "slug": slug.current,
  excerpt,
  coverImage,
  author,
  publishedAt
}`;

export const allPostsQuery = defineQuery(
  `*[_type == "post" && publishedAt <= now()] | order(publishedAt desc) ${postSummaryProjection}`
);

export const postBySlugQuery = defineQuery(`
  *[_type == "post" && slug.current == $slug][0]{
    _id,
    title,
    "slug": slug.current,
    excerpt,
    coverImage,
    author,
    publishedAt,
    body
  }
`);

export const relatedPostsQuery = defineQuery(
  `*[_type == "post" && publishedAt <= now() && slug.current != $slug] | order(publishedAt desc) [0...3] ${postSummaryProjection}`
);
