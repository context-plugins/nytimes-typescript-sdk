import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import { ResponseError } from "../core/response-error.js";
import * as s from "../core/validation/index.js";
import { Section1, section1Schema } from "../models/section1.js";
import type { Servers } from "../servers.js";

export class Rss {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  getSectionFeed(
    request: Rss.GetSectionFeedRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ResponseError> {
    return this.#rawClient.execute<undefined, ResponseError>(
      {
        method: "GET",
        url: this.#servers.default("/services/xml/rss/nyt/{section}.xml"),
        auth: noneAuth,
        pathParams: [
          { name: "section", value: request.section, schema: s.defaulted(section1Schema, Section1.HomePage) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ResponseError,
      },
      options,
    );
  }
}

export namespace Rss {
  export type GetSectionFeedRequest = {
    section?: Section1;
  };
}
