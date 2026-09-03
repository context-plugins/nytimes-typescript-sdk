import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { articleSchema, type Article } from "./article.js";
import { meta1Schema, type Meta1 } from "./meta1.js";

export type Response1 = {
  meta?: Meta1;
  docs?: Article[];
};

export const response1Schema: Schema<Response1> = s.object<Response1>({
  meta: s.optional(s.lazy(() => meta1Schema)),
  docs: s.optional(s.array(s.lazy(() => articleSchema))),
});
