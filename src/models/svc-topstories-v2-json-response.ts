import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { article1Schema, type Article1 } from "./article1.js";

export type SvcTopstoriesV2JsonResponse = {
  status?: string;
  copyright?: string;
  section?: string;
  lastUpdated?: string;
  numResults?: number;
  results?: Article1[];
};

export const svcTopstoriesV2JsonResponseSchema: Schema<SvcTopstoriesV2JsonResponse> =
  s.object<SvcTopstoriesV2JsonResponse>({
    status: s.optional(s.string()),
    copyright: s.optional(s.string()),
    section: s.optional(s.string()),
    lastUpdated: s.optional(s.string()),
    numResults: s.optional(s.number()),
    results: s.optional(s.array(s.lazy(() => article1Schema))),
    _keysMap: {
      lastUpdated: "last_updated",
      numResults: "num_results",
    },
  });
