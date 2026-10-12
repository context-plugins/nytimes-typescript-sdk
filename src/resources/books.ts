import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type ErrorDecoders, type ErrorPayload } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import * as s from "../core/validation/index.js";
import { listResponseSchema, type ListResponse } from "../models/list-response.js";
import { overviewResponseSchema, type OverviewResponse } from "../models/overview-response.js";
import type { Servers } from "../servers.js";

/**
 * Books API - The New York Times Best Sellers lists and the books on them.
 *
 * Source: [`books/books-product.yaml`](./books/books-product.yaml)
 */
export class Books {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Best Sellers List
   *
   * @remarks
   * Get Best Sellers data for a given list name and date.
   *
   * @returns Best Sellers list books.
   *
   * @throws {@link Books.GetListsDateListJsonError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link TheNewYorkTimesApIsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getListsDateListJson(
    request: Books.GetListsDateListJsonRequest,
    options?: RequestOptions,
  ): ApiPromise<ListResponse, Books.GetListsDateListJsonError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/svc/books/v3/lists/{date}/{list}.json"),
        auth: this.#auth.apikey,
        pathParams: [
          { name: "date", value: request.date, schema: s.string() },
          { name: "list", value: request.list, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listResponseSchema },
        errorFactory: Books.GetListsDateListJsonError,
      },
      options,
    );
  }

  /**
   * Best Sellers Overview
   *
   * @remarks
   * Get all books for all the Best Sellers lists for specified print date.
   *
   * @returns Overview of Best Sellers lists.
   *
   * @throws {@link Books.GetListsOverviewJsonError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link TheNewYorkTimesApIsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getListsOverviewJson(
    request: Books.GetListsOverviewJsonRequest,
    options?: RequestOptions,
  ): ApiPromise<OverviewResponse, Books.GetListsOverviewJsonError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/svc/books/v3/lists/overview.json"),
        auth: this.#auth.apikey,
        pathParams: [],
        query: [{ name: "published_date", value: request.publishedDate, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: overviewResponseSchema },
        errorFactory: Books.GetListsOverviewJsonError,
      },
      options,
    );
  }
}

export namespace Books {
  export type GetListsDateListJsonRequest = {
    /**
     * YYYY-MM-DD or "current"
     *
     * The date the best sellers list was in the print [The New York Times Book
     * Review](https://www.nytimes.com/section/books/review). Use "current" to get latest list.
     */
    date: string;
    /**
     * Name of the Best Sellers List (e.g. hardcover-fiction). You can get the list of names from
     * the /lists/overview.json service.
     */
    list: string;
  };

  export class GetListsDateListJsonError extends ApiError {
    declare readonly payload: ErrorPayload<Declared<"error401", undefined> | Declared<"error429", undefined>>;

    static readonly errors: ErrorDecoders<GetListsDateListJsonError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetListsOverviewJsonRequest = {
    /**
     * YYYY-MM-DD
     *
     * The overview published date when the list was or will be in the print [The New York Times
     * Book Review](https://www.nytimes.com/section/books/review).
     */
    publishedDate?: string;
  };

  export class GetListsOverviewJsonError extends ApiError {
    declare readonly payload: ErrorPayload<Declared<"error401", undefined> | Declared<"error429", undefined>>;

    static readonly errors: ErrorDecoders<GetListsOverviewJsonError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }
}
