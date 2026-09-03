import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { channelSchema, type Channel } from "./channel.js";

export type ServicesXmlRssNytXmlResponse = {
  channel?: Channel;
};

export const servicesXmlRssNytXmlResponseSchema: Schema<ServicesXmlRssNytXmlResponse> =
  s.object<ServicesXmlRssNytXmlResponse>({
    channel: s.optional(s.lazy(() => channelSchema)),
  });
