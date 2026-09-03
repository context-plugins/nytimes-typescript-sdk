import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { results1Schema, type Results1 } from "./results1.js";

export type OverviewResponse = {
  status?: string;
  copyright?: string;
  numResults?: number;
  results?: Results1;
};

export const overviewResponseSchema: Schema<OverviewResponse> = s.object<OverviewResponse>({
  status: s.optional(s.string()),
  copyright: s.optional(s.string()),
  numResults: s.optional(s.number()),
  results: s.optional(s.lazy(() => results1Schema)),
  _keysMap: {
    numResults: "num_results",
  },
});
