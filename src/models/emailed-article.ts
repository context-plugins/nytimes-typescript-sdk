import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { mediaSchema, type Media } from "./media.js";

export type EmailedArticle = {
  /** Article's URL. */
  url?: string;
  /** Semicolon separated list of keywords. */
  adxKeywords?: string;
  /** Article's subsection (e.g. Politics). Can be empty string. */
  subsection?: string;
  /** Deprecated. Always returned as null. */
  column?: string | null;
  /** Deprecated. Set to 0. */
  etaId?: number;
  /** Article's section (e.g. Sports). */
  section?: string;
  /** Asset ID number (e.g. 100000007772696). */
  id?: number;
  /** Asset ID number (e.g. 100000007772696). */
  assetId?: number;
  /** Article's section (e.g. sports). */
  nytdsection?: string;
  /** Article's byline (e.g. By Thomas L. Friedman). */
  byline?: string;
  /** Asset type (e.g. Article, Interactive, ...). */
  type?: string;
  /** Article's headline (e.g. When the Cellos Play, the Cows Come Home). */
  title?: string;
  /** Brief summary of the article. */
  abstract?: string;
  /** When the article was published on the web (e.g. 2021-04-19). */
  publishedDate?: string;
  /** Publisher (e.g. New York Times). */
  source?: string;
  /** When the article was last updated (e.g. 2021-05-12 06:32:03). */
  updated?: string;
  /** Array of description facets (e.g. Quarantine (Life and Culture)). */
  desFacet?: string[];
  /** Array of organization facets (e.g. Sullivan Street Bakery). */
  orgFacet?: string[];
  /** Array of person facets (e.g. Bittman, Mark). */
  perFacet?: string[];
  /** Array of geographic facets (e.g. Canada). */
  geoFacet?: string[];
  /** Array of images. */
  media?: Media[];
  /** An article's globally unique identifier. */
  uri?: string;
};

export const emailedArticleSchema: Schema<EmailedArticle> = s.object<EmailedArticle>({
  url: s.optional(s.string()),
  adxKeywords: s.optional(s.string()),
  subsection: s.optional(s.string()),
  column: s.optionalNullable(s.string()),
  etaId: s.optional(s.int()),
  section: s.optional(s.string()),
  id: s.optional(s.int()),
  assetId: s.optional(s.int()),
  nytdsection: s.optional(s.string()),
  byline: s.optional(s.string()),
  type: s.optional(s.string()),
  title: s.optional(s.string()),
  abstract: s.optional(s.string()),
  publishedDate: s.optional(s.string()),
  source: s.optional(s.string()),
  updated: s.optional(s.string()),
  desFacet: s.optional(s.array(s.string())),
  orgFacet: s.optional(s.array(s.string())),
  perFacet: s.optional(s.array(s.string())),
  geoFacet: s.optional(s.array(s.string())),
  media: s.optional(s.array(s.lazy(() => mediaSchema))),
  uri: s.optional(s.string()),
  _keysMap: {
    adxKeywords: "adx_keywords",
    etaId: "eta_id",
    assetId: "asset_id",
    publishedDate: "published_date",
    desFacet: "des_facet",
    orgFacet: "org_facet",
    perFacet: "per_facet",
    geoFacet: "geo_facet",
  },
});
