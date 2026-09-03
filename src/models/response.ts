import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { articleSearchArticleSchema, type ArticleSearchArticle } from "./article-search-article.js";
import { metaSchema, type Meta } from "./meta.js";

export type Response = {
  docs?: ArticleSearchArticle[];
  meta?: Meta;
};

export const responseSchema: Schema<Response> = s.object<Response>({
  docs: s.optional(s.array(s.lazy(() => articleSearchArticleSchema))),
  meta: s.optional(s.lazy(() => metaSchema)),
});
