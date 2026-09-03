import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Headline = {
  main?: string;
  kicker?: string;
  contentKicker?: string;
  printHeadline?: string;
  name?: string;
  seo?: string;
  sub?: string;
};

export const headlineSchema: Schema<Headline> = s.object<Headline>({
  main: s.optional(s.string()),
  kicker: s.optional(s.string()),
  contentKicker: s.optional(s.string()),
  printHeadline: s.optional(s.string()),
  name: s.optional(s.string()),
  seo: s.optional(s.string()),
  sub: s.optional(s.string()),
  _keysMap: {
    contentKicker: "content_kicker",
    printHeadline: "print_headline",
  },
});
