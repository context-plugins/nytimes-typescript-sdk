import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { mediaMetadataSchema, type MediaMetadata } from "./media-metadata.js";

export type Media = {
  /** Asset type (e.g. image). */
  type?: string;
  /** Asset subtype (e.g. photo). */
  subtype?: string;
  /** Media caption. */
  caption?: string;
  /** Media credit. */
  copyright?: string;
  /**
   * Whether media is approved for syndication. Returned as an integer flag (1 = approved, 0 = not
   * approved), not a JSON boolean.
   */
  approvedForSyndication?: number;
  /** Media metadata (url, width, height, ...). */
  mediaMetadata?: MediaMetadata[];
};

export const mediaSchema: Schema<Media> = s.object<Media>({
  type: s.optional(s.string()),
  subtype: s.optional(s.string()),
  caption: s.optional(s.string()),
  copyright: s.optional(s.string()),
  approvedForSyndication: s.optional(s.int()),
  mediaMetadata: s.optional(s.array(s.lazy(() => mediaMetadataSchema))),
  _keysMap: {
    approvedForSyndication: "approved_for_syndication",
    mediaMetadata: "media-metadata",
  },
});
