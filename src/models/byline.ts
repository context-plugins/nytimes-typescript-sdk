import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { personSchema, type Person } from "./person.js";

export type Byline = {
  original?: string;
  person?: Person[];
  organization?: string;
};

export const bylineSchema: Schema<Byline> = s.object<Byline>({
  original: s.optional(s.string()),
  person: s.optional(s.array(s.lazy(() => personSchema))),
  organization: s.optional(s.string()),
});
