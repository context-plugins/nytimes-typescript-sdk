import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Correction = {
  text?: string;
  correctionDate?: string;
};

export const correctionSchema: Schema<Correction> = s.object<Correction>({
  text: s.optional(s.string()),
  correctionDate: s.optional(s.string()),
  _keysMap: {
    correctionDate: "correction_date",
  },
});
