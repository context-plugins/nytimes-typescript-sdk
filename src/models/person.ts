import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Person = {
  firstname?: string;
  middlename?: string;
  lastname?: string;
  qualifier?: string;
  title?: string;
  role?: string;
  organization?: string;
  rank?: number;
};

export const personSchema: Schema<Person> = s.object<Person>({
  firstname: s.optional(s.string()),
  middlename: s.optional(s.string()),
  lastname: s.optional(s.string()),
  qualifier: s.optional(s.string()),
  title: s.optional(s.string()),
  role: s.optional(s.string()),
  organization: s.optional(s.string()),
  rank: s.optional(s.number()),
});
