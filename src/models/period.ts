import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Period = {
  _1: 1,
  _7: 7,
  _30: 30,
} as const;
export type Period = (typeof Period)[keyof typeof Period] | (number & {});

export const periodSchema: EnumSchema<Period> = s.enumOf<Period>(Period);
