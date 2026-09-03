import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Meta = {
  hits?: number;
  offset?: number;
  time?: number;
};

export const metaSchema: Schema<Meta> = s.object<Meta>({
  hits: s.optional(s.number()),
  offset: s.optional(s.number()),
  time: s.optional(s.number()),
});
