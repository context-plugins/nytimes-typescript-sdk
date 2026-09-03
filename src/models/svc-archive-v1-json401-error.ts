import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { faultSchema, type Fault } from "./fault.js";

export type SvcArchiveV1Json401Error = {
  fault?: Fault;
};

export const svcArchiveV1Json401ErrorSchema: Schema<SvcArchiveV1Json401Error> =
  s.object<SvcArchiveV1Json401Error>({
    fault: s.optional(s.lazy(() => faultSchema)),
  });
