import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { image1Schema, type Image1 } from "./image1.js";
import { itemSchema, type Item } from "./item.js";

export type Channel = {
  copyright?: string;
  description?: string;
  image?: Image1;
  item?: Item[];
  language?: string;
  lastBuildDate?: string;
  link?: string;
  title?: string;
};

export const channelSchema: Schema<Channel> = s.object<Channel>({
  copyright: s.optional(s.string()),
  description: s.optional(s.string()),
  image: s.optional(s.lazy(() => image1Schema)),
  item: s.optional(s.array(s.lazy(() => itemSchema))),
  language: s.optional(s.string()),
  lastBuildDate: s.optional(s.string()),
  link: s.optional(s.string()),
  title: s.optional(s.string()),
});
