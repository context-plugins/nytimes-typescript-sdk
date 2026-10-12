import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Image = {
  url?: string;
  height?: number;
  width?: number;
};

export const imageSchema: Schema<Image> = s.object<Image>({
  url: s.optional(s.string()),
  height: s.optional(s.int()),
  width: s.optional(s.int()),
});
