import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { mediaMetadataSchema, type MediaMetadata } from "./media-metadata.js";

export type Media = {
  type?: string;
  subtype?: string;
  caption?: string;
  copyright?: string;
  approvedForSyndication?: number;
  mediaMetadata?: MediaMetadata[];
};

export const mediaSchema: Schema<Media> = s.object<Media>({
  type: s.optional(s.string()),
  subtype: s.optional(s.string()),
  caption: s.optional(s.string()),
  copyright: s.optional(s.string()),
  approvedForSyndication: s.optional(s.number()),
  mediaMetadata: s.optional(s.array(s.lazy(() => mediaMetadataSchema))),
  _keysMap: {
    approvedForSyndication: "approved_for_syndication",
    mediaMetadata: "media-metadata",
  },
});
