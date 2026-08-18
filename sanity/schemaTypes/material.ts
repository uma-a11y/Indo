import { defineField, defineType } from "sanity";

export const CATEGORIES = [
  { title: "IQ Quartz", value: "quartz" },
  { title: "Granite", value: "granite" },
  { title: "Marble", value: "marble" },
  { title: "Quartzite", value: "quartzite" },
] as const;

export const COLOR_FAMILIES = [
  "White",
  "Grey",
  "Black",
  "Beige",
  "Brown",
  "Blue",
  "Gold",
  "Multi",
] as const;

export const FINISHES = ["Polished", "Honed", "Leathered", "Brushed"] as const;

export const AVAILABILITY = [
  "In Stock",
  "Limited Availability",
  "Special Order",
  "Out of Stock"
] as const;

export const material = defineType({
  name: "material",
  title: "Material",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "name", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: { list: CATEGORIES.map((c) => ({ title: c.title, value: c.value })) },
      initialValue: "quartz",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "collection",
      title: "Collection",
      type: "reference",
      to: [{ type: "collection" }],
      description: "Optional — group this material under a collection line (e.g. IQ Quartz Calacatta Line).",
    }),
    defineField({
      name: "images",
      title: "Images",
      type: "array",
      of: [{ type: "image", options: { hotspot: true } }],
      validation: (rule) => rule.min(1),
    }),
    defineField({
      name: "colorFamily",
      title: "Color Family",
      type: "string",
      options: { list: [...COLOR_FAMILIES] },
    }),
    defineField({
      name: "origin",
      title: "Country of Origin",
      type: "string",
    }),
    defineField({
      name: "lotNumber",
      title: "Lot Number",
      type: "string",
      description:
        "Batch/lot identifier for this slab run — lets fabricators request matching material from the same lot.",
    }),
    defineField({
      name: "finishes",
      title: "Available Finishes",
      type: "array",
      of: [{ type: "string" }],
      options: { list: [...FINISHES] },
    }),
    defineField({
      name: "thickness",
      title: "Available Thickness",
      type: "array",
      of: [{ type: "string" }],
      options: { list: ["1.2cm", "2cm", "3cm"] },
    }),
    defineField({
      name: "availability",
      title: "Availability",
      type: "string",
      options: { list: [...AVAILABILITY] },
      initialValue: "In Stock",
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "featured",
      title: "Featured on Home Page",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      initialValue: 0,
    }),
  ],
  preview: {
    select: { title: "name", subtitle: "category", media: "images.0" },
  },
});
