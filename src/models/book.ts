import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Book = {
  /** Rank on the list. */
  rank?: number;
  /** Rank on list last week. */
  rankLastWeek?: number;
  /** Number of weeks on list. */
  weeksOnList?: number;
  /** Book's sales are barely distinguishable from those of the book above it. */
  asterisk?: number;
  /** Some retailers report receiving bulk orders. */
  dagger?: number;
  /** The book's ID, which is usually an ISBN 13. */
  primaryIsbn13?: string;
  /** Publisher name. */
  publisher?: string;
  /** A short description of the book. */
  description?: string;
  /** The book title. */
  title?: string;
  /** The book author. */
  author?: string;
  /** The book author. */
  contributor?: string;
  /** Book cover image. */
  bookImage?: string;
  /** A link to the book on Amazon. */
  amazonProductUrl?: string;
  /** Book age group. */
  ageGroup?: string;
  /** Link to NYT book review. */
  bookReviewLink?: string;
  /** Link to NYT Sunday book review. */
  sundayReviewLink?: string;
};

export const bookSchema: Schema<Book> = s.object<Book>({
  rank: s.optional(s.int()),
  rankLastWeek: s.optional(s.int()),
  weeksOnList: s.optional(s.int()),
  asterisk: s.optional(s.int()),
  dagger: s.optional(s.int()),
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
