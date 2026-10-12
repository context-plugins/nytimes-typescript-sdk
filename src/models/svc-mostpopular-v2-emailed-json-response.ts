import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { emailedArticleSchema, type EmailedArticle } from "./emailed-article.js";

export type SvcMostpopularV2EmailedJsonResponse = {
  /** API response status (e.g. OK). */
  status?: string;
  /** Copyright message. */
  copyright?: string;
  /** Number of articles in the results (e.g. 20). */
  numResults?: number;
  /** Array of articles. */
  results?: EmailedArticle[];
};

export const svcMostpopularV2EmailedJsonResponseSchema: Schema<SvcMostpopularV2EmailedJsonResponse> =
  s.object<SvcMostpopularV2EmailedJsonResponse>({
    status: s.optional(s.string()),
    copyright: s.optional(s.string()),
    numResults: s.optional(s.int()),
    results: s.optional(s.array(s.lazy(() => emailedArticleSchema))),
    _keysMap: {
      numResults: "num_results",
    },
  });
