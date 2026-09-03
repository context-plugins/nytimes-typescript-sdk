import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ShareType = {
  Facebook: "facebook",
} as const;
export type ShareType = (typeof ShareType)[keyof typeof ShareType] | (string & {});

export const shareTypeSchema: EnumSchema<ShareType> = s.enumOf<ShareType>(ShareType);
