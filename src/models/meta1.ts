import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Meta1 = {
  hits?: number;
};

export const meta1Schema: Schema<Meta1> = s.object<Meta1>({
  hits: s.optional(s.number()),
});
