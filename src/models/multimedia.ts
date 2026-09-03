import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { legacySchema, type Legacy } from "./legacy.js";

export type Multimedia = {
  rank?: number;
  subtype?: string;
  caption?: string;
  credit?: string;
  type?: string;
  url?: string;
  height?: number;
  width?: number;
  legacy?: Legacy;
  cropName?: string;
};

export const multimediaSchema: Schema<Multimedia> = s.object<Multimedia>({
  rank: s.optional(s.number()),
  subtype: s.optional(s.string()),
  caption: s.optional(s.string()),
  credit: s.optional(s.string()),
  type: s.optional(s.string()),
  url: s.optional(s.string()),
  height: s.optional(s.number()),
  width: s.optional(s.number()),
  legacy: s.optional(s.lazy(() => legacySchema)),
  cropName: s.optional(s.string()),
  _keysMap: {
    cropName: "crop_name",
  },
});
