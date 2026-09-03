import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type MediaMetadata = {
  url?: string;
  format?: string;
  height?: number;
  width?: number;
};

export const mediaMetadataSchema: Schema<MediaMetadata> = s.object<MediaMetadata>({
  url: s.optional(s.string()),
  format: s.optional(s.string()),
  height: s.optional(s.number()),
  width: s.optional(s.number()),
});
