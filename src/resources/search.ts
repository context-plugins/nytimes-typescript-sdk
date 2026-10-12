import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type ErrorDecoders, type ErrorPayload } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import * as s from "../core/validation/index.js";
import { Sort, sortSchema } from "../models/sort.js";
import {
  svcSearchV2ArticlesearchJsonResponseSchema,
  type SvcSearchV2ArticlesearchJsonResponse,
} from "../models/svc-search-v2-articlesearch-json-response.js";
import type { Servers } from "../servers.js";

/**
 * Article Search API - look up New York Times articles by keyword and refine the results with
 * filter queries.
 *
 * Source: [`articlesearch/articlesearch-product.yaml`](./articlesearch/articlesearch-product.yaml)
 */
export class Search {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Returns an array of articles.
   *
   * @remarks
   * Search for NYT articles by keywords and filters.
   *
   * @returns An array of articles.
   *
   * @throws {@link Search.SearchArticlesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link TheNewYorkTimesApIsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  searchArticles(
    request: Search.SearchArticlesRequest,
    options?: RequestOptions,
  ): ApiPromise<SvcSearchV2ArticlesearchJsonResponse, Search.SearchArticlesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/svc/search/v2/articlesearch.json"),
        auth: this.#auth.apikey,
        pathParams: [],
        query: [
          { name: "begin_date", value: request.beginDate, schema: s.optional(s.string()) },
          { name: "end_date", value: request.endDate, schema: s.optional(s.string()) },
          { name: "fq", value: request.fq, schema: s.optional(s.string()) },
          { name: "page", value: request.page, schema: s.optional(s.int()) },
          { name: "q", value: request.q, schema: s.optional(s.string()) },
          { name: "sort", value: request.sort, schema: s.defaulted(sortSchema, Sort.Best) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: svcSearchV2ArticlesearchJsonResponseSchema },
        errorFactory: Search.SearchArticlesError,
      },
      options,
    );
  }
}

export namespace Search {
  export type SearchArticlesRequest = {
    /** Begin date (e.g. 20120101) */
    beginDate?: string;
    /** End date (e.g. 20121231) */
    endDate?: string;
    /** Filter query */
    fq?: string;
    /** Page number (0, 1, ...) */
    page?: number;
    /** Query */
    q?: string;
    /** Sort order @default Sort.Best */
    sort?: Sort;
  };

  export class SearchArticlesError extends ApiError {
    declare readonly payload: ErrorPayload<
      Declared<"error400", undefined> | Declared<"error401", undefined> | Declared<"error429", undefined>
    >;

    static readonly errors: ErrorDecoders<SearchArticlesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }
}
