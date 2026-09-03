import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Multimedia1 = {
  url?: string;
  format?: string;
  height?: number;
  width?: number;
  type?: string;
  subtype?: string;
  caption?: string;
  copyright?: string;
};

export const multimedia1Schema: Schema<Multimedia1> = s.object<Multimedia1>({
  url: s.optional(s.string()),
  format: s.optional(s.string()),
  height: s.optional(s.number()),
  width: s.optional(s.number()),
  type: s.optional(s.string()),
  subtype: s.optional(s.string()),
  caption: s.optional(s.string()),
  copyright: s.optional(s.string()),
});
