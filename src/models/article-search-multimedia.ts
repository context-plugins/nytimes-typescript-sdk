import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { imageSchema, type Image } from "./image.js";

export type ArticleSearchMultimedia = {
  caption?: string;
  credit?: string;
  default?: Image;
  thumbnail?: Image;
};

export const articleSearchMultimediaSchema: Schema<ArticleSearchMultimedia> =
  s.object<ArticleSearchMultimedia>({
    caption: s.optional(s.string()),
    credit: s.optional(s.string()),
    default: s.optional(s.lazy(() => imageSchema)),
    thumbnail: s.optional(s.lazy(() => imageSchema)),
  });
