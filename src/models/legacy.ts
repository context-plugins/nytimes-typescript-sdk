import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Legacy = {
  xlarge?: string;
  xlargewidth?: number;
  xlargeheight?: number;
};

export const legacySchema: Schema<Legacy> = s.object<Legacy>({
  xlarge: s.optional(s.string()),
  xlargewidth: s.optional(s.number()),
  xlargeheight: s.optional(s.number()),
});
