import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { viewedArticleSchema, type ViewedArticle } from "./viewed-article.js";

export type SvcMostpopularV2ViewedJsonResponse = {
  /** API response status (e.g. OK). */
  status?: string;
  /** Copyright message. */
  copyright?: string;
  /** Number of articles in the results (e.g. 20). */
  numResults?: number;
  /** Array of articles. */
  results?: ViewedArticle[];
};

export const svcMostpopularV2ViewedJsonResponseSchema: Schema<SvcMostpopularV2ViewedJsonResponse> =
  s.object<SvcMostpopularV2ViewedJsonResponse>({
    status: s.optional(s.string()),
    copyright: s.optional(s.string()),
    numResults: s.optional(s.int()),
    results: s.optional(s.array(s.lazy(() => viewedArticleSchema))),
    _keysMap: {
      numResults: "num_results",
    },
  });
