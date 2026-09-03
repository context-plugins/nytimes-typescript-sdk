import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Image1 = {
  link?: string;
  title?: string;
  url?: string;
};

export const image1Schema: Schema<Image1> = s.object<Image1>({
  link: s.optional(s.string()),
  title: s.optional(s.string()),
  url: s.optional(s.string()),
});
