import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { viewedArticleSchema, type ViewedArticle } from "./viewed-article.js";

export type SvcMostpopularV2ViewedJsonResponse = {
  status?: string;
  copyright?: string;
  numResults?: number;
  results?: ViewedArticle[];
};

export const svcMostpopularV2ViewedJsonResponseSchema: Schema<SvcMostpopularV2ViewedJsonResponse> =
  s.object<SvcMostpopularV2ViewedJsonResponse>({
    status: s.optional(s.string()),
    copyright: s.optional(s.string()),
    numResults: s.optional(s.number()),
    results: s.optional(s.array(s.lazy(() => viewedArticleSchema))),
    _keysMap: {
      numResults: "num_results",
    },
  });
