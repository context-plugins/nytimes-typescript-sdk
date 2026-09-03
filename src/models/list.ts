import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { bookSchema, type Book } from "./book.js";

export type List = {
  displayName?: string;
  listNameEncoded?: string;
  updated?: string;
  books?: Book[];
};

export const listSchema: Schema<List> = s.object<List>({
  displayName: s.optional(s.string()),
  listNameEncoded: s.optional(s.string()),
  updated: s.optional(s.string()),
  books: s.optional(s.array(s.lazy(() => bookSchema))),
  _keysMap: {
    displayName: "display_name",
    listNameEncoded: "list_name_encoded",
  },
});
