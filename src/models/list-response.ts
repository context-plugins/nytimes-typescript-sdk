import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { resultsSchema, type Results } from "./results.js";

export type ListResponse = {
  status?: string;
  copyright?: string;
  numResults?: number;
  results?: Results;
};

export const listResponseSchema: Schema<ListResponse> = s.object<ListResponse>({
  status: s.optional(s.string()),
  copyright: s.optional(s.string()),
  numResults: s.optional(s.number()),
  results: s.optional(s.lazy(() => resultsSchema)),
  _keysMap: {
    numResults: "num_results",
  },
});
