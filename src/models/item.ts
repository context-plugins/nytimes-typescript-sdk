import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Item = {
  category?: string;
  description?: string;
  dcCreator?: string;
  guid?: string;
  link?: string;
  mediaContent?: string;
  mediaCredit?: string;
  pubDate?: string;
  title?: string;
};

export const itemSchema: Schema<Item> = s.object<Item>({
  category: s.optional(s.string()),
  description: s.optional(s.string()),
  dcCreator: s.optional(s.string()),
  guid: s.optional(s.string()),
  link: s.optional(s.string()),
  mediaContent: s.optional(s.string()),
  mediaCredit: s.optional(s.string()),
  pubDate: s.optional(s.string()),
  title: s.optional(s.string()),
});
