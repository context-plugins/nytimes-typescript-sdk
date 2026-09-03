import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { responseSchema, type Response } from "./response.js";

export type SvcSearchV2ArticlesearchJsonResponse = {
  status?: string;
  copyright?: string;
  response?: Response;
};

export const svcSearchV2ArticlesearchJsonResponseSchema: Schema<SvcSearchV2ArticlesearchJsonResponse> =
  s.object<SvcSearchV2ArticlesearchJsonResponse>({
    status: s.optional(s.string()),
    copyright: s.optional(s.string()),
    response: s.optional(s.lazy(() => responseSchema)),
  });
