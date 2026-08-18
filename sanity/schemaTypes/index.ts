import { type SchemaTypeDefinition } from "sanity";

import { material } from "./material";
import { collection } from "./collection";
import { appliedLook } from "./appliedLook";
import { jobOpening } from "./jobOpening";
import { post } from "./post";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [material, collection, appliedLook, jobOpening, post],
};
