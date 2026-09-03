import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { bookSchema, type Book } from "./book.js";
import { correctionSchema, type Correction } from "./correction.js";

export type Results = {
  displayName?: string;
  listNameEncoded?: string;
  publishedDate?: string;
  updated?: string;
  previousPublishedDate?: string;
  nextPublishedDate?: string;
  books?: Book[];
  corrections?: Correction[];
};

export const resultsSchema: Schema<Results> = s.object<Results>({
  displayName: s.optional(s.string()),
  listNameEncoded: s.optional(s.string()),
  publishedDate: s.optional(s.string()),
  updated: s.optional(s.string()),
  previousPublishedDate: s.optional(s.string()),
  nextPublishedDate: s.optional(s.string()),
  books: s.optional(s.array(s.lazy(() => bookSchema))),
  corrections: s.optional(s.array(s.lazy(() => correctionSchema))),
  _keysMap: {
    displayName: "display_name",
    listNameEncoded: "list_name_encoded",
    publishedDate: "published_date",
    previousPublishedDate: "previous_published_date",
    nextPublishedDate: "next_published_date",
  },
});
