import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { mediaSchema, type Media } from "./media.js";

export type ViewedArticle = {
  url?: string;
  adxKeywords?: string;
  column?: string | null;
  section?: string;
  byline?: string;
  type?: string;
  title?: string;
  abstract?: string;
  publishedDate?: string;
  source?: string;
  id?: number;
  assetId?: number;
  desFacet?: string[];
  orgFacet?: string[];
  perFacet?: string[];
  geoFacet?: string[];
  media?: Media[];
  uri?: string;
};

export const viewedArticleSchema: Schema<ViewedArticle> = s.object<ViewedArticle>({
  url: s.optional(s.string()),
  adxKeywords: s.optional(s.string()),
  column: s.optionalNullable(s.string()),
  section: s.optional(s.string()),
  byline: s.optional(s.string()),
  type: s.optional(s.string()),
  title: s.optional(s.string()),
  abstract: s.optional(s.string()),
  publishedDate: s.optional(s.string()),
  source: s.optional(s.string()),
  id: s.optional(s.number()),
  assetId: s.optional(s.number()),
  desFacet: s.optional(s.array(s.string())),
  orgFacet: s.optional(s.array(s.string())),
  perFacet: s.optional(s.array(s.string())),
  geoFacet: s.optional(s.array(s.string())),
  media: s.optional(s.array(s.lazy(() => mediaSchema))),
  uri: s.optional(s.string()),
  _keysMap: {
    adxKeywords: "adx_keywords",
    publishedDate: "published_date",
    assetId: "asset_id",
    desFacet: "des_facet",
    orgFacet: "org_facet",
    perFacet: "per_facet",
    geoFacet: "geo_facet",
  },
});
