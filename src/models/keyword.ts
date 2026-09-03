import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Keyword = {
  name?: string;
  value?: string;
  rank?: number;
  major?: string;
};

export const keywordSchema: Schema<Keyword> = s.object<Keyword>({
  name: s.optional(s.string()),
  value: s.optional(s.string()),
  rank: s.optional(s.number()),
  major: s.optional(s.string()),
});
