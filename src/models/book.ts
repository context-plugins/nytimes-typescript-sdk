import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Book = {
  rank?: number;
  rankLastWeek?: number;
  weeksOnList?: number;
  asterisk?: number;
  dagger?: number;
  primaryIsbn13?: string;
  publisher?: string;
  description?: string;
  title?: string;
  author?: string;
  contributor?: string;
  bookImage?: string;
  amazonProductUrl?: string;
  ageGroup?: string;
  bookReviewLink?: string;
  sundayReviewLink?: string;
};

export const bookSchema: Schema<Book> = s.object<Book>({
  rank: s.optional(s.number()),
  rankLastWeek: s.optional(s.number()),
  weeksOnList: s.optional(s.number()),
  asterisk: s.optional(s.number()),
  dagger: s.optional(s.number()),
  primaryIsbn13: s.optional(s.string()),
  publisher: s.optional(s.string()),
  description: s.optional(s.string()),
  title: s.optional(s.string()),
  author: s.optional(s.string()),
  contributor: s.optional(s.string()),
  bookImage: s.optional(s.string()),
  amazonProductUrl: s.optional(s.string()),
  ageGroup: s.optional(s.string()),
  bookReviewLink: s.optional(s.string()),
  sundayReviewLink: s.optional(s.string()),
  _keysMap: {
    rankLastWeek: "rank_last_week",
    weeksOnList: "weeks_on_list",
    primaryIsbn13: "primary_isbn13",
    bookImage: "book_image",
    amazonProductUrl: "amazon_product_url",
    ageGroup: "age_group",
    bookReviewLink: "book_review_link",
    sundayReviewLink: "sunday_review_link",
  },
});
