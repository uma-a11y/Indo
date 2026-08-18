import { defineField, defineType } from "sanity";

export const APPLICATION_TYPES = [
  "Countertop",
  "Kitchen Island",
  "Vanity",
  "Flooring",
  "Feature Wall",
  "Backsplash",
] as const;

export const ROOM_TYPES = ["Kitchen", "Bathroom", "Living Space", "Commercial"] as const;

export const appliedLook = defineType({
  name: "appliedLook",
  title: "Applied Look",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "applicationType",
      title: "Application Type",
      type: "string",
      options: { list: [...APPLICATION_TYPES] },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "roomType",
      title: "Room Type",
      type: "string",
      options: { list: [...ROOM_TYPES] },
    }),
    defineField({
      name: "material",
      title: "Material Used",
      type: "reference",
      to: [{ type: "material" }],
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
    select: { title: "title", subtitle: "applicationType", media: "image" },
  },
});
