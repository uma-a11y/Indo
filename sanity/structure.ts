import type { StructureResolver } from "sanity/structure";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Indo American Stone")
    .items([
      S.listItem()
        .title("Materials")
        .child(S.documentTypeList("material").title("Materials")),
      S.listItem()
        .title("Collections")
        .child(S.documentTypeList("collection").title("Collections")),
      S.listItem()
        .title("Applied Looks")
        .child(S.documentTypeList("appliedLook").title("Applied Looks")),
      S.divider(),
      S.listItem()
        .title("Blog Posts")
        .child(S.documentTypeList("post").title("Blog Posts")),
      S.listItem()
        .title("Job Openings")
        .child(S.documentTypeList("jobOpening").title("Job Openings")),
    ]);
