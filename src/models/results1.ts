import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { listSchema, type List } from "./list.js";

export type Results1 = {
  publishedDate?: string;
  previousPublishedDate?: string;
  nextPublishedDate?: string;
  lists?: List[];
};

export const results1Schema: Schema<Results1> = s.object<Results1>({
  publishedDate: s.optional(s.string()),
  previousPublishedDate: s.optional(s.string()),
  nextPublishedDate: s.optional(s.string()),
  lists: s.optional(s.array(s.lazy(() => listSchema))),
  _keysMap: {
    publishedDate: "published_date",
    previousPublishedDate: "previous_published_date",
    nextPublishedDate: "next_published_date",
  },
});
