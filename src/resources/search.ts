import type { AuthSchemes } from "../auth-schemes.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { ResponseError, type Declared, type ErrorDecoders } from "../core/response-error.js";
import * as s from "../core/validation/index.js";
import { Sort, sortSchema } from "../models/sort.js";
import {
  svcSearchV2ArticlesearchJsonResponseSchema,
  type SvcSearchV2ArticlesearchJsonResponse,
} from "../models/svc-search-v2-articlesearch-json-response.js";
import type { Servers } from "../servers.js";

export class Search {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  searchArticles(
    request: Search.SearchArticlesRequest,
    options?: RequestOptions,
  ): ApiPromise<SvcSearchV2ArticlesearchJsonResponse, Search.SearchArticlesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        url: this.#servers.default("/svc/search/v2/articlesearch.json"),
        auth: this.#auth.apikey,
        query: [
          { name: "begin_date", value: request.beginDate, schema: s.optional(s.string()) },
          { name: "end_date", value: request.endDate, schema: s.optional(s.string()) },
          { name: "fq", value: request.fq, schema: s.optional(s.string()) },
          { name: "page", value: request.page, schema: s.optional(s.number()) },
          { name: "q", value: request.q, schema: s.optional(s.string()) },
          { name: "sort", value: request.sort, schema: s.defaulted(sortSchema, Sort.Best) },
        ],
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
    beginDate?: string;
    endDate?: string;
    fq?: string;
    page?: number;
    q?: string;
    sort?: Sort;
  };

  export class SearchArticlesError extends ResponseError<
    Declared<"error400", undefined> | Declared<"error401", undefined> | Declared<"error429", undefined>
  > {
    static readonly errors: ErrorDecoders<SearchArticlesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }
}
