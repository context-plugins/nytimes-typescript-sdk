import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { detailSchema, type Detail } from "./detail.js";

export type Fault = {
  faultstring?: string;
  detail?: Detail;
};

export const faultSchema: Schema<Fault> = s.object<Fault>({
  faultstring: s.optional(s.string()),
  detail: s.optional(s.lazy(() => detailSchema)),
});
