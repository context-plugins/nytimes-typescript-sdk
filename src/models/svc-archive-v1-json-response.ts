import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { response1Schema, type Response1 } from "./response1.js";

export type SvcArchiveV1JsonResponse = {
  copyright?: string;
  response?: Response1;
};

export const svcArchiveV1JsonResponseSchema: Schema<SvcArchiveV1JsonResponse> =
  s.object<SvcArchiveV1JsonResponse>({
    copyright: s.optional(s.string()),
    response: s.optional(s.lazy(() => response1Schema)),
  });
