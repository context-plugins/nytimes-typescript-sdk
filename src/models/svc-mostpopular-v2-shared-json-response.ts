import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { sharedArticleSchema, type SharedArticle } from "./shared-article.js";

export type SvcMostpopularV2SharedJsonResponse = {
  /** API response status (e.g. OK). */
  status?: string;
  /** Copyright message. */
  copyright?: string;
  /** Number of articles in the results (e.g. 20). */
  numResults?: number;
  /** Array of articles. */
  results?: SharedArticle[];
};

export const svcMostpopularV2SharedJsonResponseSchema: Schema<SvcMostpopularV2SharedJsonResponse> =
  s.object<SvcMostpopularV2SharedJsonResponse>({
    status: s.optional(s.string()),
    copyright: s.optional(s.string()),
    numResults: s.optional(s.int()),
    results: s.optional(s.array(s.lazy(() => sharedArticleSchema))),
    _keysMap: {
      numResults: "num_results",
    },
  });
