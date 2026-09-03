import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { faultSchema, type Fault } from "./fault.js";

export type SvcArchiveV1Json401Error1 = {
  fault?: Fault;
};

export const svcArchiveV1Json401Error1Schema: Schema<SvcArchiveV1Json401Error1> =
  s.object<SvcArchiveV1Json401Error1>({
    fault: s.optional(s.lazy(() => faultSchema)),
  });
