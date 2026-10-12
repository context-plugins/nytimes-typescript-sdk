import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import * as s from "../core/validation/index.js";
import { Section1, section1Schema } from "../models/section1.js";
import type { Servers } from "../servers.js";

/**
 * RSS feeds - articles ranked on a section front, served as XML. These feeds need no API key and
 * are also available on `https://rss.nytimes.com`.
 *
 * Source: [`rss/rss-api.yaml`](./rss/rss-api.yaml)
 */
export class Rss {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Returns a list of articles for a given section.
   *
   * @remarks
   * Given section name, return lists of articles ranked on the section front.
   *
   * @returns A list of articles.
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link TheNewYorkTimesApIsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getSectionFeed(
    request: Rss.GetSectionFeedRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/services/xml/rss/nyt/{section}.xml"),
        auth: noneAuth,
        pathParams: [
          { name: "section", value: request.section, schema: s.defaulted(section1Schema, Section1.HomePage) },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace Rss {
  export type GetSectionFeedRequest = {
    /** Section name (Arts, Africa, Americas, ...). @default Section1.HomePage */
    section?: Section1;
  };
}
