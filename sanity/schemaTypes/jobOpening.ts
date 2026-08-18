import { defineField, defineType } from "sanity";

export const EMPLOYMENT_TYPES = ["Full-time", "Part-time", "Contract"] as const;

export const jobOpening = defineType({
  name: "jobOpening",
  title: "Job Opening",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "department",
      title: "Department",
      type: "string",
      description: 'e.g. "Warehouse & Operations", "Sales & Trade Accounts", "Logistics"',
    }),
    defineField({
      name: "location",
      title: "Location",
      type: "string",
      initialValue: "Kearny, NJ",
    }),
    defineField({
      name: "employmentType",
      title: "Employment Type",
      type: "string",
      options: { list: [...EMPLOYMENT_TYPES] },
      initialValue: "Full-time",
    }),
    defineField({
      name: "summary",
      title: "Summary",
      type: "text",
      rows: 3,
      description: "A short overview shown on the Careers page.",
    }),
    defineField({
      name: "details",
      title: "Full Description",
      type: "text",
      rows: 8,
      description: "Responsibilities, requirements, etc. — shown on the role's page.",
    }),
    defineField({
      name: "active",
      title: "Actively Hiring",
      type: "boolean",
      description: "Turn off to hide this role without deleting it.",
      initialValue: true,
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      initialValue: 0,
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "department" },
  },
});
