import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Section = {
  Arts: "arts",
  Automobiles: "automobiles",
  BooksReview: "books/review",
  Business: "business",
  Fashion: "fashion",
  Food: "food",
  Health: "health",
  Home: "home",
  Insider: "insider",
  Magazine: "magazine",
  Movies: "movies",
  Nyregion: "nyregion",
  Obituaries: "obituaries",
  Opinion: "opinion",
  Politics: "politics",
  Realestate: "realestate",
  Science: "science",
  Sports: "sports",
  Sundayreview: "sundayreview",
  Technology: "technology",
  Theater: "theater",
  TMagazine: "t-magazine",
  Travel: "travel",
  Upshot: "upshot",
  Us: "us",
  World: "world",
} as const;
export type Section = (typeof Section)[keyof typeof Section] | (string & {});

export const sectionSchema: EnumSchema<Section> = s.enumOf<Section>(Section);
