import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { multimedia1Schema, type Multimedia1 } from "./multimedia1.js";

export type Article1 = {
  section?: string;
  subsection?: string;
  title?: string;
  abstract?: string;
  url?: string;
  uri?: string;
  byline?: string;
  itemType?: string;
  updatedDate?: string;
  createdDate?: string;
  publishedDate?: string;
  materialTypeFacet?: string;
  kicker?: string;
  desFacet?: string[];
  orgFacet?: string[];
  perFacet?: string[];
  geoFacet?: string[];
  multimedia?: Multimedia1[];
  shortUrl?: string;
};

export const article1Schema: Schema<Article1> = s.object<Article1>({
  section: s.optional(s.string()),
  subsection: s.optional(s.string()),
  title: s.optional(s.string()),
  abstract: s.optional(s.string()),
  url: s.optional(s.string()),
  uri: s.optional(s.string()),
  byline: s.optional(s.string()),
  itemType: s.optional(s.string()),
  updatedDate: s.optional(s.string()),
  createdDate: s.optional(s.string()),
  publishedDate: s.optional(s.string()),
  materialTypeFacet: s.optional(s.string()),
  kicker: s.optional(s.string()),
  desFacet: s.optional(s.array(s.string())),
  orgFacet: s.optional(s.array(s.string())),
  perFacet: s.optional(s.array(s.string())),
  geoFacet: s.optional(s.array(s.string())),
  multimedia: s.optional(s.array(s.lazy(() => multimedia1Schema))),
  shortUrl: s.optional(s.string()),
  _keysMap: {
    itemType: "item_type",
    updatedDate: "updated_date",
    createdDate: "created_date",
    publishedDate: "published_date",
    materialTypeFacet: "material_type_facet",
    desFacet: "des_facet",
    orgFacet: "org_facet",
    perFacet: "per_facet",
    geoFacet: "geo_facet",
    shortUrl: "short_url",
  },
});
