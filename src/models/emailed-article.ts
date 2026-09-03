import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { mediaSchema, type Media } from "./media.js";

export type EmailedArticle = {
  url?: string;
  adxKeywords?: string;
  subsection?: string;
  column?: string | null;
  etaId?: number;
  section?: string;
  id?: number;
  assetId?: number;
  nytdsection?: string;
  byline?: string;
  type?: string;
  title?: string;
  abstract?: string;
  publishedDate?: string;
  source?: string;
  updated?: string;
  desFacet?: string[];
  orgFacet?: string[];
  perFacet?: string[];
  geoFacet?: string[];
  media?: Media[];
  uri?: string;
};

export const emailedArticleSchema: Schema<EmailedArticle> = s.object<EmailedArticle>({
  url: s.optional(s.string()),
  adxKeywords: s.optional(s.string()),
  subsection: s.optional(s.string()),
  column: s.optionalNullable(s.string()),
  etaId: s.optional(s.number()),
  section: s.optional(s.string()),
  id: s.optional(s.number()),
  assetId: s.optional(s.number()),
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
