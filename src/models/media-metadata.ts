import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type MediaMetadata = {
  /** Image's URL. */
  url?: string;
  /** Image's crop name. */
  format?: string;
  /** Image's height (e.g. 293). */
  height?: number;
  /** Image's width (e.g. 440). */
  width?: number;
};

export const mediaMetadataSchema: Schema<MediaMetadata> = s.object<MediaMetadata>({
  url: s.optional(s.string()),
  format: s.optional(s.string()),
  height: s.optional(s.int()),
  width: s.optional(s.int()),
});
