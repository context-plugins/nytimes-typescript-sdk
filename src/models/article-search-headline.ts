import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type ArticleSearchHeadline = {
  main?: string;
  kicker?: string;
  printHeadline?: string;
};

export const articleSearchHeadlineSchema: Schema<ArticleSearchHeadline> = s.object<ArticleSearchHeadline>({
  main: s.optional(s.string()),
  kicker: s.optional(s.string()),
  printHeadline: s.optional(s.string()),
  _keysMap: {
    printHeadline: "print_headline",
  },
});
