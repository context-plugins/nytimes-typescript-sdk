import type { AuthSchemes } from "../auth-schemes.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { ResponseError, type Declared, type ErrorDecoders } from "../core/response-error.js";
import * as s from "../core/validation/index.js";
import { listResponseSchema, type ListResponse } from "../models/list-response.js";
import { overviewResponseSchema, type OverviewResponse } from "../models/overview-response.js";
import type { Servers } from "../servers.js";

export class Books {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  getListsDateListJson(
    request: Books.GetListsDateListJsonRequest,
    options?: RequestOptions,
  ): ApiPromise<ListResponse, Books.GetListsDateListJsonError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        url: this.#servers.default("/svc/books/v3/lists/{date}/{list}.json"),
        auth: this.#auth.apikey,
        pathParams: [
          { name: "date", value: request.date, schema: s.string() },
          { name: "list", value: request.list, schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listResponseSchema },
        errorFactory: Books.GetListsDateListJsonError,
      },
      options,
    );
  }

  getListsOverviewJson(
    request: Books.GetListsOverviewJsonRequest,
    options?: RequestOptions,
  ): ApiPromise<OverviewResponse, Books.GetListsOverviewJsonError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        url: this.#servers.default("/svc/books/v3/lists/overview.json"),
        auth: this.#auth.apikey,
        query: [{ name: "published_date", value: request.publishedDate, schema: s.optional(s.string()) }],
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
    date: string;
    list: string;
  };

  export class GetListsDateListJsonError extends ResponseError<
    Declared<"error401", undefined> | Declared<"error429", undefined>
  > {
    static readonly errors: ErrorDecoders<GetListsDateListJsonError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetListsOverviewJsonRequest = {
    publishedDate?: string;
  };

  export class GetListsOverviewJsonError extends ResponseError<
    Declared<"error401", undefined> | Declared<"error429", undefined>
  > {
    static readonly errors: ErrorDecoders<GetListsOverviewJsonError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }
}
