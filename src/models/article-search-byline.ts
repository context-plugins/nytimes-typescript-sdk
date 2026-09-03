import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type ArticleSearchByline = {
  original?: string;
};

export const articleSearchBylineSchema: Schema<ArticleSearchByline> = s.object<ArticleSearchByline>({
  original: s.optional(s.string()),
});
