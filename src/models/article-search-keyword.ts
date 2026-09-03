import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type ArticleSearchKeyword = {
  name?: string;
  value?: string;
  rank?: number;
};

export const articleSearchKeywordSchema: Schema<ArticleSearchKeyword> = s.object<ArticleSearchKeyword>({
  name: s.optional(s.string()),
  value: s.optional(s.string()),
  rank: s.optional(s.number()),
});
