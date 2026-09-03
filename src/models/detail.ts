import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Detail = {
  errorcode?: string;
};

export const detailSchema: Schema<Detail> = s.object<Detail>({
  errorcode: s.optional(s.string()),
});
