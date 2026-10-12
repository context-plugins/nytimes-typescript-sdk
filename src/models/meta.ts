import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Meta = {
  hits?: number;
  offset?: number;
  time?: number;
};

export const metaSchema: Schema<Meta> = s.object<Meta>({
  hits: s.optional(s.int()),
  offset: s.optional(s.int()),
  time: s.optional(s.int()),
});
